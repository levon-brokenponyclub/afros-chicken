import type { Metadata } from 'next';
import { Intro } from '@/components/Intro';
import '../legal.css';

export const metadata: Metadata = { title: 'Terms of use' };

export default function TermsPage() {
  return (
    <main>
      <Intro
        lines={['Terms', 'of use']}
        copy="The rules for using this website. Short version: be lekker, and order through our delivery partners or in-store."
      />

      <section className="block">
        <article className="legal">
          <p className="legal__meta">Last updated: December 2026</p>
          <h2>1. About these terms</h2>
          <p>
            This website is operated by Afro&apos;s Chicken Shop (Pty) Ltd (registration number 2017/157056/07), trading
            as Afro&apos;s Chicken Shop (&quot;Afro&apos;s&quot;, &quot;we&quot;, &quot;us&quot;). By using this website
            you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.
          </p>
          <h2>2. Menu, prices and promotions</h2>
          <p>
            We try to keep the menu, prices, specials and shop details on this website accurate and up to date, but they
            are for information only and may change without notice. Prices and availability can differ between shops and
            between in-store, collection and delivery orders.
          </p>
          <p>
            Promotions run while stocks last and for the period stated, are subject to their own conditions, and
            can&apos;t be exchanged for cash. Images are for illustration; the food you receive may look slightly
            different.
          </p>
          <h2>3. Ordering through Mr D and Uber Eats</h2>
          <p>
            Online orders are placed and paid for on Mr D or Uber Eats, not on this website. Those orders, payments,
            delivery times, refunds and any personal information you give them are governed by that partner&apos;s own
            terms and privacy policy. Links to these services open their websites in a new tab.
          </p>
          <h2>4. Allergens and dietary information</h2>
          <p>
            Our kitchens handle common allergens, including gluten, dairy, egg, soy and nuts. We can&apos;t guarantee
            that any item is free from allergens. If you have an allergy or a dietary requirement, please ask the team
            in-store before you order.
          </p>
          <h2>5. Forms and enquiries</h2>
          <p>
            When you send us a message, feedback, a function or franchise enquiry, or a job application through this
            website, please make sure the information is accurate and that you&apos;re entitled to share it. Sending an
            enquiry doesn&apos;t create a booking, a franchise agreement or an offer of employment. How we handle the
            information is explained in our <a href="/privacy">Privacy Policy</a>.
          </p>
          <h2>6. Intellectual property</h2>
          <p>
            The Afro&apos;s name, logos, photographs, videos, designs and text on this website belong to Afro&apos;s or
            our licensors. You may view and share pages for personal, non-commercial use, but you may not copy, change
            or use our content or trade marks for anything else without our written permission.
          </p>
          <h2>7. Acceptable use</h2>
          <p>
            Please don&apos;t use this website in a way that is unlawful, harmful or abusive, that interferes with its
            operation or security, or that sends spam or unsolicited messages through our forms.
          </p>
          <h2>8. Links to other websites</h2>
          <p>
            This website links to other sites, such as delivery partners, social media and maps. We aren&apos;t
            responsible for their content, availability or privacy practices.
          </p>
          <h2>9. Limitation of liability</h2>
          <p>
            This website is provided &quot;as is&quot;. To the extent the law allows, Afro&apos;s is not liable for any
            loss or damage arising from your use of this website or from relying on information on it. Nothing in these
            terms limits any rights you have under the Consumer Protection Act, 2008 or other law that can&apos;t be
            excluded.
          </p>
          <h2>10. Governing law</h2>
          <p>
            These terms are governed by the laws of the Republic of South Africa, and South African courts have
            jurisdiction over any dispute about them.
          </p>
          <h2>11. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. The date at the top of this page shows when they were last
            changed.
          </p>
          <h2>12. Contact us</h2>
          <p>
            Questions about these terms? Email <a href="mailto:info@afroschicken.co.za">info@afroschicken.co.za</a> or
            use our <a href="/contact">contact page</a>.
          </p>
        </article>
      </section>
    </main>
  );
}
