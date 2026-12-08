// Afro's Chicken 2026 — shared behaviour for every page.
// Exposes window.afros = { isStatic, reduced, lenis, onScroll(fn), scrollOffset() } and window.afrosLoaderDone.
// Load order on each page: vendor/lenis.min.js → site.js → page script.
(() => {
  const root = document.documentElement;
  const isStatic = new URLSearchParams(location.search).has('static');   // ?static renders the settled end-state (PNG export)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollFns = [];
  const afros = window.afros = {
    isStatic, reduced, lenis: null,
    onScroll: (fn) => scrollFns.push(fn),
    scrollOffset: () => -80,            // pages with extra sticky bars override this
  };

  // Loader (after bar-topas.ch): holds at least 2.6s, finishes on window load (max 6s), lifts the stripes, resolves afrosLoaderDone
  window.afrosLoaderDone = new Promise((resolve) => {
    const el = document.getElementById('loader');
    if (!el || isStatic) { el?.remove(); return resolve(); }
    const msg = document.getElementById('loaderMsg'), bar = document.getElementById('loaderBar');
    const lines = ['Firing up the grill…', 'Basting the chicken. Lekker.', 'Cutting the chips. With love.',
                   'Someone tasted the sauce. Starting over.', 'Buttering the rolls…', 'Heita! Nearly there…'];
    let i = 0, loaded = document.readyState === 'complete';
    const t0 = performance.now(), MIN = 2600;
    const swap = setInterval(() => {
      msg.classList.add('is-swap');
      setTimeout(() => { i = (i + 1) % lines.length; msg.textContent = lines[i]; msg.classList.remove('is-swap'); }, 250);
    }, 1300);
    const tick = setInterval(() => {
      const t = (performance.now() - t0) / MIN;
      bar.style.transform = `scaleX(${loaded ? Math.min(1, t) : Math.min(.9, t * .9)})`;
      if (loaded && t >= 1) {
        clearInterval(tick); clearInterval(swap);
        setTimeout(() => { el.classList.add('is-out'); resolve(); setTimeout(() => el.remove(), 1200); }, 250);
      }
    }, 50);
    addEventListener('load', () => { loaded = true; });
    setTimeout(() => { loaded = true; }, 6000);
  });

  if (isStatic) { root.classList.add('is-static'); return; }
  root.classList.add('js');

  // Smooth scroll (Lenis, as bar-topas.ch) — paused while the loader is up; in-page links glide below the sticky bars
  if (!reduced && window.Lenis) {
    afros.lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.4, autoRaf: true });
    afros.lenis.stop();
    window.afrosLoaderDone.then(() => { if (!root.classList.contains('is-locked')) afros.lenis.start(); });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === '#') { e.preventDefault(); return; }   // placeholder links (delivery partners etc.) stay put
    const target = a && a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
    if (!target || target.closest('[data-product]')) return;
    e.preventDefault();
    if (afros.lenis) afros.lenis.scrollTo(target, { offset: afros.scrollOffset(), duration: 1.4 });
    else scrollTo({ top: target.getBoundingClientRect().top + scrollY + afros.scrollOffset() });
  });

  // Burger nav (≤1280px): full-screen panel under the header; page behind is inert and still while it's open
  const burger = document.querySelector('.header__burger'), mnav = document.getElementById('mnav');
  if (burger && mnav) {
    const setNav = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mnav.classList.toggle('is-open', open); mnav.inert = !open;
      [...document.body.children].forEach((el) => { if (el !== mnav && !el.classList.contains('header') && el.tagName !== 'SCRIPT') el.inert = open; });
      root.classList.toggle('is-locked', open); root.style.overflow = open ? 'hidden' : '';
      if (open) afros.lenis?.stop(); else afros.lenis?.start();
    };
    burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { setNav(false); burger.focus(); } });
    matchMedia('(min-width: 1281px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });
  }

  // Entrance reveals + dash draw + heading line masks (start once the loader lifts)
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  window.afrosLoaderDone.then(() => document.querySelectorAll('[data-reveal], [data-lines], .dash').forEach((el) => io.observe(el)));

  // Sticky header compacts after 40px; page scroll hooks share one rAF
  const header = document.querySelector('.header');
  scrollFns.unshift(() => header.classList.toggle('is-stuck', scrollY > 40));
  // Sticky sub-bars (menu categories, shop finder): flag when pinned so CSS can fill the gap above them
  const bars = [...document.querySelectorAll('[data-sticky-bar]')];
  if (bars.length) scrollFns.push(() => bars.forEach((b) => b.classList.toggle('is-pinned', b.getBoundingClientRect().top <= parseFloat(getComputedStyle(b).top) + 1)));
  let ticking = false;
  const run = () => { scrollFns.forEach((fn) => fn()); ticking = false; };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  window.afrosLoaderDone.then(run); run();

  // Mock forms: no backend in the mockup — confirm inline instead of submitting
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-mock-form]');
    if (!form) return;
    e.preventDefault();
    form.classList.add('is-sent');
    form.querySelector('[data-form-done]')?.focus();
  });

  // Rotating locations headline in the footer
  const words = [...document.querySelectorAll('#rotator > span')];
  let w = 0;
  if (!reduced && words.length > 1) setInterval(() => {
    words[w].classList.replace('is-on', 'is-off');
    const prev = words[w];
    setTimeout(() => {   // reset below the mask without animating back through view
      prev.style.transition = 'none'; prev.classList.remove('is-off');
      void prev.offsetWidth; prev.style.transition = '';
    }, 650);
    w = (w + 1) % words.length; words[w].classList.add('is-on');
  }, 1800);
})();
