/* Theme 01 — The Wellness Editorial Interactions */
(function () {
  'use strict';

  // Mobile navigation
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Magazine service index accordion
  const serviceRows = document.querySelectorAll('[data-service-row]');
  serviceRows.forEach((row) => {
    const btn = row.querySelector('.service-trigger');
    btn?.addEventListener('click', () => {
      const isActive = row.classList.contains('is-active');
      serviceRows.forEach((r) => {
        r.classList.remove('is-active');
        r.querySelector('.service-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        row.classList.add('is-active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Oversized patient quotations switcher
  const quotes = [
    {
      text: '“The doctor is highly knowledgeable, patient, and takes the time to explain the treatment plan clearly. The exercises and guidance provided have helped me improve my recovery and mobility significantly.”',
      author: 'Krunal Patel',
      meta: '5.0 ★ Google Review · Mobility & Recovery'
    },
    {
      text: '“I was suffering from neck and shoulder pain due to cervical spondylosis. Within just two weeks, I experienced significant relief from my pain. Dr. Sweta also suggested exercises to help me maintain my recovery.”',
      author: 'Ashwini Pawar',
      meta: '5.0 ★ Google Review · Cervical Spondylosis'
    },
    {
      text: '“Dr. Sweta Rathod is extremely caring and supportive. She guided me through my rehabilitation phase with so much attention and encouragement, making my recovery journey smooth and comfortable.”',
      author: 'Maya Nair',
      meta: '5.0 ★ Google Review · Rehabilitation'
    },
    {
      text: '“My wife had back pain for a long time. We received final relief through U & I Physiotherapy Clinic—now she can stand for long durations without any back pain.”',
      author: 'Ranvijay Prasad',
      meta: '5.0 ★ Google Review · Back Pain Treatment'
    },
    {
      text: '“I have rotator cuff arthropathy, and within 15 sessions at U & I Physiotherapy Clinic I feel almost complete relief in pain. The behaviour of Dr. Sweta and her staff is so supportive.”',
      author: 'Bhavin Patel',
      meta: '5.0 ★ Google Review · Rotator Cuff Care'
    }
  ];

  let qIndex = 0;
  const qText = document.querySelector('[data-quote-text]');
  const qAuthor = document.querySelector('[data-quote-author]');
  const qMeta = document.querySelector('[data-quote-meta]');
  const qCount = document.querySelector('[data-quote-count]');

  function renderQuote(idx) {
    if (!qText || !qAuthor || !qMeta) return;
    const item = quotes[idx];
    qText.textContent = item.text;
    qAuthor.textContent = item.author;
    qMeta.textContent = item.meta;
    if (qCount) qCount.textContent = `${idx + 1} / ${quotes.length}`;
  }

  document.querySelector('[data-quote-prev]')?.addEventListener('click', () => {
    qIndex = (qIndex - 1 + quotes.length) % quotes.length;
    renderQuote(qIndex);
  });

  document.querySelector('[data-quote-next]')?.addEventListener('click', () => {
    qIndex = (qIndex + 1) % quotes.length;
    renderQuote(qIndex);
  });

  // FAQ accordion
  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn?.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // WhatsApp appointment enquiry
  const form = document.querySelector('[data-booking-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();
    const concern = (data.get('concern') || '').toString().trim();
    const slot = (data.get('slot') || '').toString().trim();
    const notes = (data.get('notes') || '').toString().trim();

    const lines = [
      'Hello Dr. Sweta Patel, I would like to request an appointment at U & I Physiotherapy Clinic.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      concern ? `Primary Concern: ${concern}` : '',
      slot ? `Preferred Timing: ${slot}` : '',
      notes ? `Notes: ${notes}` : ''
    ].filter(Boolean);

    const url = `https://wa.me/919724601053?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
