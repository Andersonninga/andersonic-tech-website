/**
 * Andersonic Technology - Main UI & Navigation Controller
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.site-navbar');
  const navLinks = document.querySelectorAll('.nav-center .nav-link');
  const navbarCollapse = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTop');
  const yearEl = document.getElementById('current-year');

  // 1. Automatically update copyright year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky navbar background & back-to-top visibility on scroll
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Back-to-top click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Close mobile menu automatically when a nav link is clicked
  if (navbarCollapse && typeof bootstrap !== 'undefined') {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });
    document.querySelectorAll('#mainNavbar a.nav-link, #mainNavbar .nav-actions a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 5. Active navigation indicator using IntersectionObserver
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 6. Pre-select service in Contact Form when clicking "Learn More" on a service card
  document.querySelectorAll('.js-service-select').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedService = btn.getAttribute('data-service');
      const serviceSelect = document.getElementById('service');
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
    });
  });
});
