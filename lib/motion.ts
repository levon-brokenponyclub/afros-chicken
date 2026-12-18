import type Lenis from 'lenis';

// Shared page behaviour: smooth scroll, the homepage loader and one scroll loop. Started by components/SiteMotion.
// Links between pages are plain <a> tags on purpose: every page load starts this module fresh.

let lenis: Lenis | null = null;
export const getLenis = () => lenis;
export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Resolves when the homepage loader lifts; at once on pages without one. */
let resolveLoader: () => void;
export const loaderDone = new Promise<void>((resolve) => {
  resolveLoader = resolve;
});
export const finishLoader = () => resolveLoader();

/** How far above a target in-page links stop. Pages with a second sticky bar set their own. */
const DEFAULT_OFFSET = () => -80;
let offset = DEFAULT_OFFSET;
export const scrollOffset = () => offset();
export const setScrollOffset = (fn: () => number) => {
  offset = fn;
  return () => {
    offset = DEFAULT_OFFSET;
  };
};

/** Offset for a sticky bar that sits under the header's hanging badge. */
export const belowStickyBar = (bar: HTMLElement) => () =>
  -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--below-badge')) + bar.offsetHeight + 8);

const scrollHandlers = new Set<() => void>();
let ticking = false;
export const runScrollHandlers = () => scrollHandlers.forEach((fn) => fn());
const onScrollEvent = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    runScrollHandlers();
    ticking = false;
  });
};

/** Run `fn` now and on every scroll frame. Returns the cleanup. */
export const onScroll = (fn: () => void) => {
  if (!scrollHandlers.size) addEventListener('scroll', onScrollEvent, { passive: true });
  scrollHandlers.add(fn);
  fn();
  return () => {
    scrollHandlers.delete(fn);
    if (!scrollHandlers.size) removeEventListener('scroll', onScrollEvent);
  };
};

/** Freeze or release the page behind an open overlay. */
export const lockPage = (locked: boolean) => {
  const root = document.documentElement;
  root.classList.toggle('is-locked', locked);
  root.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
};
