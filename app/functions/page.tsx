import type { Metadata } from 'next';
import { Field } from '@/components/Field';
import { FutureDateField } from '@/components/FutureDateField';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { SiteForm } from '@/components/SiteForm';

export const metadata: Metadata = { title: 'Functions' };

export default function FunctionsPage() {
  return (
    <main>
      <Intro
        lines={['We do', 'functions']}
        copy="We dig a good jol. If you're planning your gogo's birthday, a wedding or your end of year party then we'll bring the gees!"
      >
        <a className="btn btn--secondary" href="#enquire">
          <Icon name="arrow" />
          Book a function
        </a>
      </Intro>

      <section className="block">
        <div className="split">
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/feature/functions-gazebo.jpg" alt="The Afro's gazebo set up at an outdoor event" />
            <span className="media__tag label">Gazebo set-up</span>
          </div>
          <div>
            <div className="label">Big or small, home or office</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['We bring', 'the gees.']} />
            <div className="prose" data-reveal="up" style={{ marginTop: 32 }}>
              <p>
                You have enough to organise. Leave the food to us. Our gazebo set up is perfect for big &amp; small
                events or functions at your home or office.
              </p>
              <p>
                Catch us at the <strong>Shark Tank</strong> and <strong>Kingsmead Cricket Grounds</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block block--panel">
        <header className="block__head">
          <div className="label" data-reveal="up">
            We bring the gees
          </div>
          <Lines className="title" lines={['Any excuse', 'for a jol']} />
          <div className="dash" />
        </header>
        <div className="tiles tiles--5">
          <article className="tile" data-reveal="up" style={{ '--d': '0ms' }}>
            <span className="tile__num">01</span>
            <h3 className="tile__title">Birthdays</h3>
            <p className="prose">From your gogo&apos;s 80th to the kids&apos; party.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '100ms' }}>
            <span className="tile__num">02</span>
            <h3 className="tile__title">Weddings</h3>
            <p className="prose">Feed the whole family, aunties included.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '200ms' }}>
            <span className="tile__num">03</span>
            <h3 className="tile__title">Year-end parties</h3>
            <p className="prose">At the office or at home — we set up on site.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '300ms' }}>
            <span className="tile__num">04</span>
            <h3 className="tile__title">Sports events</h3>
            <p className="prose">As seen at the Shark Tank &amp; Kingsmead.</p>
          </article>
          <article className="tile" data-reveal="up" style={{ '--d': '400ms' }}>
            <span className="tile__num">05</span>
            <h3 className="tile__title">School events</h3>
            <p className="prose">Sports days, fundraisers &amp; matric farewells, sorted.</p>
          </article>
        </div>
      </section>

      <section className="block" id="enquire">
        <div className="split split--top">
          <div>
            <div className="label">Want us at your next function?</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Chat to us.']} />
            <a className="mail" href="mailto:functions@afroschicken.co.za" style={{ marginTop: 40 }}>
              <span className="label">Functions</span>
              <strong>functions@afroschicken.co.za</strong>
            </a>
          </div>
          <SiteForm
            form="functions"
            submit={
              <>
                <Icon name="arrow" />
                Send enquiry
              </>
            }
            done="Lekker — we've got it. We'll be in touch soon."
          >
            <Field label="Your name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" />
            <FutureDateField label="Event date" name="date" />
            <Field
              label="Type of function"
              name="type"
              options={['Birthday', 'Wedding', 'Year-end party', 'Corporate', 'Other']}
            />
            <Field label="Number of guests" name="guests" />
            <Field label="Tell us about it" name="message" multiline full />
          </SiteForm>
        </div>
      </section>
    </main>
  );
}
