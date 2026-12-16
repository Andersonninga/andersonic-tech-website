/**
 * Andersonic Technology - Portfolio Filtering & Project Modal
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  // 1. Portfolio Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      portfolioItems.forEach((item) => {
        const categories = (item.getAttribute('data-categories') || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);

        if (shouldShow) {
          item.classList.remove('is-hidden');
          requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.classList.add('is-hidden');
          item.style.opacity = '0';
          item.style.transform = 'translateY(10px)';
        }
      });

      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });

  // 2. Project Details / Lightbox Modal
  const modalEl = document.getElementById('projectModal');
  if (modalEl && typeof bootstrap !== 'undefined') {
    const modal = new bootstrap.Modal(modalEl);
    const modalTitle = document.getElementById('projectModalLabel');
    const modalCategory = document.getElementById('modalCategory');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalExternalLink = document.getElementById('modalExternalLink');

    document.querySelectorAll('.js-open-modal').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const title = trigger.getAttribute('data-title') || '';
        const category = trigger.getAttribute('data-category') || '';
        const desc = trigger.getAttribute('data-desc') || '';
        const url = trigger.getAttribute('data-url') || '';
        const image = trigger.getAttribute('data-image') || '';
        const alt = trigger.getAttribute('data-alt') || title;

        if (modalTitle) modalTitle.textContent = title;
        if (modalCategory) modalCategory.textContent = category;
        if (modalDescription) modalDescription.textContent = desc;
        if (modalImage) {
          modalImage.src = image;
          modalImage.alt = alt;
        }

        if (modalExternalLink) {
          if (url && url !== '#') {
            modalExternalLink.href = url;
            modalExternalLink.classList.remove('d-none');
          } else {
            modalExternalLink.classList.add('d-none');
          }
        }

        modal.show();
      });
    });
  }
});
