'use client';

import { useEffect, useRef, useState } from 'react';
import { MENU, productPhoto } from '@/data/menu';
import { belowStickyBar, onScroll, scrollOffset, setScrollOffset } from '@/lib/motion';
import { Icon } from './Icon';

/** Sticky category strip on the menu page: pages sideways with arrows and highlights the category being read. */
export function CategoryStrip() {
  const barRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('');
  const [atStart, setAtStart] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => setScrollOffset(belowStickyBar(barRef.current!)), []);

  // Arrows: disabled at the ends, hidden (.fits) when every category is visible
  useEffect(() => {
    const track = trackRef.current!;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setAtStart(track.scrollLeft <= 2);
      setAtEnd(track.scrollLeft >= max - 2);
      barRef.current!.classList.toggle('fits', max <= 2);
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  // Scroll-spy: the last category whose top has passed the reading line
  useEffect(() => {
    const sections = MENU.map(({ id }) => document.getElementById(id)!);
    return onScroll(() => {
      const line = -scrollOffset() + innerHeight * 0.2;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
      setActive((passed.at(-1) ?? sections[0]).id);
    });
  }, []);

  // Keep the highlighted category centred in the strip
  useEffect(() => {
    const track = trackRef.current!;
    const link = track.querySelector<HTMLElement>('.is-active');
    if (link) track.scrollTo({ left: link.offsetLeft - track.clientWidth / 2 + link.offsetWidth / 2 });
  }, [active]);

  const page = (direction: 1 | -1) => {
    const track = trackRef.current!;
    track.scrollBy({ left: direction * track.clientWidth * 0.6 });
  };

  return (
    <nav className="cats" aria-label="Menu categories" data-sticky-bar="" ref={barRef}>
      <button
        type="button"
        className="cats__arrow cats__arrow--prev"
        aria-label="Previous categories"
        disabled={atStart}
        onClick={() => page(-1)}
      >
        <Icon name="arrow" />
      </button>
      <div className="cats__track" ref={trackRef}>
        {MENU.map(({ id, name, thumb }) => (
          <a className={id === active ? 'cat is-active' : 'cat'} href={`#${id}`} key={id}>
            <img src={productPhoto(thumb)} alt="" />
            <span>{name}</span>
          </a>
        ))}
      </div>
      <button
        type="button"
        className="cats__arrow cats__arrow--next"
        aria-label="Next categories"
        disabled={atEnd}
        onClick={() => page(1)}
      >
        <Icon name="arrow" />
      </button>
    </nav>
  );
}
