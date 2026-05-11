// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('ham');
  const links = document.querySelector('.nav-links');
  if (ham && links) {
    ham.addEventListener('click', () => links.classList.toggle('open'));
  }
});
