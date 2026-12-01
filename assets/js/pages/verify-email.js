/**
 * verify-email.html - Landing page for the Supabase "confirm signup" email link
 */
(async function () {
  'use strict';

  const { escapeHtml: esc } = window.OUTR;
  const card = document.getElementById('verifyCard');

  function renderError(message) {
    card.innerHTML = `
      <div class="banner banner-err">
        <div class="icon-badge icon-err"><i class="fa-solid fa-circle-exclamation"></i></div>
        <h2>Verification Status</h2>
      </div>
      <div class="body">
        <p class="desc-text">${esc(message)}</p>
        <a href="login.html" class="action-btn">
          <i class="fa-solid fa-arrow-left"></i> <span>Return to Sign In</span>
        </a>
      </div>`;
  }

  function renderSuccess(user) {
    const meta = user.user_metadata || {};
    card.innerHTML = `
      <div class="banner">
        <div class="icon-badge icon-success"><i class="fa-solid fa-check"></i></div>
        <h2>Email Verified!</h2>
      </div>
      <div class="body">
        <p class="desc-text">Your email address has been successfully verified! You may now sign in to your OUTR student portal.</p>
        <div class="user-pill">
          <div><strong>Name:</strong> ${esc(meta.full_name || 'Student')}</div>
          <div><strong>Registration No:</strong> ${esc(meta.reg_no || 'N/A')}</div>
          <div><strong>Verified Email:</strong> ${esc(user.email || '')}</div>
        </div>
        <a href="login.html" class="action-btn">
          <span>Sign In to Portal</span> <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>`;
  }

  // Supabase reports expired / already-used links through the redirect URL.
  const linkError = window.OUTR.getRedirectError();
  if (linkError) {
    const expired = linkError.code === 'otp_expired' || /expired/i.test(linkError.description);
    return renderError(
      expired
        ? 'This email verification link has expired or has already been used. Please request a fresh verification email from the login page.'
        : 'This verification link is invalid. Please request a fresh verification email from the login page.'
    );
  }

  if (!window.OUTR.isConfigured) {
    return renderError('The student portal is not configured yet. Please contact the site administrator.');
  }

  try {
    // Waits until supabase-js has processed the tokens in the link.
    const { data } = await window.OUTR.client.auth.getSession();
    const session = data && data.session;

    if (window.OUTR.getRedirectType() !== 'signup' || !session || !session.user.email_confirmed_at) {
      return renderError(
        'No verification token provided. Please open the link from your verification email, or sign in if your account is already verified.'
      );
    }

    renderSuccess(session.user);
    // Verification must not silently sign the student in; they sign in explicitly.
    await window.OUTR.signOut({ scope: 'local' });
  } catch (_) {
    renderError('Unable to verify email right now. Please try again later.');
  }
})();
