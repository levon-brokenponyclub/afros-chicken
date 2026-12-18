import { FACEBOOK_URL, INSTAGRAM_URL } from '@/data/site';
import { Icon } from './Icon';
import { Rotator } from './Rotator';

const COLUMNS = [
  {
    title: 'Eat',
    links: [
      { href: '/menu', label: 'Menu' },
      { href: '/shops', label: 'Shops' },
      { href: '/functions', label: 'Functions' },
      { href: '/b2b', label: 'B2B' },
    ],
  },
  {
    title: "Afro's",
    links: [
      { href: '/about', label: 'About us' },
      { href: '/franchising', label: 'Franchising' },
      { href: '/careers', label: 'Careers' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

const AREAS = ['Durban', 'Umhlanga & Umdloti', 'Hillcrest & Pinetown'];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <div className="label">Let&apos;s get social</div>
          <div className="footer__social">
            <a href={FACEBOOK_URL} target="_blank" rel="noopener" aria-label="Afro's on Facebook">
              <svg viewBox="0 0 24 24">
                <path
                  className="fill"
                  d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z"
                />
              </svg>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Afro's on Instagram">
              <svg viewBox="0 0 24 24">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="fill" cx="17.2" cy="6.8" r="1.1" />
              </svg>
            </a>
          </div>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <div key={title}>
            <div className="label">{title}</div>
            <ul>
              {links.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <div className="label">
            Find a shop in <Rotator />
          </div>
          <ul>
            {AREAS.map((area) => (
              <li key={area}>
                <em style={{ fontStyle: 'italic' }}>{area}</em>
              </li>
            ))}
          </ul>
          <a className="btn btn--quiet footer__shops" href="/shops">
            View all shops <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="footer__mark" data-reveal="up">
        <img src="/assets/logos/afros-secondary-white.svg" alt="" />
      </div>
      <div className="footer__legal label">
        <span>© Afro&apos;s Chicken Shop 2026. All rights reserved.</span>
        <span className="footer__legal-links">
          <a href="/terms">Terms</a> &nbsp;·&nbsp; <a href="/privacy">Privacy</a> &nbsp;·&nbsp; <a href="/paia">PAIA</a>
        </span>
        <span className="chip">Lekker by die see</span>
      </div>
    </footer>
  );
}
