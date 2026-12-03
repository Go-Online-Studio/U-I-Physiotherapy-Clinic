/* Theme 04 — The Human Touch Interactions */
(function () {
  'use strict';

  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-acc-item]').forEach((item) => {
    const btn = item.querySelector('.acc-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  const form = document.querySelector('[data-human-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = [
      'Hello Dr. Sweta Patel, I would like to book a visit at U & I Physiotherapy Clinic.',
      `Name: ${fd.get('name') || ''}`,
      `Phone: ${fd.get('phone') || ''}`,
      `Care Needed: ${fd.get('care') || ''}`,
      `Preferred Time: ${fd.get('time') || ''}`
    ].join('\n');
    window.open(`https://wa.me/919724601053?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
})();
