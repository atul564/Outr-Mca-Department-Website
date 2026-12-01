/**
 * login.html - Student sign in / registration / forgot password
 */
(function () {
  'use strict';

  const { escapeHtml: esc } = window.OUTR;

  const modeTabs = document.querySelectorAll('.auth-mode-tab');
  const loginForm = document.getElementById('studentLoginForm');
  const registerForm = document.getElementById('studentRegisterForm');
  const feedback = document.getElementById('studentFeedback');
  const loginIdInput = document.getElementById('studentRegNo');

  /* ---------- UI helpers ---------- */

  function showFeedback(type, message) {
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    feedback.className = `form-feedback ${type}`;
    feedback.innerHTML = `<i class="fa-solid ${icon}"></i><span>${esc(message)}</span>`;
  }

  function clearFeedback() {
    feedback.className = 'form-feedback';
    feedback.textContent = '';
  }

  function setButtonLoading(btn, isLoading, loadingText) {
    if (isLoading) {
      btn.dataset.originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${esc(loadingText)}</span>`;
    } else {
      btn.disabled = false;
      if (btn.dataset.originalHtml) btn.innerHTML = btn.dataset.originalHtml;
    }
  }

  function setAuthMode(mode) {
    clearFeedback();
    modeTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.authMode === mode));
    loginForm.classList.toggle('hidden', mode === 'register');
    registerForm.classList.toggle('hidden', mode !== 'register');
  }

  /* ---------- Sign In <-> Register switcher ---------- */

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authMode));
  });
  document.getElementById('goToRegisterBtn').addEventListener('click', () => setAuthMode('register'));
  document.getElementById('goToLoginBtn').addEventListener('click', () => setAuthMode('login'));

  if (window.location.hash === '#register') setAuthMode('register');

  /* ---------- Password visibility toggle ---------- */

  document.querySelectorAll('.toggle-pwd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      const icon = btn.querySelector('i');
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      icon.classList.replace(reveal ? 'fa-eye' : 'fa-eye-slash', reveal ? 'fa-eye-slash' : 'fa-eye');
    });
  });

  /* ---------- Sign In ---------- */

  function showUnverifiedNotice(message, identifier) {
    feedback.className = 'form-feedback error';
    feedback.innerHTML = `
      <div class="unverified-notice">
        <div class="unverified-text">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <span>${esc(message)}</span>
        </div>
        <button type="button" id="btnResendVerification" class="resend-btn">
          <i class="fa-solid fa-paper-plane"></i> Resend Verification Email
        </button>
      </div>`;

    document.getElementById('btnResendVerification').addEventListener('click', async () => {
      try {
        showFeedback('success', 'Sending new verification link to your email...');
        const result = await window.OUTR.resendVerification(identifier);
        showFeedback('success', result.message);
      } catch (err) {
        showFeedback('error', err.message);
      }
    });
  }

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const identifier = loginIdInput.value.trim();
    const password = document.getElementById('studentPassword').value;

    if (!identifier) {
      return showFeedback('error', 'Please enter your OUTR Registration Number or Email.');
    }
    if (password.length < 4) {
      return showFeedback('error', 'Please enter your valid password.');
    }

    const btn = loginForm.querySelector('button[type="submit"]');
    setButtonLoading(btn, true, 'Signing In...');

    try {
      const { profile } = await window.OUTR.signIn(identifier, password);
      showFeedback('success', `Welcome, ${profile.full_name}! Redirecting to your Student Dashboard...`);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 550);
    } catch (err) {
      if (err.data && err.data.unverified) {
        showUnverifiedNotice(err.message, identifier);
      } else {
        showFeedback('error', err.message);
      }
      setButtonLoading(btn, false);
    }
  });

  /* ---------- Register ---------- */

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const form = {
      fullName: document.getElementById('regFullName').value,
      regNo: document.getElementById('regNumber').value,
      email: document.getElementById('regEmail').value,
      program: document.getElementById('regProgram').value,
      password: document.getElementById('regPassword').value,
      confirmPassword: document.getElementById('regConfirmPassword').value,
    };

    const btn = registerForm.querySelector('button[type="submit"]');
    setButtonLoading(btn, true, 'Creating Account...');

    try {
      const result = await window.OUTR.registerStudent(form);
      registerForm.reset();
      setAuthMode('login');
      loginIdInput.value = result.reg_no;
      showFeedback('success', result.message);
    } catch (err) {
      showFeedback('error', err.message);
    } finally {
      setButtonLoading(btn, false);
    }
  });

  /* ---------- Forgot password ---------- */

  document.getElementById('forgotPasswordLink').addEventListener('click', async (event) => {
    event.preventDefault();

    const identifier = loginIdInput.value.trim();
    if (!identifier) {
      return showFeedback(
        'error',
        'Please enter your Registration Number or Email first so we can send your reset link.'
      );
    }

    showFeedback('success', 'Sending password reset email...');
    try {
      const result = await window.OUTR.sendPasswordReset(identifier);
      showFeedback('success', result.message);
    } catch (err) {
      showFeedback('error', err.message);
    }
  });
})();
