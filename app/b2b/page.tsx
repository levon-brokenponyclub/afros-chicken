import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { Picture } from '@/components/Picture';

export const metadata: Metadata = { title: 'B2B' };

export default function B2bPage() {
  return (
    <main className="compact">
      <Intro lines={["Afro's", 'for business']} copy="Your canteen's toughest competitor is a delivery app. Give people a reason to stay in for lunch.">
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
            <Lines className="title title--md" lines={['When lunch is good, nobody leaves the building.']} />
            <div className="prose" data-reveal="up" style={{ marginTop: 16 }}>
              <p>
                People get bored of the same trays. An Afro&apos;s counter brings something fresh &amp; familiar into your
                existing canteen, to help you lift engagement, spend &amp; client retention.
              </p>
              <p>
                You won&apos;t be the first. Eat Fresh, a division of Tsebo, already operates Afro&apos;s counters in
                several of its corporate canteens.
              </p>
            </div>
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
          <ol className="rows rows--text" data-reveal="up">
            <li>
              <span>01</span>Empty tables? A brand people know gives them a reason to sit down
            </li>
            <li>
              <span>02</span>Menu boredom? Fresh, fast food breaks up the usual rotation
            </li>
            <li>
              <span>03</span>Delivery bikes at the gate? Keep lunch on site
            </li>
            <li>
              <span>04</span>Only selling snacks? Put a proper meal on the counter
            </li>
          </ol>
        </div>
      </section>

      <section className="block">
        <header className="block__head">
          <div className="label" data-reveal="up">
            How it works
          </div>
          <Lines className="title" lines={['New lunch.', 'Same operation.']} />
          <div className="dash" />
        </header>
        <div className="tiles">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <Picture slot="B1" />
            <span className="tile__num">01</span>
            <h3 className="tile__title">Afro&apos;s counter</h3>
            <p className="prose">A branded station within your existing canteen.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '120ms' }}>
            <Picture slot="B2" />
            <span className="tile__num">02</span>
            <h3 className="tile__title">Pop-up pilot</h3>
            <p className="prose">Short-term activation to test demand.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '240ms' }}>
            <Picture slot="B3" />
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
        <div className="split">
          <Picture slot="B4" reveal />
          <div>
            <div className="label">Who it&apos;s for</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Corporate sites,', 'campuses &', 'industrial sites.']} />
          <ol className="rows rows--text" data-reveal="up">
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
        </div>
      </section>

      <section className="block block--yellow" id="pilot">
        <div className="split">
          <div>
            <div className="label">Let&apos;s start with a pilot</div>
            <div className="dash" />
            <Lines className="title title--md" lines={["Don't take our word for it.", 'Try it for lunch.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 16, color: '#000' }}>
              Start with a short-term pilot, see how many people come back for more, then decide. Something new for your
              clients, without changing your core operation.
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
