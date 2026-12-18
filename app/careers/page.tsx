import type { Metadata } from 'next';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { Intro } from '@/components/Intro';
import { Lines } from '@/components/Lines';
import { SiteForm } from '@/components/SiteForm';
import { COMING_SOON } from '@/data/shops';
import './careers.css';

export const metadata: Metadata = { title: 'Careers' };

export default function CareersPage() {
  return (
    <main>
      <Intro
        lines={['Join our', 'team']}
        copy="If you love this land and the colour yellow then you should join our team!"
      >
        <a className="btn btn--secondary" href="#apply">
          <Icon name="arrow" />
          Send your CV
        </a>
      </Intro>

      <section className="block">
        <div className="split">
          <div className="media media--43" data-reveal="up">
            <img src="/assets/images/site/afros-team-section.jpg" alt="Afro's team members" />
          </div>
          <div>
            <div className="label">Work at Afro&apos;s</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Good food.', 'Good people.', 'Good gees.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 32 }}>
              Send us your CV &amp; we will contact you should a suitable position become available.
            </p>
          </div>
        </div>
      </section>

      <section className="block block--panel">
        <header className="block__head">
          <div className="label" data-reveal="up">
            Shops opening soon
          </div>
          <Lines className="title" lines={['Now hiring']} />
          <div className="dash" />
        </header>
        <table className="jobs" data-reveal="up">
          <thead>
            <tr>
              <th className="label">Region</th>
              <th className="label">Area</th>
              <th className="label">Roles</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {COMING_SOON.map(({ name, region }) => (
              <tr key={name}>
                <td>{region}</td>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>Restaurant manager · Kitchen staff · Cashiers</td>
                <td>
                  <a className="btn btn--secondary" href="#apply">
                    <Icon name="arrow" />
                    Apply now
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="block" id="apply">
        <div className="split split--top">
          <div>
            <div className="label">Join the team</div>
            <div className="dash" />
            <Lines className="title title--md" lines={['Send us', 'your CV.']} />
            <p className="prose" data-reveal="up" style={{ marginTop: 32 }}>
              Tell us a bit about yourself and which shop you&apos;d like to work at.
            </p>
          </div>
          <SiteForm
            form="careers"
            note="CV: PDF or Word, up to 3 MB."
            submit={
              <>
                <Icon name="arrow" />
                Send application
              </>
            }
            done="Lekker — we've got it. We'll be in touch soon."
          >
            <Field label="Your name" name="name" required />
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Email" name="email" type="email" required full />
            <Field label="Role" name="role" options={['Restaurant manager', 'Kitchen staff', 'Cashier', 'Other']} />
            <Field
              label="Upload CV"
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
            <Field label="Why Afro's?" name="message" multiline full />
          </SiteForm>
        </div>
      </section>
    </main>
  );
}
