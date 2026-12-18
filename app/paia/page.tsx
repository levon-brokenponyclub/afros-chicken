import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import '../legal.css';

export const metadata: Metadata = { title: 'PAIA manual' };

export default function PaiaPage() {
  return (
    <main>
      <Intro
        lines={['PAIA', 'manual']}
        copy="Our manual under section 51 of the Promotion of Access to Information Act, 2000 (PAIA): how to request access to records we hold."
      />

      <section className="block">
        <article className="legal">
          <p className="legal__meta">Last updated: December 2026</p>
          <h2>1. Introduction</h2>
          <p>
            This manual is published by Afro&apos;s Chicken Shop (Pty) Ltd, trading as Afro&apos;s Chicken Shop, a
            private body as defined in PAIA. It explains what records we hold and how you can ask for access to them,
            and describes how we process personal information under the Protection of Personal Information Act, 2013
            (POPIA).
          </p>
          <h2>2. Our details</h2>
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
          <h2>3. Information Officer</h2>
          <p>
            Requests for access to records must be sent to our Information Officer, using the contact details above.
          </p>
          <h2>4. The Information Regulator&apos;s guide</h2>
          <p>
            The Information Regulator has published a guide on how to use PAIA and POPIA to exercise your rights. It is
            available in all official languages from the Information Regulator&apos;s website,{' '}
            <a href="https://inforegulator.org.za" target="_blank" rel="noopener">
              inforegulator.org.za
            </a>
            , and a copy can be inspected at our offices on request.
          </p>
          <h2>5. Records available without a request</h2>
          <p>
            The following records are available without a formal PAIA request: information published on this website,
            including our menu, shop locations, promotions, Terms of Use and Privacy Policy.
          </p>
          <h2>6. Records held under other legislation</h2>
          <p>We keep records as required by, among others, the following laws:</p>
          <ul>
            <li>Basic Conditions of Employment Act, 1997</li>
            <li>Companies Act, 2008</li>
            <li>Compensation for Occupational Injuries and Diseases Act, 1993</li>
            <li>Consumer Protection Act, 2008</li>
            <li>Employment Equity Act, 1998</li>
            <li>Foodstuffs, Cosmetics and Disinfectants Act, 1972</li>
            <li>Income Tax Act, 1962</li>
            <li>Labour Relations Act, 1995</li>
            <li>Occupational Health and Safety Act, 1993</li>
            <li>Protection of Personal Information Act, 2013</li>
            <li>Skills Development Levies Act, 1999</li>
            <li>Tax Administration Act, 2011</li>
            <li>Unemployment Insurance Act, 2001</li>
            <li>Value-Added Tax Act, 1991</li>
          </ul>
          <h2>7. Subjects and categories of records</h2>
          <ul>
            <li>
              <strong>Company records:</strong> incorporation documents, statutory registers, minutes and resolutions.
            </li>
            <li>
              <strong>Financial records:</strong> annual financial statements, accounting records, tax and VAT records,
              banking records.
            </li>
            <li>
              <strong>Employment records:</strong> employment contracts, personnel files, payroll, leave, disciplinary
              and training records.
            </li>
            <li>
              <strong>Operational records:</strong> supplier and franchise agreements, food safety and health
              certificates, standard operating procedures.
            </li>
            <li>
              <strong>Customer records:</strong> feedback, enquiries and correspondence received through our shops and
              website.
            </li>
            <li>
              <strong>Marketing records:</strong> promotional material, campaign records and website content.
            </li>
          </ul>
          <h2>8. How to request access</h2>
          <p>
            To request access to a record, complete the prescribed request form (Form 2 of the PAIA Regulations,
            available from the Information Regulator&apos;s website) and send it to our Information Officer. Please give
            enough detail for us to identify the record, state the form of access you want, and explain which right you
            are trying to exercise or protect.
          </p>
          <p>
            We will respond within 30 days of receiving a complete request, as PAIA requires. Access may be refused only
            on the grounds set out in Chapter 4 of Part 3 of PAIA, and we will give reasons if we refuse.
          </p>
          <h2>9. Fees</h2>
          <p>
            A request fee and an access fee may be payable, as set out in the PAIA Regulations. We will tell you if a
            fee applies before processing your request. No request fee is payable when you ask for your own personal
            information.
          </p>
          <h2>10. Processing of personal information</h2>
          <p>
            <strong>Purpose:</strong> we process personal information to operate our shops and website, respond to
            customers, manage employees and job applicants, work with suppliers and franchisees, and comply with the
            law.
          </p>
          <p>
            <strong>Categories of data subjects and information:</strong>
          </p>
          <ul>
            <li>
              <strong>Customers and website visitors:</strong> names, contact details, feedback, enquiries and technical
              website data.
            </li>
            <li>
              <strong>Job applicants and employees:</strong> contact details, CVs, identity numbers, banking and tax
              details, and employment records.
            </li>
            <li>
              <strong>Suppliers, service providers and franchisees:</strong> company and contact details, banking
              details and contracts.
            </li>
          </ul>
          <p>
            <strong>Recipients:</strong> our staff and shops where needed, service providers who process information on
            our behalf, and regulators or authorities where the law requires.
          </p>
          <p>
            <strong>Cross-border transfers:</strong> some service providers, such as our website host and email
            provider, may store information outside South Africa, subject to the protections required by section 72 of
            POPIA.
          </p>
          <p>
            <strong>Security:</strong> we apply appropriate, reasonable technical and organisational measures to keep
            personal information secure, as section 19 of POPIA requires.
          </p>
          <h2>11. Availability of this manual</h2>
          <p>
            This manual is available on this website and, on request, at our offices. It is updated when our details or
            processing change.
          </p>
        </article>
      </section>
    </main>
  );
}
