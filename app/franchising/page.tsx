import type { Metadata } from 'next';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { Picture } from '@/components/Picture';
import { SiteForm } from '@/components/SiteForm';
import type { PictureSlot } from '@/data/pictures';
import './franchising.css';

export const metadata: Metadata = { title: 'Franchising' };

const PRINCIPLES = [
  ['Affordability', 'Price our meals to encourage more frequent visits.'],
  ['Quality', 'Protect the ingredients, preparation and freshness that differentiate us.'],
  ['Flavour', 'Create food that customers genuinely crave.'],
  ['Consistency', 'Deliver the same great experience, every shop, every time.'],
  ['Simplicity', 'Keep our menu and operations focused to drive efficiency and value.'],
  ['Accessibility', "Bring Afro's closer to more South Africans through new locations and formats."],
  [
    'Profitability',
    'Build a sustainable business that rewards our franchisees and shareholders while delivering genuine customer value.',
  ],
];

// Example shops above the format cards. Add a size (e.g. '120 m²') once Afro's confirms it; it then shows after the format.
const SHOP_EXAMPLES: { slot: PictureSlot; name: string; format: string; size?: string }[] = [
  { slot: 'R6', name: 'Westville', format: 'Large sit-down shop' },
  { slot: 'R7', name: 'Umdloti', format: 'Compact sit-down shop' },
];

