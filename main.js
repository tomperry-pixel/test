/* =============================================
   MIRUS PROPERTY SOLUTIONS — MAIN JS
   ============================================= */

// --- NAV: scroll effect + hamburger ---
const header    = document.getElementById('site-header');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// --- FAB CTA: show after scrolling past hero ---
const fabCta = document.querySelector('.fab-cta');
const hero   = document.querySelector('.hero');

const fabObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) {
    fabCta.classList.add('visible');
  } else {
    fabCta.classList.remove('visible');
  }
}, { threshold: 0.1 });

if (hero) fabObserver.observe(hero);

// --- SCROLL ANIMATIONS ---
const animateEls = document.querySelectorAll('[data-animate]');

const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

animateEls.forEach(el => animObserver.observe(el));

// --- CONTACT FORM ---
const form        = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate async submission
    setTimeout(() => {
      form.hidden = true;
      formSuccess.hidden = false;
    }, 1200);
  });
}

// --- SMOOTH SCROLL FOR ANCHOR LINKS ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 88; // header height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// --- ADD data-animate TO KEY SECTIONS ON LOAD ---
// (Avoids cluttering HTML; progressively enhance)
const animateTargets = [
  '.service-card',
  '.process-step',
  '.why-point',
  '.area-card',
  '.testimonial-card',
  '.gallery-item',
  '.trust-item',
];

animateTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.setAttribute('data-animate', '');
    el.style.transitionDelay = `${i * 80}ms`;
    animObserver.observe(el);
  });
});
