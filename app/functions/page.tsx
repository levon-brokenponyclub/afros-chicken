import type { Metadata } from 'next';
import { Field } from '@/components/Field';
import { FutureDateField } from '@/components/FutureDateField';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { Picture } from '@/components/Picture';
import { SiteForm } from '@/components/SiteForm';
import { Slider } from '@/components/Slider';
import './functions.css';

export const metadata: Metadata = { title: 'Functions' };

const EVENTS = [
  ['Birthdays', "From your gogo's 80th to the kids' party. You'll be there when the candles go out."],
  ['Weddings', 'Feed the whole family, aunties included. They will talk about the food. In a good way.'],
  ['Year-end parties', 'Step away from the sandwich platter. We set up on site, at the office or at home.'],
  ['Sports events', 'Shouting is hungry work. As seen at the Shark Tank & Kingsmead.'],
  ['School events', 'Sports days, fundraisers & matric farewells, sorted. One less job for the committee.'],
];

export default function FunctionsPage() {
  return (
    <main className="compact">
      <Intro
        lines={['We do', 'functions']}
        copy="You should be at the party, not stuck in the kitchen. Gogo's birthday, a wedding or the year-end jol: we'll bring the food & the gees."
      >
        <a className="btn btn--secondary" href="#enquire">
          <Icon name="arrow" />
          Book a function
        </a>
      </Intro>

      <section className="block">
        <div className="split">
          <div>
            <div className="label">Big or small, home or office</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['You do the guest list.', "We'll do the food."]} />
            <div className="prose" data-reveal="up" style={{ marginTop: 16 }}>
              <p>
                You have enough to organise. We&apos;ll set up our gazebo at your home or office &amp; feed the crowd, big
                or small. Catch us at the Shark Tank and Kingsmead Cricket Grounds.
              </p>
            </div>
          </div>
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/feature/functions-gazebo.jpg" alt="The Afro's gazebo set up at an outdoor event" />
            <span className="media__tag label">Gazebo set-up</span>
          </div>
        </div>
      </section>

      <section className="block block--panel">
        <div className="split">
          <Picture slot="F1" className="media--34" reveal />
          <div>
            <div className="label">We bring the gees</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Any excuse', 'for a jol']} />
            <ol className="rows" data-reveal="up">
              {EVENTS.map(([name, text], i) => (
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
        </div>
      </section>

      <section className="block block--band">
        <Slider slots={['F2', 'F3', 'F4', 'F5']} label="Afro's at events" />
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
