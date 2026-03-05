// navigation.js — Page and tab switching
function showHome() {
  document.getElementById('home-page').style.display = 'flex';
  document.getElementById('app-page').style.display = 'none';
}
function goToApp(tab) {
  document.getElementById('home-page').style.display = 'none';
  document.getElementById('app-page').style.display = 'block';
  switchTab(tab);
}
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelector(`.tab-btn[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`panel-${tab}`).classList.add('active');
}
