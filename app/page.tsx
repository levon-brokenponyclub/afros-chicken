import type { Metadata } from 'next';
import { Fragment } from 'react';
import { Field } from '@/components/Field';
import { HeroVideo } from '@/components/HeroVideo';
import { Icon } from '@/components/Icon';
import { Lines } from '@/components/Lines';
import { Loader } from '@/components/Loader';
import { MenuShowcase } from '@/components/MenuShowcase';
import { Parallax } from '@/components/Parallax';
import { SiteForm } from '@/components/SiteForm';
import { REGIONS, SHOPS } from '@/data/shops';
import './home.css';

export const metadata: Metadata = {
  title: { absolute: "Afro's Chicken Shop | Fresh, simple, tasty chicken" },
};

const PROMOS = [
  {
    photo: 'products/monster-burger-meal',
    label: 'Monster deal',
    title: ['Monster hunger?', 'We got you.'],
    copy: 'Monster Burger Meal with 2 tender fillets, cheese, bacon PLUS chips & a 300ml buddy for R139!',
    href: '/menu#burgers--monster-burger-meal',
    linkLabel: 'See the Monster Burger Meal on the menu',
  },
  {
    photo: 'feature/full-chicken-meal',
    label: 'Meal deals',
    title: ['A meal for one', 'or ten.'],
    copy: 'Great food, great value — whatever the size of the crew.',
    href: '/menu#flamed--afro-s-chicken-meal',
    linkLabel: "See the Afro's chicken meal on the menu",
  },
];

export default function HomePage() {
  return (
    <main>
      <Loader />
      <HeroVideo />
      <MenuShowcase />

      <section className="section story">
        <div className="story__intro">
          <div>
            <div className="label">Our story, our vibe</div>
            <div className="dash" />
            <Lines className="heading" lines={['We are your', 'neighbour,', 'your local', 'chicken shop.']} />
          </div>
          <p className="body" data-reveal="up" style={{ '--d': '200ms' }}>
            Afro&apos;s Chicken Shop was founded in 2012 as a food truck in <em>Durban</em>. We&apos;re a proudly local
            chicken shop that believes in serving fresh, uncomplicated food made well with the best ingredients. Today
            there are 10 of us across <em>KwaZulu-Natal</em> and <em>Pretoria</em>.
          </p>
        </div>
        <div className="cards">
          {PROMOS.map(({ photo, label, title, copy, href, linkLabel }, i) => (
            <article className="card" data-reveal="right" style={{ '--d': `${i * 250}ms` }} key={label}>
              <div className="card__media">
                <img data-speed="0.1" src={`/assets/images/${photo}.jpg`} alt="" />
              </div>
              <div className="card__label label" data-reveal="left" style={{ '--d': '500ms' }}>
                {label}
              </div>
              <div className="card__body">
                <div>
                  <h3 className="heading">
                    {title[0]}
                    <br /> {title[1]}
                  </h3>
                  <p className="body">{copy}</p>
                </div>
                <a className="card__arrow" href={href} aria-label={linkLabel}>
                  <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rewards" id="feedback">
        <div className="rewards__block">
          <div className="rewards__bar label" data-reveal="left">
            We want to hear from you!
          </div>
          <div className="greet" data-speed="-0.08">
            <span data-reveal="down" style={{ '--d': '100ms' }}>
              Hello
            </span>
            <span className="alt" data-reveal="right" style={{ '--d': '300ms' }}>
              Howzit
            </span>
            <span data-reveal="up" style={{ '--d': '500ms' }}>
              Heita
            </span>
          </div>
          <div className="rewards__copy" data-reveal="up" style={{ '--d': '300ms' }}>
            <Lines className="heading" lines={['Kiff or kak? Rate', 'your experience.']} />
            <SiteForm
              form="feedback"
              submitClassName="btn btn--secondary"
              submit={
                <>
                  Send message <Icon name="arrow" />
                </>
              }
              done="Lekker — thanks for the feedback."
            >
              <div className="field field--full">
                <label htmlFor="f-store">Store</label>
                <select id="f-store" name="store" defaultValue="">
                  <option value="" disabled>
                    Choose a store
                  </option>
                  {REGIONS.map((region) => (
                    <optgroup label={region} key={region}>
                      {SHOPS.filter((shop) => shop.region === region).map(({ name }) => (
                        <option key={name}>{name}</option>
                      ))}
                    </optgroup>
                  ))}
                  <option>I&apos;d prefer not to say</option>
                </select>
              </div>
              <Field label="Date of visit" name="visit" type="date" />
              <fieldset className="field rate">
                <legend>Rate us</legend>
                {/* Highest first: CSS fills the checked star and every star after it, shown right to left */}
                <div className="rate__stars">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <Fragment key={stars}>
                      <input type="radio" name="rating" id={`r${stars}`} value={stars} />
                      <label htmlFor={`r${stars}`} aria-label={`${stars} star${stars === 1 ? '' : 's'}`}>
                        <svg viewBox="0 0 24 24">
                          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                        </svg>
                      </label>
                    </Fragment>
                  ))}
                </div>
              </fieldset>
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Feedback" name="feedback" multiline full />
            </SiteForm>
          </div>
          <div className="rewards__pattern" />
        </div>
      </section>

      <Parallax />
    </main>
  );
}
