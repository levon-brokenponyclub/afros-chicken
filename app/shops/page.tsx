import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { OrderBand } from '@/components/OrderBand';
import { ShopFinder } from '@/components/ShopFinder';
import { COMING_SOON, SHOPS } from '@/data/shops';
import './shops.css';

export const metadata: Metadata = { title: 'Shops' };

export default function ShopsPage() {
  return (
    <main>
      <Intro
        lines={['Find an', "Afro's"]}
        copy={`${SHOPS.length} shops across KwaZulu-Natal & Pretoria. We're growing so pop in, or get it delivered.`}
      />

      <ShopFinder />

      <section className="block block--panel">
        <header className="block__head">
          <div className="label" data-reveal="up">
            Coming to a hood near you
          </div>
          <Lines className="title" lines={['New shops']} />
          <div className="dash" />
        </header>
        <ul className="soon" data-reveal="up">
          {COMING_SOON.map(({ name, region }) => (
            <li key={name}>
              <span className="label">Coming soon</span>
              <strong>{name}</strong>
              <span>{region}</span>
            </li>
          ))}
        </ul>
      </section>

      <OrderBand />
    </main>
  );
}
