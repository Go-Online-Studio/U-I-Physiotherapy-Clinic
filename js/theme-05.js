/* Theme 05 — Restore Studio Interactions */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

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

  // Treatment navigation switcher
  const detailTitle = document.querySelector('[data-t5-title]');
  const detailCopy = document.querySelector('[data-t5-copy]');
  const items = document.querySelectorAll('[data-t5-item]');

  items.forEach((item) => {
    const btn = item.querySelector('.treatment-btn');
    const activate = () => {
      items.forEach((el) => el.classList.remove('is-active'));
      item.classList.add('is-active');
      if (detailTitle) detailTitle.textContent = item.getAttribute('data-title') || '';
      if (detailCopy) detailCopy.textContent = item.getAttribute('data-copy') || '';
    };
    btn?.addEventListener('click', activate);
    btn?.addEventListener('mouseenter', activate);
  });

  // Testimonial switcher
  const reviews = [
    {
      quote: '“The doctor is highly knowledgeable, patient, and takes the time to explain the treatment plan clearly. The exercises and guidance provided have helped me improve my recovery and mobility significantly.”',
      author: 'Krunal Patel · 5.0 ★ Google Review'
    },
    {
      quote: '“I was suffering from neck and shoulder pain due to cervical spondylosis. Within just two weeks, I experienced significant relief from my pain.”',
      author: 'Ashwini Pawar · 5.0 ★ Google Review'
    },
    {
      quote: '“I have rotator cuff arthropathy, and within 15 sessions I feel almost relief in pain. The behaviour of Dr. Shweta and her staff is so good.”',
      author: 'Bhavin Patel · 5.0 ★ Google Review'
    }
  ];
  let rIdx = 0;
  const rQuote = document.querySelector('[data-t5-quote]');
  const rAuthor = document.querySelector('[data-t5-author]');
  document.querySelector('[data-t5-next]')?.addEventListener('click', () => {
    rIdx = (rIdx + 1) % reviews.length;
    if (rQuote) rQuote.textContent = reviews[rIdx].quote;
    if (rAuthor) rAuthor.textContent = reviews[rIdx].author;
  });

  // WhatsApp appointment
  const form = document.querySelector('[data-studio-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = [
      'Hello Dr. Sweta Patel, I would like to reserve an appointment at U & I Physiotherapy Clinic.',
      `Name: ${fd.get('name') || ''}`,
      `Phone: ${fd.get('phone') || ''}`,
      `Focus: ${fd.get('focus') || ''}`,
      `Session: ${fd.get('slot') || ''}`
    ].join('\n');
    window.open(`https://wa.me/919724601053?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
})();
