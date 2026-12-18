import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';

export const metadata: Metadata = { title: 'B2B' };

export default function B2bPage() {
  return (
    <main>
      <Intro lines={["Afro's", 'for business']} copy="Upgrade your catering offering with a brand people will love.">
        <a className="btn btn--secondary" href="#pilot">
          <Icon name="arrow" />
          Start with a pilot
        </a>
      </Intro>

      <section className="block">
        <div className="split">
          <div>
            <div className="label">B2B</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['A brand people', 'will queue for.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 32 }}>
              Afro&apos;s partners with food service companies to bring a fresh, branded alternative into existing
              canteens — helping you <strong>increase engagement, boost spend and strengthen client retention.</strong>
            </p>
            <p className="prose" data-reveal="up" style={{ marginTop: 20 }}>
              Afro&apos;s is proud to currently partner with <strong>Eat Fresh</strong>, a division of{' '}
              <strong>Tsebo</strong>, who operate Afro&apos;s counters in several of their corporate canteens.
            </p>
          </div>
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/feature/b2b-people.jpg" alt="Friends sharing a meal in an Afro's shop" />
          </div>
        </div>
      </section>

      <section className="block block--black">
        <div className="split split--top">
          <div>
            <div className="label" style={{ color: 'var(--yellow)' }}>
              Why it works
            </div>
            <div className="dash" />
            <Lines className="title title--md" lines={['More people using', 'the canteen,', 'more often.']} />
          </div>
          <ol className="rows" data-reveal="up">
            <li>
              <span>01</span>Branded food drives higher participation
            </li>
            <li>
              <span>02</span>Fresh, fast menus outperform generic offerings
            </li>
            <li>
              <span>03</span>Reduces reliance on external delivery platforms
            </li>
            <li>
              <span>04</span>Increases spend per customer
            </li>
          </ol>
        </div>
      </section>

      <section className="block">
        <header className="block__head">
          <div className="label" data-reveal="up">
            How it works
          </div>
          <Lines className="title" lines={['Simple to', 'implement']} />
          <div className="dash" />
        </header>
        <div className="tiles">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <span className="tile__num">01</span>
            <h3 className="tile__title">Afro&apos;s counter</h3>
            <p className="prose">A branded station within your existing canteen.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '120ms' }}>
            <span className="tile__num">02</span>
            <h3 className="tile__title">Pop-up pilot</h3>
            <p className="prose">Short-term activation to test demand.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '240ms' }}>
            <span className="tile__num">03</span>
            <h3 className="tile__title">Menu integration</h3>
            <p className="prose">Selected Afro&apos;s items added to your menu.</p>
          </article>
        </div>
        <p className="label" style={{ textAlign: 'center', marginTop: 48 }} data-reveal="up">
          Built for high-volume environments
        </p>
      </section>

      <section className="block block--panel">
        <div className="split split--top">
          <div>
            <div className="label">Who it&apos;s for</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Corporate sites,', 'campuses &', 'industrial sites.']} />
          </div>
          <ol className="rows" data-reveal="up">
            <li>
              <span>01</span>Contract catering companies
            </li>
            <li>
              <span>02</span>Facilities management providers
            </li>
            <li>
              <span>03</span>Workplace food operators
            </li>
          </ol>
        </div>
      </section>

      <section className="block block--yellow" id="pilot">
        <div className="split">
          <div>
            <div className="label">Let&apos;s start with a pilot</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Measure real demand.', 'Scale with', 'confidence.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 32, color: '#000' }}>
              Launch Afro&apos;s as a short-term activation. Let&apos;s partner and bring something new to your clients
              — without changing your core operation.
            </p>
          </div>
          <div className="mails" style={{ gridTemplateColumns: '1fr' }} data-reveal="up">
            <a className="mail" href="mailto:info@afroschicken.co.za" style={{ background: 'var(--white)' }}>
              <span className="label">Contact</span>
              <strong>info@afroschicken.co.za</strong>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
