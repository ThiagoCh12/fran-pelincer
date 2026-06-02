// ============================================================
// SUELLEN FREITAS ESTÉTICA – main.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Ano dinâmico no footer ----
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ============================================================
  // HEADER — transparente no topo, sólido ao rolar
  // ============================================================
  const header = document.getElementById('header');

  function updateHeader() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // ============================================================
  // MENU MOBILE
  // ============================================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const overlay = document.createElement('div');
  overlay.className = 'mobile-overlay';
  document.body.appendChild(overlay);

  function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('show');
    menuToggle.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('show');
    menuToggle.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.mobile-nav-link, .btn-whatsapp-mobile').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ============================================================
  // SMOOTH SCROLL para links âncora
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = header.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // FADE-IN com Intersection Observer (stagger em grupos)
  // ============================================================
  const fadeEls = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const parent = el.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.fade-in:not(.visible)'));
      const idx = siblings.indexOf(el);
      const delay = Math.max(0, idx) * 90;
      setTimeout(() => el.classList.add('visible'), delay);
      fadeObserver.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));

  // ============================================================
  // CONTADOR animado na nota do Google
  // ============================================================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1200;
    const fps = 60;
    const frames = (duration / 1000) * fps;
    const step = target / frames;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 1000 / fps);
  }

});
