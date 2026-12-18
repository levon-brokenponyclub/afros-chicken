import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { OrderBand } from '@/components/OrderBand';

export const metadata: Metadata = { title: 'About us' };

export default function AboutPage() {
  return (
    <main>
      <Intro
        lines={['About', 'us']}
        copy="Afro's Chicken Shop was founded in 2012 as a food truck in Durban. We're a proudly local chicken shop that believes in serving fresh, uncomplicated food made well with the best ingredients."
      />

      <section className="block">
        <p className="label" style={{ textAlign: 'center', marginBottom: 24 }} data-reveal="up">
          Our mantra
        </p>
        <Lines
          className="statement"
          lines={[
            <>
              Fresh <em>simple</em> tasty
            </>,
          ]}
        />

      </section>
      <section className="block block--panel">
        <div className="split">
          <div className="media media--45" data-reveal="up">
            <img
              src="/assets/images/feature/about-burger.jpg"
              alt="A flame-grilled chicken burger held up in an Afro's shop"
            />
          </div>
          <div>
            <div className="label">How we cook</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['No shortcuts.', 'Just proper food.']} />
            <div className="prose" data-reveal="up" style={{ marginTop: 32 }}>
              <p>At Afro&apos;s, we keep things simple — because simple, done right, is our mantra.</p>
              <p>
                We use fresh, locally sourced ingredients &amp; a small, focused menu to make sure every meal is
                consistent, high-quality, &amp; full of flavour. No shortcuts. No unnecessary additives.{' '}
                <strong>Just proper food.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <header className="block__head">
          <div className="label" data-reveal="up">
            What goes on the plate
          </div>
          <Lines className="title" lines={['Made fresh,', 'every day.']} />
          <div className="dash" />
        </header>
        <div className="tiles">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <span className="tile__num">01</span>
            <h3 className="tile__title">Hand-cut chips</h3>
            <p className="prose">
              Hand-cut from real potatoes, skin on, cooked fresh, &amp; seasoned with nothing but salt.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '120ms' }}>
            <span className="tile__num">02</span>
            <h3 className="tile__title">Fresh coleslaw daily</h3>
            <p className="prose">
              We make our coleslaw in small batches, every day, so it&apos;s always crisp &amp; fresh.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '240ms' }}>
            <span className="tile__num">03</span>
            <h3 className="tile__title">Flame-grilled chicken</h3>
            <p className="prose">Fresh, locally sourced chicken, basted &amp; cooked to order in every shop.</p>
          </article>
        </div>
      </section>

      <section className="block block--yellow">
        <div className="split">
          <div>
            <div className="label">Everything we do is built around one idea</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Restaurant-quality', 'food — without', 'the wait.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 32, color: '#000' }}>
              Because when you&apos;re short on time, you shouldn&apos;t have to compromise on taste.
            </p>
          </div>
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/feature/about-staff.jpg" alt="A smiling Afro's team member serving a customer" />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="split split--top">
          <div>
            <div className="label">Our story</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['From a food truck', 'to your local', 'chicken shop.']} />
          </div>
          <ol className="rows" data-reveal="up">
            <li>
              <span>2012</span>Afro&apos;s starts as a food truck in Durban
            </li>
            <li>
              <span>Today</span>10 shops across KwaZulu-Natal &amp; Pretoria — from Overport to Umdloti, and up north in
              Pretoria.
            </li>
            <li>
              <span>Next</span>New shops opening soon at Salt Rock &amp; Durban CBD
            </li>
          </ol>
        </div>
      </section>

      <OrderBand />
    </main>
  );
}
