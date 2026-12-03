/* Theme 03 — Clinical Precision Interactions */
(function () {
  'use strict';

  // Mobile menu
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

  // Anatomical Zone Explorer
  const zones = {
    cervical: {
      title: 'Cervical Spine & Neck',
      summary: 'Targeted manual mobilization, posture retraining, and laser therapy for neck stiffness and radiating arm discomfort.',
      conditions: ['Cervical Pain', 'Cervical Spondylosis', 'Vertigo & Neck Stiffness', 'Nerve Compression']
    },
    shoulder: {
      title: 'Shoulder & Upper Limb',
      summary: 'Progressive range-of-motion restoration and scapular stabilization for stiff or painful shoulder and elbow joints.',
      conditions: ['Frozen Shoulder', 'Rotator Cuff Arthropathy', 'Tennis Elbow', 'Muscular Pain']
    },
    lumbar: {
      title: 'Lumbar Spine & Sciatica',
      summary: 'Decompression-focused physiotherapy, core stabilization, and ergonomic coaching for persistent lower back and nerve pain.',
      conditions: ['Chronic Backache', 'Disc Prolapse', 'Sciatica', 'Nerve Pain']
    },
    knee: {
      title: 'Knee, Hip & Lower Limb',
      summary: 'Milestone-based rehabilitation after joint replacement or ligament injury, plus targeted care for heel and arthritis pain.',
      conditions: ['Knee & Hip Replacement', 'Ligament Injury', 'Osteoarthritis & RA', 'Heel Pain']
    },
    neuro: {
      title: 'Neurological & Facial Care',
      summary: 'Structured neuromuscular re-education and supportive home-visit physiotherapy for nerve and paralysis recovery.',
      conditions: ['Bell’s / Facial Palsy', 'Paralysis Rehabilitation', 'Nerve Pain', 'Home Physiotherapy']
    }
  };

  const titleEl = document.querySelector('[data-zone-title]');
  const summaryEl = document.querySelector('[data-zone-summary]');
  const listEl = document.querySelector('[data-zone-list]');
  const tabs = document.querySelectorAll('[data-zone-tab]');
  const hotspots = document.querySelectorAll('[data-zone-hotspot]');

  function selectZone(key) {
    const data = zones[key];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t.getAttribute('data-zone-tab') === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    hotspots.forEach((h) => {
      h.classList.toggle('is-active', h.getAttribute('data-zone-hotspot') === key);
    });
    if (titleEl) titleEl.textContent = data.title;
    if (summaryEl) summaryEl.textContent = data.summary;
    if (listEl) {
      listEl.innerHTML = data.conditions.map((c) => `<li>${c}</li>`).join('');
    }
  }

  tabs.forEach((t) => t.addEventListener('click', () => selectZone(t.getAttribute('data-zone-tab'))));
  hotspots.forEach((h) => {
    h.addEventListener('click', () => selectZone(h.getAttribute('data-zone-hotspot')));
    h.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectZone(h.getAttribute('data-zone-hotspot'));
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const btn = item.querySelector('.faq-btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // WhatsApp appointment enquiry
  const form = document.querySelector('[data-clinical-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = [
      'Hello Dr. Sweta Patel, I would like to schedule a clinical physiotherapy consultation.',
      `Patient Name: ${fd.get('name') || ''}`,
      `Phone: ${fd.get('phone') || ''}`,
      `Region / Concern: ${fd.get('region') || ''}`,
      `Session Preference: ${fd.get('slot') || ''}`
    ].join('\n');
    window.open(`https://wa.me/919724601053?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
})();
