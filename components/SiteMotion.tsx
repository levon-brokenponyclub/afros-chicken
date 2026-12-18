'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';
import {
  finishLoader,
  getLenis,
  loaderDone,
  onScroll,
  prefersReducedMotion,
  runScrollHandlers,
  scrollOffset,
  setLenis,
} from '@/lib/motion';

/** Starts the behaviour every page shares: smooth scroll, in-page links, entrance reveals and pinned sticky bars. */
export function SiteMotion() {
  useEffect(() => {
    if (!document.getElementById('loader')) finishLoader();
    const root = document.documentElement;
    let active = true;

    // Smooth scroll, paused while the loader is up
    if (!prefersReducedMotion()) {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.4, autoRaf: true });
      lenis.stop();
      setLenis(lenis);
      loaderDone.then(() => {
        if (active && !root.classList.contains('is-locked')) lenis.start();
      });
    }

    // In-page links glide to a stop below the sticky bars
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target || e.defaultPrevented) return;
      e.preventDefault();
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(target, { offset: scrollOffset(), duration: 1.4 });
      else scrollTo({ top: target.getBoundingClientRect().top + scrollY + scrollOffset() });
    };
    document.addEventListener('click', onClick);

    // Entrance reveals, heading line masks and dash draw, once the loader lifts
    const reveals = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          reveals.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    loaderDone.then(() => {
      if (!active) return;
      document.querySelectorAll('[data-reveal], [data-lines], .dash').forEach((el) => reveals.observe(el));
      runScrollHandlers();
    });

    // Sticky sub-bars (menu categories, shop finder): flag when pinned so CSS can fill the gap above them
    const bars = [...document.querySelectorAll<HTMLElement>('[data-sticky-bar]')];
    const stopBars = onScroll(() =>
      bars.forEach((bar) =>
        bar.classList.toggle('is-pinned', bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1),
      ),
    );

    return () => {
      active = false;
      getLenis()?.destroy();
      setLenis(null);
      document.removeEventListener('click', onClick);
      reveals.disconnect();
      stopBars();
    };
  }, []);

  return null;
}
