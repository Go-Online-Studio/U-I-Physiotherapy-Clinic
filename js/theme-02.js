/* Theme 02 — Motion & Recovery Interactions */
(function () {
  'use strict';

  // Mobile menu
  const menuBtn = document.querySelector('[data-menu-btn]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Service List with dynamic image switch
  const stageImg = document.querySelector('[data-stage-img]');
  const stageCap = document.querySelector('[data-stage-caption]');
  const serviceItems = document.querySelectorAll('[data-service-item]');

  function activateService(item) {
    serviceItems.forEach((el) => {
      el.classList.remove('is-active');
      el.querySelector('.service-btn')?.setAttribute('aria-expanded', 'false');
    });
    item.classList.add('is-active');
    item.querySelector('.service-btn')?.setAttribute('aria-expanded', 'true');
    const src = item.getAttribute('data-img');
    const alt = item.getAttribute('data-alt');
    const cap = item.getAttribute('data-caption');
    if (stageImg && src) {
      stageImg.src = src;
      if (alt) stageImg.alt = alt;
    }
    if (stageCap && cap) {
      stageCap.textContent = cap;
    }
  }

  serviceItems.forEach((item) => {
    const btn = item.querySelector('.service-btn');
    btn?.addEventListener('click', () => activateService(item));
    btn?.addEventListener('mouseenter', () => activateService(item));
  });

  // Subtle scroll-driven hero image movement (respecting reduced motion)
  const heroImg = document.querySelector('[data-hero-img]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroImg && !prefersReduced) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 600);
      heroImg.style.transform = `scale(${1.03 + y * 0.00012}) translateY(${y * 0.08}px)`;
    }, { passive: true });
  }

  // FAQ toggles
  document.querySelectorAll('[data-faq-row]').forEach((row) => {
    const btn = row.querySelector('.faq-btn');
    btn?.addEventListener('click', () => {
      const open = row.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // WhatsApp booking
  const form = document.querySelector('[data-motion-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = [
      'Hello Dr. Sweta Patel, I would like to book a physiotherapy assessment at U & I Physiotherapy Clinic.',
      `Name: ${fd.get('name') || ''}`,
      `Phone: ${fd.get('phone') || ''}`,
      `Focus Area: ${fd.get('focus') || ''}`,
      `Preferred Timing: ${fd.get('timing') || ''}`
    ].join('\n');
    window.open(`https://wa.me/919724601053?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
})();
