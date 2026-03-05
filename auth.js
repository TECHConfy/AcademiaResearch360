// auth.js — Login, Signup, Logout (frontend simulation)
let users = [];
let currentUser = null;

function openModal(id) {
  document.getElementById(id).classList.add('active');
  const e1 = document.getElementById('error-msg');
  const e2 = document.getElementById('signup-error');
  if (e1) e1.textContent = '';
  if (e2) e2.textContent = '';
}
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function switchModal(from, to) { closeModal(from); openModal(to); }

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  const errEl = document.getElementById('error-msg');
  if (!email || !pass) { errEl.textContent = 'Please fill in all fields.'; return; }
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { errEl.textContent = 'Invalid email or password.'; return; }
  loginUser(user); closeModal('loginModal');
}
function doSignup() {
  const name  = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass  = document.getElementById('signup-password').value;
  const errEl = document.getElementById('signup-error');
  if (!name || !email || !pass) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (users.find(u => u.email === email)) { errEl.textContent = 'Email already registered.'; return; }
  const user = { name, email, password: pass };
  users.push(user); loginUser(user); closeModal('signupModal');
}
function loginUser(user) {
  currentUser = user;
  document.getElementById('auth-btns').style.display = 'none';
  document.getElementById('user-info').style.display = 'flex';
  document.getElementById('user-avatar').textContent = user.name[0].toUpperCase();
  document.getElementById('user-name-display').textContent = user.name.split(' ')[0];
}
function doLogout() {
  currentUser = null;
  document.getElementById('auth-btns').style.display = 'flex';
  document.getElementById('user-info').style.display = 'none';
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('active'); });
  });
});
