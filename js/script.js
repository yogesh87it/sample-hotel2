/* =========================================
   PALM COVE GOA — script.js
   ========================================= */

function toggleNav() {
  document.getElementById('nav').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', function () {
  // Close nav on link click
  document.querySelectorAll('#nav a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('nav').classList.remove('open');
      document.getElementById('hamburger').classList.remove('open');
    });
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});

// Header scroll effect
window.addEventListener('scroll', function () {
  const h = document.getElementById('header');
  if (!h) return;
  h.classList.toggle('scrolled', window.scrollY > 50);
});
