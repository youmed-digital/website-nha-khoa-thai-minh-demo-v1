// Decorative motion and reading progress. Content remains visible without JavaScript.
(() => {
  const track = document.getElementById('hero-track');
  const slides = [...track.children];
  const previous = document.getElementById('hero-prev');
  const next = document.getElementById('hero-next');
  let activeSlide = 0;
  function syncSlideHeight() {
    const height = slides[0].getBoundingClientRect().height;
    slides.slice(1).forEach(slide => { slide.style.height = `${height}px`; });
  }
  function updateArrows() {
    previous.hidden = activeSlide === 0;
    next.hidden = activeSlide === slides.length - 1;
  }
  function goToSlide(index) {
    activeSlide = Math.max(0, Math.min(slides.length - 1, index));
    track.scrollTo({left: activeSlide * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    updateArrows();
  }
  syncSlideHeight();
  updateArrows();
  previous.addEventListener('click', () => goToSlide(activeSlide - 1));
  next.addEventListener('click', () => goToSlide(activeSlide + 1));
  let slideTick = false;
  track.addEventListener('scroll', () => {
    if (slideTick) return;
    slideTick = true;
    requestAnimationFrame(() => {
      activeSlide = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
      updateArrows();
      slideTick = false;
    });
  }, {passive: true});
  let dragStart = null;
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.target.closest('a,button')) return;
    dragStart = {x: event.clientX, scrollLeft: track.scrollLeft};
    track.classList.add('is-dragging');
  });
  window.addEventListener('pointermove', event => {
    if (!dragStart) return;
    track.scrollLeft = dragStart.scrollLeft - (event.clientX - dragStart.x);
  });
  window.addEventListener('pointerup', () => {
    if (!dragStart) return;
    dragStart = null;
    track.classList.remove('is-dragging');
    goToSlide(Math.round(track.scrollLeft / track.clientWidth));
  });
  window.addEventListener('resize', () => { syncSlideHeight(); goToSlide(activeSlide); }, {passive: true});
  window.addEventListener('load', syncSlideHeight, {once: true});

  const fill = document.getElementById('scroll-progress-fill');
  let pending = false;
  function updateProgress() {
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = max ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
    fill.style.transform = `scaleX(${ratio})`;
    pending = false;
  }
  function scheduleProgress() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateProgress);
    }
  }
  updateProgress();
  window.addEventListener('scroll', scheduleProgress, {passive: true});
  window.addEventListener('resize', scheduleProgress, {passive: true});
  window.addEventListener('load', scheduleProgress, {once: true});

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const selector = [
    '.hero-copy', '.hero-visual', '.section-heading', '.service-card', '.usp-card',
    '.doctor-carousel', '#doctors .section-bottom', '.gallery-shell',
    '.video-cover', '.promo-card', '#promotions .section-bottom',
    '.booking-visual', '.booking-panel'
  ].join(',');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.08, rootMargin: '0px 0px -28px 0px'});
  document.querySelectorAll(selector).forEach(element => {
    element.classList.add('motion-reveal');
    if (element.matches('.service-card,.usp-card,.promo-card')) {
      const index = [...element.parentElement.children].indexOf(element);
      element.style.setProperty('--motion-delay', `${Math.min(index % 3, 2) * 85}ms`);
    }
    observer.observe(element);
  });
})();
