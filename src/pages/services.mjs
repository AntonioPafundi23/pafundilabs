import { services, reviews, exampleEngagement } from '../content/site.mjs';
import { escapeHtml, pageIntro, sectionHeading, contactBand, informationCards, stepList, textLink } from '../components/ui.mjs';

export default {
  path: '/services/', title: 'Services',
  description: 'Bespoke technology and AI advisory, platform transformation and engineering leadership, led by Antonio Pafundi.',
  render: () => `${pageIntro({
      title: 'Services',
      description: 'Bespoke advisory, transformation and engineering leadership. Scope and fee are agreed together.',
      actions: `<nav class="actions" aria-label="Services on this page">
        ${services.map((service) => textLink(service.title, `#${service.id}`)).join('')}
      </nav>`,
    })}
    <div class="wrap service-details">${services.map((service) => `
      <section class="service-detail" id="${service.id}">
        <h2${service.id === 'engineering' ? ' id="automation"' : ''}>${escapeHtml(service.title)}</h2>
        <div>
          <p class="lead lead--small">${escapeHtml(service.description)}</p>
          <h3 class="label">Example engagements</h3>
          <ul class="arrow-list">${service.examples.map((example) => `<li>${escapeHtml(example)}</li>`).join('')}</ul>
          <p class="outcome">${escapeHtml(service.outcome)}</p>
        </div>
      </section>`).join('')}
    </div>
    <section class="wrap example-engagement section-space" id="example">
      ${sectionHeading('Illustrative engagement', exampleEngagement.title, exampleEngagement.introduction)}
      ${informationCards(exampleEngagement.stages)}
    </section>
    <section class="wrap section-space" id="approach">
      ${sectionHeading('', 'How engagements work')}
      ${stepList([
        { title: 'A conversation', text: 'Describe the situation, the constraints and the decision or result you need.' },
        { title: 'A clear scope', text: 'Agree responsibilities, deliverables, timing and fees before work begins.' },
        { title: 'A useful handover', text: 'Leave with recommendations or a delivered change your team can take forward.' },
      ])}
    </section>
    <section class="tinted-section" id="reviews"><div class="wrap offer-section">
      ${sectionHeading('Standard reviews', 'Prefer a defined review?', 'Compare deliverables, pricing and timing in the Reviews catalogue.')}
      <div class="actions">${reviews.map((review) => `<span id="${review.id}">${textLink(review.title, `/reviews/#${review.id}`)}</span>`).join('')}</div>
    </div></section>
    ${contactBand({ title: 'Discuss your next technology decision or programme.', text: 'Book a free 15-minute call with Antonio to discuss fit and scope.', buttonLabel: 'Book an introductory call' })}`,
};
