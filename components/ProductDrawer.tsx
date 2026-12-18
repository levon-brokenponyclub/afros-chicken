'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MRD_URL, UBER_EATS_URL } from '@/data/site';
import { FLAVOURS, MENU, productPhoto, productSlug } from '@/data/menu';
import { getLenis, loaderDone, lockPage, scrollOffset } from '@/lib/motion';
import { Flavours } from './Flavours';
import { Icon } from './Icon';
import { PartnerLogo } from './PartnerLogo';

const SWAP_MS = 300; // matches the .is-swap fade in app/menu/menu.css

const ITEMS = MENU.flatMap((category) =>
  category.products.map((product) => ({ category, product, slug: productSlug(category, product) })),
);
const indexFromHash = () => ITEMS.findIndex(({ slug }) => slug === location.hash.slice(1));

/** Product details panel. Every product has its own link (/menu#category--product), so the URL decides what is open. */
export function ProductDrawer() {
  const [index, setIndex] = useState(0); // kept after closing so the content stays while the panel slides out
  const [open, setOpen] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [crispy, setCrispy] = useState(false);
  const [flavour, setFlavour] = useState(FLAVOURS[0].name);
  const drawerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = useRef(false);
  const pushed = useRef(false); // one history entry per opening; Prev/Next replace it

  const showFromHash = useCallback(() => {
    const next = indexFromHash();
    const fill = () => {
      setIndex(next);
      setCrispy(false); // every product opens on Grilled
      setSwapping(false);
      bodyRef.current?.scrollTo(0, 0);
    };
    if (next === -1) {
      pushed.current = false;
      isOpen.current = false;
      setOpen(false);
    } else if (isOpen.current) {
      // Prev/Next: cross-fade the content instead of re-opening
      setSwapping(true);
      setTimeout(fill, SWAP_MS);
    } else {
      fill();
      isOpen.current = true;
      setOpen(true);
    }
  }, []);

  const go = useCallback(
    (hash: string) => {
      if (pushed.current) history.replaceState(null, '', hash);
      else history.pushState(null, '', hash);
      pushed.current = true;
      showFromHash();
    },
    [showFromHash],
  );

  const close = useCallback(() => {
    if (pushed.current) {
      history.back(); // popstate closes the drawer
    } else {
      history.replaceState(null, '', location.pathname + location.search);
      showFromHash();
    }
  }, [showFromHash]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const card = (e.target as Element).closest('[data-product]');
      if (!card) return;
      e.preventDefault();
      go(card.getAttribute('href')!);
    };
    document.addEventListener('click', onClick);
    addEventListener('popstate', showFromHash);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('popstate', showFromHash);
    };
  }, [go, showFromHash]);

  // Deep links: /menu#flamed--half-chicken-meal opens the drawer, /menu#flamed lands on the category
  useEffect(() => {
    let active = true;
    loaderDone.then(() => {
      if (!active || !location.hash) return;
      const section = document.getElementById(location.hash.slice(1));
      if (!section) return showFromHash();
      const top = section.getBoundingClientRect().top + scrollY + scrollOffset();
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else scrollTo(0, top);
    });
    return () => {
      active = false;
    };
  }, [showFromHash]);

  // While open: the page is still, focus stays inside, Escape closes
  useEffect(() => {
    if (!open) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    const drawer = drawerRef.current!;
    const timer = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const targets = [...drawer.querySelectorAll<HTMLElement>('button, a[href]')].filter((el) => el.offsetParent);
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    lockPage(true);
    addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      removeEventListener('keydown', onKey);
      lockPage(false);
      lastFocus?.focus({ preventScroll: true });
    };
  }, [open, close]);

  const { category, product } = ITEMS[index];
  const step = (offset: 1 | -1) => {
    const item = ITEMS[(index + offset + ITEMS.length) % ITEMS.length];
    const label = `${offset === 1 ? 'Next' : 'Previous'}: ${item.product.name}`;
    return (
      <a className="drawer__step" href={`#${item.slug}`} title={label} aria-label={label} data-product="">
        <Icon name={offset === 1 ? 'chevronRight' : 'chevronLeft'} />
      </a>
    );
  };

  return (
    <div className={open ? 'drawer is-open' : 'drawer'} aria-hidden={!open} ref={drawerRef}>
      <div className="drawer__scrim" onClick={close} />
      <aside
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerName"
        data-lenis-prevent=""
      >
        <div className="drawer__bar">
          <nav className="drawer__crumb label" aria-label="Breadcrumb">
            <span>Menu</span>
            <span aria-hidden="true">→</span>
            <span>{product.name}</span>
          </nav>
          <div className="drawer__tools">
            {step(-1)}
            {step(1)}
            <button type="button" className="drawer__close" aria-label="Close" onClick={close} ref={closeRef}>
              <Icon name="close" />
            </button>
          </div>
        </div>
        <div className="drawer__body" ref={bodyRef}>
          <div className={swapping ? 'drawer__content is-swap' : 'drawer__content'}>
            <div className="drawer__media">
              <img
                src={productPhoto(crispy && product.crispyPhoto ? `crispy-${product.photo}` : product.photo)}
                alt={product.name}
              />
              {product.tag && <span className="sticker">{product.tag}</span>}
            </div>
            <div className="drawer__cat label">{category.name}</div>
            <h2 className="drawer__name" id="drawerName">
              {product.name}
            </h2>
            <div className="dash" />
            {product.description && <p className="drawer__desc">{product.description}</p>}
            {category.grilledOrCrispy && !product.oneWay && (
              <div className="drawer__opt">
                <span className="label">Grilled or crispy panko</span>
                <div className="seg" role="group" aria-label="Grilled or crispy">
                  <button type="button" aria-pressed={!crispy} onClick={() => setCrispy(false)}>
                    Grilled
                  </button>
                  <button type="button" aria-pressed={crispy} onClick={() => setCrispy(true)}>
                    Crispy panko
                  </button>
                </div>
              </div>
            )}
            {category.sauced && (
              <div className="drawer__opt">
                <span className="label">Your Afro&apos;s flavour</span>
                <Flavours selected={flavour} onSelect={setFlavour} />
              </div>
            )}
            <div className="drawer__buy">
              <span className="drawer__price">{product.price}</span>
            </div>
          </div>
        </div>
        <nav className="drawer__nav" aria-label="Order this product">
          <a href={MRD_URL} target="_blank" rel="noopener" aria-label="Order now on Mr D">
            <PartnerLogo partner="mrd" />
            <span>
              <span className="label">Order now on</span>
              <strong>Mr D</strong>
            </span>
          </a>
          <a href={UBER_EATS_URL} target="_blank" rel="noopener" aria-label="Order now on Uber Eats">
            <PartnerLogo partner="ubereats" />
            <span>
              <span className="label">Order now on</span>
              <strong>Uber Eats</strong>
            </span>
          </a>
        </nav>
      </aside>
    </div>
  );
}
