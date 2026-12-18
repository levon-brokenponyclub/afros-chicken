import type { Metadata } from 'next';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { SiteForm } from '@/components/SiteForm';
import { SHOPS } from '@/data/shops';
import './contact.css';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <main>
      <Intro
        lines={['Talk', 'to us']}
        copy="Want to tell us if we're kiff or kak, maybe you just have a suggestion. We want to hear from you!"
      />

      <section className="block">
        <div className="split split--top">
          <div>
            <div className="label">Email us</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Howzit.', 'Heita.', 'Hello.']} />
            <div className="mails" style={{ marginTop: 40 }}>
              <a className="mail" href="mailto:info@afroschicken.co.za">
                <span className="label">General enquiries</span>
                <strong>info@afroschicken.co.za</strong>
              </a>
              <a className="mail" href="mailto:franchising@afroschicken.co.za">
                <span className="label">Franchising</span>
                <strong>franchising@afroschicken.co.za</strong>
              </a>
              <a className="mail" href="mailto:functions@afroschicken.co.za" style={{ gridColumn: '1 / -1' }}>
                <span className="label">Functions</span>
                <strong>functions@afroschicken.co.za</strong>
              </a>
            </div>
          </div>
          <SiteForm
            form="contact"
            submit={
              <>
                <Icon name="arrow" />
                Send message
              </>
            }
            done="Lekker — we've got it. We'll be in touch soon."
          >
            <Field label="Your name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Topic" name="topic" options={['Compliment', 'Complaint', 'Suggestion', 'Something else']} />
            <Field
              label="Which shop?"
              name="shop"
              options={['Not shop-specific', ...SHOPS.map((shop) => shop.name)]}
            />
            <Field label="Your message" name="message" multiline full />
          </SiteForm>
        </div>
      </section>

      <section className="block block--panel">
        <div className="split popin">
          <div>
            <div className="label">Rather pop in?</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Check out our shops', 'page & find your local']} />
          </div>
          <div>
            <a className="btn btn--secondary" href="/shops">
              <Icon name="arrow" />
              Find your nearest Afro&apos;s
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
