const landing = document.getElementById('landing');
const loginContainer = document.getElementById('loginFormContainer');
const registerContainer = document.getElementById('registerFormContainer');
const dashboard = document.getElementById('dashboard');
const opd = document.getElementById('opd');
const contactDoctor = document.getElementById('contactDoctor');
const diseaseInfo = document.getElementById('diseaseInfo');

document.getElementById('showLoginBtn').addEventListener('click', () => {
  loginContainer.classList.remove('hidden');
  registerContainer.classList.add('hidden');
});
document.getElementById('showRegisterBtn').addEventListener('click', () => {
  registerContainer.classList.remove('hidden');
  loginContainer.classList.add('hidden');
});
document.getElementById('backToLandingFromLogin').addEventListener('click', () => {
  loginContainer.classList.add('hidden');
});
document.getElementById('backToLandingFromRegister').addEventListener('click', () => {
  registerContainer.classList.add('hidden');
});
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  landing.classList.add('hidden');
  dashboard.classList.remove('hidden');
});
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  landing.classList.add('hidden');
  dashboard.classList.remove('hidden');
});
document.getElementById('logoutBtn').addEventListener('click', () => {
  dashboard.classList.add('hidden');
  landing.classList.remove('hidden');
});
document.getElementById('btnOPD').addEventListener('click', () => showSection(opd));
document.getElementById('btnContactDoctor').addEventListener('click', () => showSection(contactDoctor));
document.getElementById('btnDiseaseInfo').addEventListener('click', () => showSection(diseaseInfo));
document.querySelectorAll('.backToDashboard').forEach(btn => {
  btn.addEventListener('click', () => {
    hideAll();
    dashboard.classList.remove('hidden');
  });
});

function showSection(section) {
  hideAll();
  section.classList.remove('hidden');
}

function hideAll() {
  opd.classList.add('hidden');
  contactDoctor.classList.add('hidden');
  diseaseInfo.classList.add('hidden');
}
