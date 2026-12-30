'use client';

import { useEffect, useRef } from 'react';
import { HOME_CATEGORIES } from '@/data/menu';
import { onScroll, prefersReducedMotion } from '@/lib/motion';
import { Lines } from './Lines';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Homepage "Our food": the section pins and scrolling down moves the category cards sideways. */
export function MenuShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const giantRef = useRef<HTMLParagraphElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current!;
    const pin = pinRef.current!;
    const giant = giantRef.current!;
    const track = trackRef.current!;
    const cards = [...track.querySelectorAll<HTMLElement>('.mcard')].map((card) => ({
      card,
      photo: card.querySelector('img')!,
    }));
    let distance = 0;

    const update = () => {
      const progress = clamp((scrollY - section.offsetTop) / (distance || 1));
      const x = -progress * distance;
      track.style.transform = `translate3d(${x}px,0,0)`;
      giant.style.transform = `translate3d(${-45 * progress}%,-50%,0)`;
      const vw = innerWidth;
      cards.forEach(({ card, photo }) => {
        const left = card.offsetLeft + x;
        const width = card.offsetWidth;
        const arrival = clamp((vw - left) / (vw / 2 + width / 2)); // enters right → centred
        const crossing = clamp((vw - left) / (vw + width)); // enters right → leaves left
        card.style.setProperty('--rot', `${(6 * (1 - arrival)).toFixed(2)}deg`);
        card.style.setProperty('--sc', (0.86 + 0.14 * arrival).toFixed(3));
        photo.style.setProperty('--pan', `${(-6 + 12 * crossing).toFixed(2)}%`);
        card.classList.toggle('is-on', left < vw * 0.7);
      });
    };
    // Vertical scroll distance = how far the track overflows the screen
    const layout = () => {
      distance = Math.max(0, track.scrollWidth - innerWidth);
      section.style.height = `${pin.offsetHeight + distance}px`;
      update();
    };

    layout();
    addEventListener('resize', layout);
    addEventListener('load', layout);
    const stop = onScroll(update);
    return () => {
      removeEventListener('resize', layout);
      removeEventListener('load', layout);
      stop();
    };
  }, []);

  return (
    <section className="menu" id="menu" ref={sectionRef}>
      <div className="menu__pin" ref={pinRef}>
        <p className="menu__giant" aria-hidden="true" ref={giantRef}>
          Lekker chicken · Lekker chicken
        </p>
        <header className="menu__head">
          <div className="label">Our food</div>
          <div className="dash" />
          <Lines className="heading" lines={['Hangry is no time for a complicated menu.']} />
        </header>
        <p className="body menu__intro" data-reveal="up" style={{ '--d': '300ms' }}>
          So we kept ours simple: chicken, chips &amp; five sauces, made fresh every day in every shop. You&apos;ll know
          your order before you reach the till.
        </p>
        <div className="menu__track" ref={trackRef}>
          {HOME_CATEGORIES.map(({ category, name, photo, tagline }, i) => (
            <a className={i % 2 ? 'mcard mcard--low' : 'mcard'} href={`/menu#${category}`} key={category}>
              <div className="mcard__media">
                <img src={`/assets/images/menu/${photo}.jpg`} alt="" />
              </div>
              <span className="mcard__name">{name}</span>
              <span className="mcard__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mcard__meta">{tagline}</p>
            </a>
          ))}
          <a className="mend" href="/menu">
            <span>
              See the
              <br />
              whole menu
            </span>
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
