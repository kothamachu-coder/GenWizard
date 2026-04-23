// Mark active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
});
