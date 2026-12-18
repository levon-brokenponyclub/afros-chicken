'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

const WORDS = ['KwaZulu-Natal', 'Durban', 'Umhlanga', 'Hillcrest', 'Pretoria'];

/** Footer "Find a shop in …": one area at a time slides up through a mask. */
export function Rotator() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const words = [...ref.current!.children] as HTMLElement[];
    let index = 0;
    const timer = setInterval(() => {
      const previous = words[index];
      previous.classList.replace('is-on', 'is-off');
      setTimeout(() => {
        // Reset below the mask without animating back through view
        previous.style.transition = 'none';
        previous.classList.remove('is-off');
        void previous.offsetWidth;
        previous.style.transition = '';
      }, 650);
      index = (index + 1) % words.length;
      words[index].classList.add('is-on');
    }, 1800);
    return () => {
      clearInterval(timer);
      words.forEach((word, i) => {
        word.classList.toggle('is-on', i === 0);
        word.classList.remove('is-off');
      });
    };
  }, []);

  return (
    <span className="rotator" ref={ref}>
      {WORDS.map((word, i) => (
        <span key={word} className={i === 0 ? 'is-on' : undefined}>
          {word}
        </span>
      ))}
    </span>
  );
}
