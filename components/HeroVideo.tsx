'use client';

import { useEffect, useRef, useState } from 'react';
import { loaderDone, prefersReducedMotion } from '@/lib/motion';
import { Icon } from './Icon';

const MOBILE = '(max-width: 760px)';
const SRC = {
  mobile: '/assets/video/afros-hero-4x5.mp4',
  desktop: '/assets/video/afros-hero-21x9.mp4',
};

/** Full-bleed, always muted hero video over its poster, with a pause/play button. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const mobile = matchMedia(MOBILE);
    let active = true;
    video.muted = true; // React leaves `muted` out of the server HTML, and browsers only autoplay muted video
    const play = () => video.play().catch(() => {});

    // Pick the cut here: iPhone Safari ignores media="" on a video's <source>, so phones would get the 21:9 file.
    // Swaps when the width crosses 760px (rotation, resize), keeping the play/pause state.
    const pick = () => {
      const src = mobile.matches ? SRC.mobile : SRC.desktop;
      if (video.getAttribute('src') === src) return;
      const wasPlaying = video.hasAttribute('src') && !video.paused;
      setStarted(false);
      video.src = src;
      video.load();
      if (wasPlaying) play();
    };
    pick();
    mobile.addEventListener('change', pick);

    // Start from frame one as the loader lifts; reduced motion keeps the poster only
    if (!prefersReducedMotion()) loaderDone.then(() => (active ? play() : undefined));

    return () => {
      active = false;
      mobile.removeEventListener('change', pick);
    };
  }, []);

  const toggle = () => {
    const video = ref.current!;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section className="hero">
      <picture>
        <source media={MOBILE} srcSet="/assets/images/afros-hero-poster-4x5.jpg" />
        <img className="hero__poster" src="/assets/images/afros-hero-poster-21x9.jpg" alt="" />
      </picture>
      <video
        ref={ref}
        className={started ? 'hero__video is-active' : 'hero__video'}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setStarted(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {/* ORDER NOW goes to Shops until each shop has its own Mr D / Uber Eats store link (tracker AF-101) */}
      <nav className="hero__cta" aria-label="Get started" data-reveal="up" style={{ '--d': '600ms' }}>
        <a className="btn btn--secondary" href="/menu">
          <Icon name="arrow" />
          View menu
        </a>
        <a className="btn btn--primary" href="/shops">
          <Icon name="arrow" />
          Order now
        </a>
        <a className="btn btn--secondary" href="/shops">
          <Icon name="arrow" />
          Find a shop
        </a>
      </nav>
      <div className="hero__ctrl" data-reveal="up" style={{ '--d': '700ms' }}>
        <button type="button" aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>
          <span>
            <Icon name={playing ? 'pause' : 'play'} />
          </span>
        </button>
      </div>
    </section>
  );
}
