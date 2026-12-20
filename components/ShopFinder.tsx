'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { REGIONS, SHOPS, type Region } from '@/data/shops';
import { belowStickyBar, setScrollOffset } from '@/lib/motion';
import { Deliver } from './Deliver';
import { Icon } from './Icon';

const TABS = ['All', ...REGIONS] as const;

const directionsUrl = (address: string) =>
  `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `Afro's Chicken ${address}` })}`;

/** Region tabs and live search over the shop cards. Visible cards renumber from 01. */
export function ShopFinder() {
  const barRef = useRef<HTMLDivElement>(null);
  const [region, setRegion] = useState<'All' | Region>('All');
  const [search, setSearch] = useState('');
  const [touched, setTouched] = useState(false); // once filtered, cards skip the scroll-in entrance

  useEffect(() => setScrollOffset(belowStickyBar(barRef.current!)), []);

  const query = search.trim().toLowerCase();
  const matches = SHOPS.filter(
    (shop) =>
      (region === 'All' || shop.region === region) && `${shop.name} ${shop.address}`.toLowerCase().includes(query),
  );

  return (
    <>
      <div className="finder" data-sticky-bar="" ref={barRef}>
        <label className="finder__search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            placeholder="Search by area, e.g. Umhlanga"
            aria-label="Search shops"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setTouched(true);
            }}
          />
        </label>
        <div className="finder__tabs" role="tablist" aria-label="Region">
          {TABS.map((tab) => (
            <button
              key={tab}
              className="finder__region"
              type="button"
              role="tab"
              aria-selected={tab === region}
              onClick={() => {
                setRegion(tab);
                setTouched(true);
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="finder__count">
          {matches.length} shop{matches.length === 1 ? '' : 's'}
        </span>
      </div>

      <section className="block">
        <div className="shops">
          {SHOPS.map((shop, i) => {
            const position = matches.indexOf(shop);
            return (
              <article
                className={touched ? 'shop is-in' : 'shop'}
                hidden={position === -1}
                key={shop.name}
                data-reveal="up"
                style={{ '--d': `${(i % 3) * 90}ms` }}
              >
                <header>
                  <span className="shop__num">{String(position + 1).padStart(2, '0')}</span>
                  <span className="shop__badges">
                    {shop.open24 && <span className="shop__badge">Open 24/7</span>}
                    {shop.halal && <img className="shop__halal" src="/assets/icons/halal.svg" alt="Halal" title="Halal" width={36} height={36} />}
                  </span>
                </header>
                <h2 className="shop__name">{shop.name}</h2>
                <dl>
                  <div>
                    <dt className="label">Address</dt>
                    <dd>{shop.address}</dd>
                  </div>
                  <div>
                    <dt className="label">Trading hours</dt>
                    <dd>
                      {shop.hours.map((line, n) => (
                        <Fragment key={line}>
                          {n > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="label">Telephone</dt>
                    <dd>
                      <a href={`tel:${shop.phone.replaceAll(' ', '')}`}>{shop.phone}</a>
                    </dd>
                  </div>
                </dl>
                <footer>
                  <a className="btn btn--secondary" href={directionsUrl(shop.address)} target="_blank" rel="noopener">
                    <Icon name="arrow" />
                    Directions
                  </a>
                  <Deliver />
                </footer>
              </article>
            );
          })}
          <p className="shops__empty" hidden={matches.length > 0}>
            No shop matches that search in this region — try another area or region.
          </p>
        </div>
      </section>
    </>
  );
}
