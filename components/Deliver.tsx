import { MRD_URL, UBER_EATS_URL } from '@/data/site';
import { PartnerLogo } from './PartnerLogo';

/** Mr D and Uber Eats buttons. `className` adds deliver--lg and/or deliver--onblack. */
export function Deliver({ className = '' }: { className?: string }) {
  return (
    <span className={`deliver ${className}`.trim()}>
      <a className="deliver__btn" href={MRD_URL} target="_blank" rel="noopener" aria-label="Order on Mr D">
        <PartnerLogo partner="mrd" />
        Mr D
      </a>
      <a className="deliver__btn" href={UBER_EATS_URL} target="_blank" rel="noopener" aria-label="Order on Uber Eats">
        <PartnerLogo partner="ubereats" />
        Uber Eats
      </a>
    </span>
  );
}
