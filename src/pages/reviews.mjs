import { founderBookingLink, founderOffers, reviews, site } from '../content/site.mjs';
import { contactBand, pageIntro, reviewCards, sectionHeading, textLink } from '../components/ui.mjs';

const founderReviews = founderOffers.map((offer) => ({
  ...offer,
  booking: { label: 'Book a call with Antonio', href: founderBookingLink(offer.calService) },
}));

const financialReviews = reviews.map((review) => ({
  ...review,
  deliverables: review.outcomes,
  price: site.fee,
  timing: site.duration,
  booking: { label: 'Discuss this review', href: '/contact/' },
}));

export default {
  path: '/reviews/',
  title: 'Independent technology reviews',
  description: 'Compare the scope, deliverables, prices and timing of Pafundi Labs reviews for founders, financial services and trading teams.',
  render: () => `${pageIntro({
      title: 'Independent technology reviews',
      description: 'Compare scope, deliverables, pricing and timing. Every review is led by Antonio Pafundi.',
      actions: `<nav class="actions" aria-label="Review categories">
        ${textLink('Founders', '#founders')}
        ${textLink('Financial services & trading', '#financial-services')}
      </nav>`,
    })}
    <section class="wrap reviews-section" id="founders">
      ${sectionHeading('', 'Product and technology reviews')}
      ${reviewCards(founderReviews)}
      <p class="section-footnote">Delivery timing starts at kickoff once the required materials are available.</p>
    </section>
    <section class="tinted-section" id="financial-services"><div class="wrap reviews-section">
      ${sectionHeading('', 'Financial services and trading reviews')}
      ${reviewCards(financialReviews)}
      <p class="section-footnote">The three-business-day delivery window starts at kickoff once the scope is agreed and the required materials are available. Both reviews include a 20-minute walkthrough and a 30-minute implementation discussion. Remote delivery. NDA welcome.</p>
    </div></section>
    ${contactBand({
      title: 'Need a bespoke engagement?',
      text: 'Explore advisory, transformation and engineering leadership services, or book a free 15-minute call to discuss the right starting point.',
      buttonLabel: 'Book an introductory call',
    })}`,
};
