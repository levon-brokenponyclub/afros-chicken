import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { OrderBand } from '@/components/OrderBand';
import { Picture } from '@/components/Picture';

export const metadata: Metadata = { title: 'About us' };

export default function AboutPage() {
  return (
    <main className="compact">
      <Intro
        lines={['About', 'us']}
        copy="Good food shouldn't have to wait for the weekend. We've been making it an any-day thing since 2012, when we were one food truck in Durban."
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
            <Lines className="title title--md" lines={["You shouldn't need a dictionary to read your lunch."]} />
            <div className="prose" data-reveal="up" style={{ marginTop: 16 }}>
              <p>
                Chicken. Potatoes. Cabbage. Things you&apos;d recognise in your own kitchen. We use fresh, locally
                sourced ingredients, keep the menu focused &amp; skip the unnecessary additives, so what you taste is the
                food. <strong>No shortcuts. Just proper food.</strong>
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
          <Lines className="title" lines={['Nothing on your plate is filler.']} />
          <div className="dash" />
        </header>
        <div className="tiles">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <Picture slot="A1" />
            <span className="tile__num">01</span>
            <h3 className="tile__title">Nobody fights over the last frozen chip.</h3>
            <p className="prose">
              Ours are hand-cut from real potatoes, skin on, with nothing but salt. Guard yours.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '120ms' }}>
            <Picture slot="A2" />
            <span className="tile__num">02</span>
            <h3 className="tile__title">The coleslaw you actually finish.</h3>
            <p className="prose">
              Made in small batches, every day, so it still has its crunch when you get to it.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '240ms' }}>
            <Picture slot="A3" />
            <span className="tile__num">03</span>
            <h3 className="tile__title">Sauce should be a treat, not a rescue.</h3>
            <p className="prose">
              Fresh, locally sourced chicken, basted, flame-grilled &amp; cooked to order. Add a sauce because you want to, not
              because you have to.
            </p>
          </article>
        </div>
      </section>

      <section className="block block--yellow">
        <div className="split">
          <div>
            <div className="label">For anyone watching the clock</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Lunch is short.', "It shouldn't taste rushed."]} />
            <p className="prose" data-reveal="up" style={{ marginTop: 16, color: '#000' }}>
              Restaurant-quality food without the wait, because a busy day is no reason to settle for a sad sandwich.
            </p>
          </div>
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/feature/about-staff.jpg" alt="A smiling Afro's team member serving a customer" />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="split">
          <Picture slot="A4" reveal />
          <div>
            <div className="label">Our story</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['The drive for good chicken keeps getting shorter.']} />
            <ol className="rows rows--text" data-reveal="up">
              <li>
                <span>2012</span>One food truck in Durban. You had to come &amp; find us.
              </li>
              <li>
                <span>Today</span>10 shops across KwaZulu-Natal &amp; Pretoria, from Overport to Umdloti &amp; up north in
                Montana.
              </li>
              <li>
                <span>Next</span>Salt Rock &amp; Durban CBD, you&apos;re next.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <OrderBand />
    </main>
  );
}
