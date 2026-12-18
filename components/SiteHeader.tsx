'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV_LEFT, NAV_RIGHT } from '@/data/site';
import { lockPage, onScroll } from '@/lib/motion';
import { Deliver } from './Deliver';
import { Icon } from './Icon';

/** Header, full-screen burger menu (up to 1280px) and the phone bottom bar with its order sheet. */
export function SiteHeader() {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const orderTab = useRef<HTMLButtonElement>(null);

  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);
  const link = ({ href, label }: { href: string; label: string }) => (
    <a key={href} href={href} className={current(href) && 'is-current'} aria-current={current(href)}>
      {label}
    </a>
  );

  // Compact after 40px
  useEffect(() => onScroll(() => header.current?.classList.toggle('is-stuck', scrollY > 40)), []);

  // While the burger menu is open the page behind is inert and still
  useEffect(() => {
    if (!navOpen) return;
    const page = document.querySelectorAll<HTMLElement>('main, .footer, .mbar');
    page.forEach((el) => (el.inert = true));
    lockPage(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setNavOpen(false);
      burger.current?.focus();
    };
    const wide = matchMedia('(min-width: 1281px)');
    const onWide = () => wide.matches && setNavOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      page.forEach((el) => (el.inert = false));
      lockPage(false);
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [navOpen]);

  // Order sheet closes on a tap outside or Escape
  useEffect(() => {
    if (!orderOpen) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!bar.current?.contains(target) && !sheet.current?.contains(target)) setOrderOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOrderOpen(false);
      orderTab.current?.focus();
    };
    document.addEventListener('click', onClick);
    addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('keydown', onKey);
    };
  }, [orderOpen]);

  const closeOnLink = (close: () => void) => (e: React.MouseEvent) => {
    if ((e.target as Element).closest('a')) close();
  };

  return (
    <>
      <header className="header" ref={header}>
        <nav className="nav nav--left">{NAV_LEFT.map(link)}</nav>
        <a className="header__badge" href="/">
          <img src="/assets/logos/afros-enclosed-round.svg" alt="Afro's Chicken Shop" />
        </a>
        <nav className="nav nav--right">
          <span className="nav__links">{NAV_RIGHT.map(link)}</span>
          <a className="btn btn--secondary header__contact" href="/contact" aria-current={current('/contact')}>
            Contact
          </a>
          <button
            ref={burger}
            className="header__burger"
            type="button"
            aria-expanded={navOpen}
            aria-controls="mnav"
            aria-label={navOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setNavOpen(!navOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div
        className={navOpen ? 'mnav is-open' : 'mnav'}
        id="mnav"
        inert={!navOpen}
        onClick={closeOnLink(() => setNavOpen(false))}
      >
        <nav className="mnav__links" aria-label="Main">
          {[...NAV_LEFT, ...NAV_RIGHT, { href: '/contact', label: 'Contact' }].map(link)}
        </nav>
        <div className="mnav__order">
          <p className="label">Order online</p>
          <Deliver className="deliver--lg" />
        </div>
      </div>

      <nav className="mbar" aria-label="Quick links" ref={bar}>
        <a className="mbar__tab" href="/menu" aria-current={current('/menu')}>
          <Icon name="menu" />
          Menu
        </a>
        <a className="mbar__tab" href="/shops" aria-current={current('/shops')}>
          <Icon name="pin" />
          Shops
        </a>
        <button
          ref={orderTab}
          className="mbar__tab mbar__tab--order"
          type="button"
          aria-expanded={orderOpen}
          aria-controls="morder"
          onClick={() => setOrderOpen(!orderOpen)}
        >
          <Icon name="bag" />
          Order
        </button>
      </nav>
      <div
        ref={sheet}
        className={orderOpen ? 'morder is-open' : 'morder'}
        id="morder"
        inert={!orderOpen}
        onClick={closeOnLink(() => setOrderOpen(false))}
      >
        <p className="label">Order online</p>
        <Deliver className="deliver--lg" />
      </div>
    </>
  );
}