export default function FranchisingPage() {
  return (
    <main className="compact">
      <Intro
        lines={['Franchise', 'with us']}
        copy="Want your own business, but not a blank page? Bring the drive. We'll bring the brand, the menu & the support."
      >
        <a className="btn btn--secondary" href="#enquire">
          <Icon name="arrow" />
          Enquire now
        </a>
      </Intro>

      <section className="block">
        <p className="label" style={{ textAlign: 'center', marginBottom: 24 }} data-reveal="up">
          Franchise opportunity
        </p>
        <Lines
          className="statement"
          lines={[
            'Fresh food,',
            <>
              <em>done right.</em>
            </>,
          ]}
        />
      </section>

      <section className="block block--panel">
        <div className="split split--top">
          <div>
            <div className="label">Our mission</div>
            <div className="dash" />
            <Lines
              className="title title--md mission__title"
              lines={["Make Afro's affordable enough to eat more often, and good enough to want to."]}
            />
          </div>
          <div className="prose" data-reveal="up">
            <p>
              <strong>
                Our mission is to make great-tasting, freshly prepared chicken an everyday choice for more South
                Africans.
              </strong>
            </p>
            <p>
              We believe that enjoying quality food shouldn&apos;t have to be an occasional treat. By keeping our menu
              simple, our operations efficient and our prices accessible, we aim to deliver exceptional value without
              compromising on the quality, freshness and flavour that make Afro&apos;s special.
            </p>
            <p>
              We want every customer to leave feeling that their money was well spent, their hunger was satisfied and
              their next visit is already worth looking forward to.
            </p>
            <p>
              Our ambition is to become part of our customers&apos; everyday lives — a brand they can afford, trust,
              enjoy and return to time and time again.
            </p>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="split split--top">
          <div>
            <Lines className="title title--md" lines={['What this means', 'for our business']} />
            <Picture slot="R1" className="media--45 principles__pic" reveal />
          </div>
          <ol className="rows" data-reveal="up">
            {PRINCIPLES.map(([name, text], i) => (
              <li key={name}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  {name}
                  <p className="prose rows__text">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block block--black objective">
        <p className="label" data-reveal="up">
          Our strategic objective
        </p>
        <Lines className="statement" lines={['More people.', 'More often.']} />
        <p className="prose" data-reveal="up">
          Grow our business by making Afro&apos;s accessible to a broader customer base and giving existing customers more
          reasons to return.
        </p>
      </section>

      <section className="block block--panel">
        <div className="split">
          <div>
            <div className="label">The model</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['You bring the hustle.', "The recipe's sorted."]} />
            <div className="prose" data-reveal="up" style={{ marginTop: 16 }}>
              <p>
                There&apos;s no menu to invent &amp; no kitchen to figure out from scratch. Every Afro&apos;s follows a
                proven operating model: freshly prepared chicken, a simple menu &amp; food cooked to order.
              </p>
              <p>
                The systems keep it running smoothly. The music, design &amp; local art keep it feeling like a
                neighbourhood shop, not a copy of one.
              </p>
              <p>
                And there&apos;s more than one rush to look forward to: the quick stop, the sit-down meal &amp; the family
                takeaway.
              </p>
            </div>
          </div>
          <div className="media media--45" data-reveal="up">
            <img
              src="/assets/images/feature/franchising-store.jpg"
              alt="An Afro's container shop on the Durban beachfront"
            />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="split">
          <div>
            <div className="label">For franchise partners</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Food trends come & go.', 'Chicken & chips stays.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 16 }}>
              Put your energy into a brand that&apos;s built to last.
            </p>
            <Picture slot="R2" className="media--21 partners__pic" reveal />
          </div>
          <ol className="rows rows--text" data-reveal="up">
            <li>
              <span>01</span>No guesswork: a clear, repeatable business model
            </li>
            <li>
              <span>02</span>No starting from zero: a brand people know &amp; like
            </li>
            <li>
              <span>03</span>No one-size-fits-all: flexible shop formats
            </li>
            <li>
              <span>04</span>No narrow market: food that all kinds of people enjoy
            </li>
          </ol>
        </div>
      </section>

      <section className="block block--panel">
        <header className="block__head">
          <div className="label" data-reveal="up">
            Shop options
          </div>
          <Lines className="title" lines={['Pick your', 'format']} />
          <div className="dash" />
        </header>
        <div className="examples">
          {SHOP_EXAMPLES.map(({ slot, name, format, size }) => (
            <figure key={slot} data-reveal="up">
              <Picture slot={slot} className="media--32" />
              <figcaption>
                <strong>{name}</strong>
                <span>{size ? `${format}, ${size}` : format}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="tiles">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <Picture slot="R3" />
            <span className="tile__num">01</span>
            <h3 className="tile__title">Stand-alone shop</h3>
            <p className="prose">Full menu options. Size of 80m² plus outside seating or deck.</p>
            <p className="prose">
              Cost R1.1–R1.3m incl VAT. Ideal for strip malls on commuter routes with a blend of business &amp; residential
              traffic.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '120ms' }}>
            <span className="tile__num">02</span>
            <h3 className="tile__title">Containers and Food Trucks</h3>
            <p className="prose">
              Limited menu tailored to the customer. Also needs supplementary storage and prep space.
            </p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '240ms' }}>
            <Picture slot="R5" />
            <span className="tile__num">03</span>
            <h3 className="tile__title">Shop in shop</h3>
            <p className="prose">Garage or canteen type sites offering a tailored menu.</p>
          </article>
        </div>
      </section>

      <section className="block block--yellow">
        <div className="invest">
          <div>
            <div className="label">Investment</div>
            <div className="dash" />
            <p className="invest__fig" data-reveal="up">
              <small>Up to</small>R1.3m
            </p>
          </div>
          <div className="invest__body" data-reveal="up">
            <div className="prose invest__copy">
              <p className="invest__lead">
                This is for a full-service shop and includes all CapEx fees, working capital, and VAT.
              </p>
              <p>
                Never run a restaurant? We provide full training &amp; ongoing support. Fast-food experience helps, but
                it&apos;s not a deal breaker.
              </p>
            </div>
            <a
              className="btn btn--secondary"
              href="/assets/docs/afros_landlord_brochure_202610_v22.pdf"
              download="Afros-Chicken-Landlord-Brochure.pdf"
              type="application/pdf"
            >
              <Icon name="arrow" />
              Landlord brochure
            </a>
          </div>
        </div>
      </section>

      <section className="block" id="enquire">
        <div className="split split--top">
          <div>
            <div className="label">More info on our franchise model</div>
            <div className="dash" />
            <Lines className="title title--md" lines={["Let's talk."]} />
            <div className="mails" style={{ marginTop: 40, gridTemplateColumns: '1fr' }}>
              <a className="mail" href="mailto:franchising@afroschicken.co.za">
                <span className="label">Franchising</span>
                <strong>franchising@afroschicken.co.za</strong>
              </a>
            </div>
          </div>
          <SiteForm
            form="franchising"
            submit={
              <>
                <Icon name="arrow" />
                Send enquiry
              </>
            }
            done="Lekker — we've got it. We'll be in touch soon."
          >
            <Field label="Your name" name="name" required />
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Email" name="email" type="email" required full />
            <Field
              label="Shop format"
              name="format"
              options={['Stand-alone shop', 'Container', 'Shop in shop', 'Not sure yet']}
            />
            <Field label="Preferred area" name="area" />
            <Field label="Anything else?" name="message" multiline full />
          </SiteForm>
        </div>
      </section>
    </main>
  );
}
