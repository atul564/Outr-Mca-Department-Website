/**
 * reset-password.html - Landing page for the Supabase "reset password" email link
 */
(async function () {
  'use strict';

  const { escapeHtml: esc } = window.OUTR;
  const bodyEl = document.getElementById('resetBody');

  const alertHtml = (type, message) => {
    const icon = type === 'ok' ? 'fa-circle-check' : 'fa-circle-exclamation';
    return `<div class="alert alert-${type}"><i class="fa-solid ${icon}"></i><span>${esc(message)}</span></div>`;
  };

  function showInvalid(message) {
    bodyEl.innerHTML = `
      ${alertHtml('err', message)}
      <a href="login.html" class="submit-btn"><i class="fa-solid fa-arrow-left"></i> <span>Return to Login</span></a>`;
  }

  const INVALID_LINK =
    'This password reset link is invalid or has expired. Please request a new one from the login page.';

  if (window.OUTR.getRedirectError()) return showInvalid(INVALID_LINK);
  if (!window.OUTR.isConfigured) {
    return showInvalid('The student portal is not configured yet. Please contact the site administrator.');
  }

  let user;
  try {
    // Waits until supabase-js has processed the recovery tokens in the link.
    const { data } = await window.OUTR.client.auth.getSession();
    const session = data && data.session;
    if (!session || !window.OUTR.hasRecoverySession()) return showInvalid(INVALID_LINK);
    user = session.user;
  } catch (_) {
    return showInvalid(INVALID_LINK);
  }

  const meta = user.user_metadata || {};
  bodyEl.innerHTML = `
    <div id="resetAlert"></div>
    <p style="font-size: 0.83rem; color: #475569; margin-bottom: 1rem;">
      Resetting password for <strong>${esc(meta.full_name || 'your account')}</strong> (${esc(user.email)})
    </p>
    <form id="resetPasswordForm">
      <div class="form-group">
        <label for="new_password">New Password</label>
        <div class="input-wrap">
          <i class="fa-solid fa-lock" style="color:#94a3b8;"></i>
          <input type="password" id="new_password" placeholder="Minimum 6 characters" autocomplete="new-password" required>
        </div>
      </div>
      <div class="form-group">
        <label for="confirm_password">Confirm New Password</label>
        <div class="input-wrap">
          <i class="fa-solid fa-lock" style="color:#94a3b8;"></i>
          <input type="password" id="confirm_password" placeholder="Re-enter password" autocomplete="new-password" required>
        </div>
      </div>
      <button type="submit" class="submit-btn" id="resetSubmitBtn">
        <span>Update Password</span> <i class="fa-solid fa-check"></i>
      </button>
    </form>`;

  const form = document.getElementById('resetPasswordForm');
  const alertBox = document.getElementById('resetAlert');
  const submitBtn = document.getElementById('resetSubmitBtn');
  const submitHtml = submitBtn.innerHTML;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const newPassword = document.getElementById('new_password').value;
    const confirmPassword = document.getElementById('confirm_password').value;

    if (newPassword.length < 6 || newPassword.length > 128) {
      alertBox.innerHTML = alertHtml('err', 'New password must be between 6 and 128 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      alertBox.innerHTML = alertHtml('err', 'Passwords do not match. Please re-enter.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Updating...</span>';

    try {
      const result = await window.OUTR.updatePassword(newPassword);
      bodyEl.innerHTML = `
        ${alertHtml('ok', result.message)}
        <a href="login.html" class="submit-btn"><span>Go to Sign In</span> <i class="fa-solid fa-arrow-right"></i></a>`;
    } catch (err) {
      alertBox.innerHTML = alertHtml('err', err.message);
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitHtml;
    }
  });
})();
