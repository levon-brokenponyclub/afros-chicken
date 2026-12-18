import type { Metadata } from 'next';
import { CategoryStrip } from '@/components/CategoryStrip';
import { Deliver } from '@/components/Deliver';
import { Flavours } from '@/components/Flavours';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { OrderBand } from '@/components/OrderBand';
import { ProductDrawer } from '@/components/ProductDrawer';
import { EXTRAS, MENU, productPhoto, productSlug } from '@/data/menu';
import './menu.css';

export const metadata: Metadata = { title: 'Menu' };

export default function MenuPage() {
  return (
    <main>
      <Intro
        lines={['Our', 'menu']}
        copy="Simple menu, big flavour. Flame-grilled chicken, hand-cut chips and coleslaw made fresh in-store every day."
      >
        <Deliver />
      </Intro>

      <CategoryStrip />

      {MENU.map((category, n) => (
        <section className="cat-sec" id={category.id} key={category.id}>
          <header className="cat-sec__head">
            {n === 0 && (
              <div className="label" data-reveal="up">
                Discover the Afro&apos;s menu
              </div>
            )}
            <Lines className="cat-sec__title" lines={[category.name]} />
            <div className="dash" />
            {category.grilledOrCrispy && (
              <span className="choice-chip">
                <b>Grilled</b> or <b>crispy panko</b> — your call
              </span>
            )}
            {category.note && (
              <p className="cat-sec__note" data-reveal="up">
                {category.note}
              </p>
            )}
          </header>
          <div className="grid">
            {category.products.map((product, i) => {
              const slug = productSlug(category, product);
              return (
                <a
                  className="prod"
                  href={`#${slug}`}
                  key={slug}
                  data-product=""
                  data-reveal="up"
                  style={{ '--d': `${(i % 4) * 90}ms` }}
                >
                  <span className="prod__media">
                    <img src={productPhoto(product.photo)} alt={product.name} loading="lazy" />
                    {product.tag && <span className="sticker">{product.tag}</span>}
                  </span>
                  <span className="prod__name">
                    <span>{product.name}</span>
                  </span>
                  {product.description && <span className="prod__desc">{product.description}</span>}
                  <span className="prod__meta">{product.price}</span>
                  <span className="prod__cta">
                    See details
                    <Icon name="arrow" />
                  </span>
                </a>
              );
            })}
          </div>
          {category.id === 'strips' && (
            <div className="sauces" data-reveal="up">
              <div>
                <div className="label">Choose your Afro&apos;s flavour</div>
                <Flavours />
              </div>
              <div>
                <div className="label">Add some more</div>
                <ul className="extras">
                  {EXTRAS.map(({ name, price }) => (
                    <li key={name}>
                      {name}
                      <span>{price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      ))}

      <section className="menu-notes" aria-label="Menu notes">
        <p>
          <strong>Availability and prices vary by shop.</strong> Some items are only available at selected Afro&apos;s
          shops, and regional pricing applies.
        </p>
        <p>At our Halal shops, bacon is replaced with macon.</p>
      </section>

      <ProductDrawer />
      <OrderBand />
    </main>
  );
}
