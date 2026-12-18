import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import '../legal.css';

export const metadata: Metadata = { title: 'Privacy policy' };

export default function PrivacyPage() {
  return (
    <main>
      <Intro
        lines={['Privacy', 'policy']}
        copy="How we collect, use and protect your personal information, in line with the Protection of Personal Information Act (POPIA)."
      />

      <section className="block">
        <article className="legal">
          <p className="legal__meta">Last updated: December 2026</p>
          <h2>1. Who we are</h2>
          <p>
            Afro&apos;s Chicken Shop (Pty) Ltd, trading as Afro&apos;s Chicken Shop, is the responsible party for
            personal information collected through this website. You can reach our Information Officer at{' '}
            <a href="mailto:info@afroschicken.co.za">info@afroschicken.co.za</a>.
          </p>
          <dl className="legal__details">
            <dt>Registered name</dt>
            <dd>Afro&apos;s Chicken Shop (Pty) Ltd</dd>
            <dt>Registration number</dt>
            <dd>2017/157056/07</dd>
            <dt>Trading as</dt>
            <dd>Afro&apos;s Chicken Shop</dd>
            <dt>Information Officer</dt>
            <dd>Mike Harris</dd>
            <dt>Physical address</dt>
            <dd>Unit 9, 9 Mahogany Way, Springfield Park</dd>
            <dt>Postal address</dt>
            <dd>Unit 9, 9 Mahogany Way, Springfield Park</dd>
            <dt>Telephone</dt>
            <dd>
              <a href="tel:+27827806849">+27 82 780 6849</a>
            </dd>
            <dt>Email</dt>
            <dd>
              <a href="mailto:info@afroschicken.co.za">info@afroschicken.co.za</a>
            </dd>
          </dl>
          <h2>2. What we collect</h2>
          <p>We only collect personal information that you choose to give us through the forms on this website:</p>
          <ul>
            <li>
              <strong>Contact form and store feedback:</strong> your name, email address, the shop concerned, your
              rating and your message.
            </li>
            <li>
              <strong>Function enquiries:</strong> your name, email address, phone number, event date, type of function,
              number of guests and details.
            </li>
            <li>
              <strong>Franchise enquiries:</strong> your name, phone number, email address, preferred shop format and
              area, and your message.
            </li>
            <li>
              <strong>Job applications:</strong> your name, phone number, email address, the role you&apos;re applying
              for, your CV and your message.
            </li>
          </ul>
          <p>
            Like most websites, our hosting provider automatically records basic technical information (such as your IP
            address, browser type and the pages requested) to deliver and secure the site.
          </p>
          <h2>3. How we use it</h2>
          <ul>
            <li>To reply to your message, feedback or enquiry.</li>
            <li>To consider function bookings, franchise applications and job applications.</li>
            <li>To improve our food, service and shops based on your feedback.</li>
            <li>To keep this website secure and working properly, and to comply with the law.</li>
          </ul>
          <p>
            We don&apos;t sell your personal information, and we don&apos;t use it for marketing unless you&apos;ve
            asked us to or the law allows it.
          </p>
          <h2>4. Who we share it with</h2>
          <p>Your information is only shared where needed to deal with your request:</p>
          <ul>
            <li>With the Afro&apos;s team or the shop your message is about.</li>
            <li>
              With service providers who process it on our behalf under contract, such as our website host and our email
              delivery provider.
            </li>
            <li>Where the law requires it, or to protect our rights or someone&apos;s safety.</li>
          </ul>
          <p>Orders placed on Mr D or Uber Eats are handled by those companies under their own privacy policies.</p>
          <h2>5. Information stored outside South Africa</h2>
          <p>
            Our website host and email provider may store or process information on servers outside South Africa. When
            this happens we take steps to make sure the information is protected to a standard similar to POPIA, as
            section 72 of the Act requires.
          </p>
          <h2>6. How long we keep it</h2>
          <p>
            We keep personal information only for as long as we need it for the purpose it was collected, or as long as
            the law requires. Unsuccessful job applications are deleted within 90 days unless you agree that we may keep
            your CV on file for future positions.
          </p>
          <h2>7. How we protect it</h2>
          <p>
            We use reasonable technical and organisational measures to protect your information against loss, misuse and
            unauthorised access, including encrypted connections (HTTPS) and limiting access to the people who need it.
          </p>
          <h2>8. Cookies</h2>
          <p>
            This website does not use advertising or analytics cookies. If that changes, we&apos;ll update this policy
            and ask for your consent where required.
          </p>
          <p>
            We use Vercel Web Analytics and Speed Insights to count visits and measure how quickly pages load. They work
            without cookies, don&apos;t identify you or track you across other websites, and only produce combined
            statistics such as page views, the country and type of device, and loading times.
          </p>
          <h2>9. Your rights</h2>
          <p>Under POPIA you have the right to:</p>
          <ul>
            <li>Ask whether we hold personal information about you, and request a copy of it.</li>
            <li>Ask us to correct or delete information that is inaccurate, out of date or unlawfully obtained.</li>
            <li>Object to us processing your information, and to direct marketing.</li>
            <li>
              Lodge a complaint with the Information Regulator (South Africa) at{' '}
              <a href="https://inforegulator.org.za" target="_blank" rel="noopener">
                inforegulator.org.za
              </a>
              .
            </li>
          </ul>
          <p>
            To make a request, email <a href="mailto:info@afroschicken.co.za">info@afroschicken.co.za</a>. We may need
            to confirm your identity first. Formal requests for records are dealt with under our{' '}
            <a href="/paia">PAIA Manual</a>.
          </p>
          <h2>10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The date at the top of this page shows when it was last
            changed.
          </p>
        </article>
      </section>
    </main>
  );
}
