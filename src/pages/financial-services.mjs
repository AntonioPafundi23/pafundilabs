import { sectors } from '../content/site.mjs';
import { pageIntro, sectionHeading, textLink, contactBand, informationCards, credibility, button } from '../components/ui.mjs';

export default {
  path: '/financial-services/', title: 'Financial services',
  description: 'Technology and engineering for investment firms, trading teams, banks and payments businesses. Founded on Antonio Pafundi’s Barclays Rates and Man Group experience.',
  render: () => `${pageIntro({
      title: 'Technology for financial services',
      description: 'Independent advice and engineering leadership for investment firms, trading teams, banks and payments businesses.',
      actions: `<div class="actions">${button('Explore services', '/services/')}${textLink('Compare financial and trading reviews', '/reviews/#financial-services')}</div>`,
    })}
    ${credibility()}
    <section class="wrap section-space">
      ${sectionHeading('', 'Investment, trading and financial operations.')}
      ${informationCards(sectors)}
    </section>
    ${contactBand({ text: 'Book a free 15-minute call to discuss the platform, programme or decision you have in mind.' })}`,
};
