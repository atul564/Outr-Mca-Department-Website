/**
 * dashboard.html - Protected student dashboard
 */
(async function () {
  'use strict';

  const { escapeHtml: esc, formatProgramName } = window.OUTR;
  const LOGIN_PAGE = 'login.html';
  const byId = (id) => document.getElementById(id);

  async function logout() {
    await window.OUTR.signOut();
    window.location.replace(LOGIN_PAGE);
  }

  byId('logoutBtn').addEventListener('click', logout);

  const student = await window.OUTR.getCurrentStudent();
  if (!student) {
    await window.OUTR.signOut();
    window.location.replace(LOGIN_PAGE);
    return;
  }

  const { profile } = student;
  const programName = formatProgramName(profile.program);
  const status = profile.status.charAt(0).toUpperCase() + profile.status.slice(1);
  const joined = new Date(profile.created_at).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  byId('welcomeHeading').textContent = `Welcome, ${profile.full_name}!`;
  byId('welcomeSub').innerHTML = `${esc(programName)} &bull; Reg No: <strong>${esc(profile.reg_no || 'N/A')}</strong>`;
  byId('profName').textContent = profile.full_name;
  byId('profRegNo').textContent = profile.reg_no || 'N/A';
  byId('profEmail').textContent = profile.email;
  byId('profProgram').textContent = programName;
  byId('profStatus').textContent = status;
  byId('profJoined').textContent = joined;
  byId('curriculumText').textContent = `Access syllabus, lab manuals & credit structure for ${programName}.`;

  byId('loadingState').classList.add('hidden');
  byId('dashboardContent').classList.remove('hidden');

  // Keep multiple tabs in sync: signing out in one tab signs out all of them.
  window.OUTR.client.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') window.location.replace(LOGIN_PAGE);
  });
})();
