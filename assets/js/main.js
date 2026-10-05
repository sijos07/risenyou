/* Responsive navigation */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.querySelectorAll('#navMenu a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }));
}

/* Hero carousel: smooth transitions, slower pacing, pause on hover/focus. */
(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.slide-dots .dot')];
  const label = document.querySelector('.card-label');
  const noteTitle = document.querySelector('.class-note strong');
  const noteSub = document.querySelector('.class-note small');
  const visual = document.querySelector('.learning-card');
  if (!slides.length) return;

  let current = Math.max(0, slides.findIndex(slide => slide.classList.contains('active')));
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
    const slide = slides[current];
    if (label && slide.dataset.label) label.textContent = slide.dataset.label;
    if (noteTitle && slide.dataset.title) noteTitle.textContent = slide.dataset.title;
    if (noteSub && slide.dataset.sub) noteSub.textContent = slide.dataset.sub;
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (!reduceMotion && !document.hidden) timer = window.setInterval(() => show(current + 1), 4400);
  }
  dots.forEach((dot, index) => dot.addEventListener('click', () => { show(index); start(); }));
  if (visual) {
    visual.addEventListener('mouseenter', stop);
    visual.addEventListener('mouseleave', start);
    visual.addEventListener('focusin', stop);
    visual.addEventListener('focusout', start);
  }
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  show(current);
  start();
})();

/* Reveal sections gently as they enter view. If IntersectionObserver isn't available,
   leave everything visible rather than hiding content. */
(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.section-heading, .class-card, .course-chip, .speech-grid > *, .special-grid > *, .step, .highlight-grid > *, .testimonial-grid article, .about-card, .join-card, .brochure-card, .web-services-copy, .web-service-card');
  targets.forEach((el, index) => {
    el.classList.add('js-reveal');
    el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  targets.forEach(el => observer.observe(el));
})();
