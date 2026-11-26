import { site, founderOffers, founderProcess, founderCredibility, founderBookingLink } from '../content/site.mjs';
import { sectionHeading, button, textLink, contactBand, credibility, pageIntro, reviewCards, stepList } from '../components/ui.mjs';

const founderStartingPoints = founderOffers.map(({ id, title, question, calService, secondary, description, price, timing }) => ({
  id,
  title,
  question,
  secondary,
  description: secondary ? description : undefined,
  price: secondary ? price : undefined,
  timing,
  detailsHref: `/reviews/#${id}`,
  booking: { label: 'Book a call with Antonio', href: founderBookingLink(calService) },
}));

export default {
  path: '/review/',
  title: 'Product & technology advisory for founders',
  description: 'Fixed-scope product and technology assessments for business founders. Launch blueprints, scaling reviews and technical readiness for fundraising from US$1,500.',
  render: () => `${pageIntro({
      eyebrow: 'For founders',
      title: 'Independent advice before expensive decisions',
      description: 'Make informed product and technology decisions before committing to development, scaling or fundraising. Work directly with Antonio Pafundi on an independent assessment and a written plan for your next steps.',
      actions: `<div class="actions">${button('Book a free 15-minute call', founderBookingLink())}${textLink('Explore founder offers', '#offers')}</div>`,
    })}
    <div class="credibility-compact">${credibility(founderCredibility, { eyebrow: 'Built on experience in financial technology' })}</div>
    <section class="wrap offer-section" id="offers">
      ${sectionHeading('', 'Ways to work together', 'Choose a standard review for launch, scaling or technical readiness for fundraising, or discuss a decision that needs bespoke advice.')}
      ${reviewCards(founderStartingPoints)}
    </section>
    <section class="wrap founder-booking" id="book">
      <div class="founder-booking-copy">
        <p class="eyebrow">Founder-led</p>
        <h2>Work directly with Antonio.</h2>
        <p>Every engagement is personally led and delivered by Antonio Pafundi, bringing senior engineering experience directly to your business decisions.</p>
        <div class="actions">${button('Book a call with Antonio', founderBookingLink())}${textLink('Or email Antonio', `mailto:${site.email}?subject=Product%20%26%20technology%20review`)}</div>
        <p class="confidentiality-note">Confidential discussions. NDA available on request.</p>
      </div>
      <div class="founder-booking-proof">
        <p class="eyebrow">Systems led</p>
        <ul class="arrow-list">
          <li>Real-time platforms and trading technology</li>
          <li>Python and data-intensive systems</li>
          <li>Engineering modernisation at scale</li>
        </ul>
        ${textLink('More about Antonio', '/about/')}
      </div>
    </section>
    <section class="tinted-section" id="process"><div class="wrap section-space">
      ${sectionHeading('How delivery works', 'A clear path from first conversation to written outcome.', 'Delivered within 10 business days of kickoff and receipt of the required materials. The introductory call is complimentary; the engagement begins once scope and terms are agreed.')}
      ${stepList(founderProcess, { fourColumns: true })}
    </div></section>
    ${contactBand({
      title: 'Discuss your next product or technology decision.',
      text: 'Book a 15-minute conversation directly with Antonio to discuss your objectives and the right engagement for your business.',
      buttonLabel: 'Book an introductory call',
      buttonHref: founderBookingLink(),
    })}`,
};
