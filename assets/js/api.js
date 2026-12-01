/**
 * OUTR Student Portal - Supabase service layer
 *
 * Single place where the frontend talks to Supabase. Every page script uses
 * `window.OUTR` and never touches the Supabase client directly, so swapping or
 * extending the backend only ever means editing this file.
 *
 * Load order on a page:
 *   vendor/supabase.js -> config.js -> api.js -> pages/<page>.js
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------
     Constants
     ------------------------------------------------------------------ */
  const PROGRAMS = Object.freeze({
    'btech-cse': 'B.Tech Computer Science & Engineering',
    mca: 'Master of Computer Applications (MCA)',
    'mtech-cs': 'M.Tech Computer Science & Engineering',
    phd: 'Ph.D. in Computer Science & Applications',
  });

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const REG_NO_REGEX = /^[A-Z0-9/_-]+$/;
  const RECOVERY_FLAG = 'outr_password_recovery';

  const MESSAGES = Object.freeze({
    notConfigured: 'The student portal is not configured yet. Please contact the site administrator.',
    invalidCredentials: 'Invalid credentials. Please check your ID/Email and Password.',
    rateLimited: 'Too many attempts. Please wait a few minutes and try again.',
    generic: 'Something went wrong. Please try again later.',
  });

  /* ------------------------------------------------------------------
     Capture the URL BEFORE supabase-js initialises. The client consumes
     and strips auth tokens/errors from the address bar on start-up, so
     pages that handle email links (verify / reset) read them from here.
     ------------------------------------------------------------------ */
  const initialUrl = Object.freeze({
    hash: global.location.hash || '',
    search: global.location.search || '',
  });

  /* ------------------------------------------------------------------
     Client
     ------------------------------------------------------------------ */
  const cfg = global.OUTR_CONFIG || {};
  const isConfigured = Boolean(
    global.supabase &&
      cfg.SUPABASE_URL &&
      cfg.SUPABASE_ANON_KEY &&
      !/YOUR-/.test(cfg.SUPABASE_URL + cfg.SUPABASE_ANON_KEY)
  );

  // `implicit` flow keeps email links working when a student opens them in a
  // different browser/device than the one they registered on (PKCE would not).
  const client = isConfigured
    ? global.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: {
          flowType: 'implicit',
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

  if (client) {
    client.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        safeSession('set', RECOVERY_FLAG, '1');
      }
    });
  }

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  class PortalError extends Error {
    constructor(message, data) {
      super(message);
      this.name = 'PortalError';
      this.data = data || {};
    }
  }

  function requireClient() {
    if (!client) throw new PortalError(MESSAGES.notConfigured);
    return client;
  }

  function safeSession(action, key, value) {
    try {
      if (action === 'set') global.sessionStorage.setItem(key, value);
      else if (action === 'remove') global.sessionStorage.removeItem(key);
      else return global.sessionStorage.getItem(key);
    } catch (_) {
      // Storage can be blocked (private mode / strict settings): ignore.
    }
    return null;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Absolute URL of a page that sits next to the current one (for email links). */
  function pageUrl(file) {
    return new URL(file, global.location.href).href;
  }

  function formatProgramName(code) {
    return PROGRAMS[code] || code || 'N/A';
  }

  function isRateLimited(error) {
    return (
      error &&
      (error.status === 429 ||
        /rate.?limit/i.test(error.code || '') ||
        /rate limit|too many/i.test(error.message || ''))
    );
  }

  /** Looks up the auth email for a Registration Number (or passes an email through). */
  async function resolveEmail(identifier) {
    const value = String(identifier || '').trim();
    if (value.includes('@')) return value.toLowerCase();

    const { data, error } = await requireClient().rpc('resolve_login_email', {
      p_identifier: value,
    });
    if (error) throw new PortalError(MESSAGES.generic);
    return data || null;
  }

  async function fetchProfile(userId) {
    const { data, error } = await requireClient()
      .from('profiles')
      .select('full_name, reg_no, email, program, status, created_at')
      .eq('id', userId)
      .maybeSingle();
    if (error) throw new PortalError(MESSAGES.generic);
    return data;
  }

  /* ------------------------------------------------------------------
     Auth actions
     ------------------------------------------------------------------ */

  /** Registers a student. Supabase sends the verification email. */
  async function registerStudent(form) {
    const fullName = String(form.fullName || '').trim();
    const regNo = String(form.regNo || '').trim().toUpperCase();
    const email = String(form.email || '').trim().toLowerCase();
    const program = String(form.program || '').trim();
    const password = String(form.password || '');
    const confirmPassword = String(form.confirmPassword == null ? password : form.confirmPassword);

    if (fullName.length < 2 || fullName.length > 120) {
      throw new PortalError('Please enter your full name (2 to 120 characters).');
    }
    if (regNo.length < 3 || regNo.length > 50 || !REG_NO_REGEX.test(regNo)) {
      throw new PortalError('Please enter a valid OUTR Registration or Application Number.');
    }
    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      throw new PortalError('Please enter a valid email address.');
    }
    if (!PROGRAMS[program]) {
      throw new PortalError('Please select a valid academic program.');
    }
    if (password.length < 6 || password.length > 128) {
      throw new PortalError('Password must be between 6 and 128 characters long.');
    }
    if (password !== confirmPassword) {
      throw new PortalError('Passwords do not match. Please re-enter.');
    }

    const sb = requireClient();

    const taken = await sb.rpc('check_registration_available', {
      p_reg_no: regNo,
      p_email: email,
    });
    if (taken.error) throw new PortalError(MESSAGES.generic);
    if (taken.data && taken.data.reg_no_taken) {
      throw new PortalError(`Registration Number '${regNo}' is already registered.`);
    }
    if (taken.data && taken.data.email_taken) {
      throw new PortalError(`Email '${email}' is already registered.`);
    }

    const { data, error } = await sb.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: pageUrl('verify-email.html'),
        data: { full_name: fullName, reg_no: regNo, program },
      },
    });

    if (error) {
      if (isRateLimited(error)) throw new PortalError(MESSAGES.rateLimited);
      if (error.code === 'user_already_exists' || error.code === 'email_exists') {
        throw new PortalError(`Email '${email}' is already registered.`);
      }
      if (error.code === 'weak_password') {
        throw new PortalError(error.message);
      }
      if (/database error saving new user/i.test(error.message || '')) {
        throw new PortalError('This Registration Number or Email is already registered.');
      }
      throw new PortalError('Unable to complete registration right now. Please try again later.');
    }

    // With email confirmation enabled, Supabase returns an "obfuscated" user with
    // no identities (and no error) when the email already exists.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new PortalError(`Email '${email}' is already registered.`);
    }

    return {
      reg_no: regNo,
      email,
      message: `Registration successful! A verification link has been sent to ${email}. Please verify your email before signing in.`,
    };
  }

  /** Signs in with Registration Number OR email. Resolves to { user, profile }. */
  async function signIn(identifier, password) {
    const id = String(identifier || '').trim();
    if (!id || !password) {
      throw new PortalError('Please enter both your Registration Number / Email and Password.');
    }

    const sb = requireClient();
    const email = await resolveEmail(id);
    if (!email) throw new PortalError(MESSAGES.invalidCredentials);

    const { data, error } = await sb.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.code === 'email_not_confirmed' || /not confirmed/i.test(error.message || '')) {
        throw new PortalError(
          `Your email address (${email}) is not verified yet. Please check your email inbox (and Spam folder) to verify your account before logging in.`,
          { unverified: true, email }
        );
      }
      if (isRateLimited(error)) throw new PortalError(MESSAGES.rateLimited);
      if (error.status === 400 || error.code === 'invalid_credentials') {
        throw new PortalError(MESSAGES.invalidCredentials);
      }
      throw new PortalError('Authentication service is temporarily unavailable. Please try again.');
    }

    let profile;
    try {
      profile = await fetchProfile(data.user.id);
    } catch (err) {
      await sb.auth.signOut();
      throw err;
    }

    if (!profile) {
      await sb.auth.signOut();
      throw new PortalError('No student profile is linked to this account. Please contact OUTR Administration.');
    }
    if (profile.status === 'suspended') {
      await sb.auth.signOut();
      throw new PortalError('Your account has been suspended. Please contact OUTR Administration.');
    }
    if (profile.status === 'pending') {
      await sb.auth.signOut();
      throw new PortalError('Your account is pending verification.');
    }

    return { user: data.user, profile };
  }

  /** Re-sends the signup verification email. */
  async function resendVerification(identifier) {
    const id = String(identifier || '').trim();
    if (!id) throw new PortalError('Please enter your Registration Number or Email.');

    const sb = requireClient();
    const email = await resolveEmail(id);
    if (!email) throw new PortalError(`No student account found matching '${id}'.`);

    const { error } = await sb.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: pageUrl('verify-email.html') },
    });
    if (error) {
      if (isRateLimited(error)) throw new PortalError(MESSAGES.rateLimited);
      throw new PortalError('Unable to send verification email right now. Please try again later.');
    }

    return {
      message: `A fresh verification link has been sent to ${email}! Please check your Inbox and Spam folder.`,
    };
  }

  /** Sends a password-reset email. Never reveals whether the account exists. */
  async function sendPasswordReset(identifier) {
    const id = String(identifier || '').trim();
    if (!id) {
      throw new PortalError(
        'Please enter your Registration Number or Email first so we can send your reset link.'
      );
    }

    const sb = requireClient();
    const email = await resolveEmail(id);

    if (email) {
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: pageUrl('reset-password.html'),
      });
      if (error && isRateLimited(error)) throw new PortalError(MESSAGES.rateLimited);
    }

    return {
      message:
        'If a matching OUTR student account exists, a password reset link has been sent to its registered email. Please check your Inbox and Spam folder.',
    };
  }

  /** Sets a new password for the current (recovery) session, then signs out everywhere. */
  async function updatePassword(newPassword) {
    const sb = requireClient();
    const { error } = await sb.auth.updateUser({ password: newPassword });
    if (error) {
      if (isRateLimited(error)) throw new PortalError(MESSAGES.rateLimited);
      if (error.code === 'same_password') {
        throw new PortalError('Your new password must be different from your current password.');
      }
      if (error.code === 'weak_password') throw new PortalError(error.message);
      if (error.code === 'session_not_found' || error.status === 401) {
        throw new PortalError(
          'This password reset link is invalid or has expired. Please request a new one.'
        );
      }
      throw new PortalError('Unable to update password right now. Please try again.');
    }

    safeSession('remove', RECOVERY_FLAG);
    await sb.auth.signOut({ scope: 'global' });
    return {
      message: 'Your password has been updated successfully! You can now sign in with your new password.',
    };
  }

  /** Returns { user, profile } for the signed-in student, or null. */
  async function getCurrentStudent() {
    if (!client) return null;

    const { data, error } = await client.auth.getUser();
    if (error || !data || !data.user) return null;

    let profile = null;
    try {
      profile = await fetchProfile(data.user.id);
    } catch (_) {
      return null;
    }
    if (!profile || profile.status !== 'active') return null;

    return { user: data.user, profile };
  }

  async function signOut(options) {
    if (!client) return;
    try {
      await client.auth.signOut(options);
    } catch (_) {
      // Local session is cleared by supabase-js even if the network call fails.
    }
  }

  /* ------------------------------------------------------------------
     Email-link helpers (verify-email.html / reset-password.html)
     ------------------------------------------------------------------ */

  /** Error reported by Supabase in the redirect URL, e.g. an expired link. */
  function getRedirectError() {
    const params = new URLSearchParams(initialUrl.hash.replace(/^#/, ''));
    const query = new URLSearchParams(initialUrl.search);
    const get = (key) => params.get(key) || query.get(key) || '';

    const code = get('error_code') || get('error');
    if (!code) return null;
    return { code, description: get('error_description') };
  }

  function getRedirectType() {
    return new URLSearchParams(initialUrl.hash.replace(/^#/, '')).get('type') || '';
  }

  function hasRecoverySession() {
    return getRedirectType() === 'recovery' || safeSession('get', RECOVERY_FLAG) === '1';
  }

  /* ------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------ */
  global.OUTR = Object.freeze({
    client,
    isConfigured,
    PortalError,
    escapeHtml,
    formatProgramName,
    registerStudent,
    signIn,
    resendVerification,
    sendPasswordReset,
    updatePassword,
    getCurrentStudent,
    signOut,
    getRedirectError,
    getRedirectType,
    hasRecoverySession,
  });
})(window);
