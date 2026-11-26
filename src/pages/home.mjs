import { button, textLink, sectionHeading, serviceCards, contactBand, credibility } from '../components/ui.mjs';

export default {
  path: '/', title: 'Independent technology & AI consultancy',
  description: 'Founder-led technology and AI advisory, engineering and modernisation. Pafundi Labs helps businesses turn technology decisions into practical progress.',
  render: () => `
    <section class="hero wrap">
      <div class="hero-copy"><p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Independent technology & AI consultancy</p><h1>Clear thinking.<br>Practical <em>engineering.</em></h1><p class="lead">Make better technology decisions.<br>Then make them work.</p><p class="hero-detail">Pafundi Labs helps businesses make important technology decisions, transform platforms and lead engineering delivery.</p><div class="actions">${button('Explore services', '/services/')}${textLink('Compare reviews', '/reviews/')}</div><p class="hero-founder"><a href="/about/">Founder-led by Antonio Pafundi <span aria-hidden="true">↗</span></a></p></div>
      <aside class="approach-panel" aria-label="The Pafundi Labs approach"><div class="panel-heading"><span class="eyebrow">From decision to delivery</span><span class="panel-monogram" aria-hidden="true">p.</span></div><p class="panel-statement">The right next step.<br>Built on understanding.</p><ol class="approach-list"><li><span>01</span><div><h2>Understand</h2><p>The systems, the constraints, the real problem.</p></div></li><li><span>02</span><div><h2>Decide</h2><p>What matters. What to change. What to leave alone.</p></div></li><li><span>03</span><div><h2>Deliver</h2><p>Lead the agreed transformation, implementation or engineering programme.</p></div></li></ol>${textLink('How engagements work', '/services/#approach')}</aside>
    </section>
    <div id="about">${credibility()}</div>
    <section class="wrap section-space">${sectionHeading('', 'Services', 'From an independent second opinion to hands-on engineering, shaped around the problem rather than a prescribed solution.')}${serviceCards()}</section>
    <section class="tinted-section" id="reviews"><div class="wrap section-space">
      ${sectionHeading('', 'Find the right starting point')}
      <div class="engagement-grid engagement-grid--three">
        <article class="engagement-card"><h3>Standard reviews</h3><p>Defined assessments with clear deliverables, timing and pricing.</p>${textLink('Compare reviews', '/reviews/')}</article>
        <article class="engagement-card"><h3>Financial services</h3><p>Advisory and engineering leadership grounded in trading and financial-market experience.</p>${textLink('For financial services teams', '/financial-services/')}</article>
        <article class="engagement-card"><h3>For founders</h3><p>Independent advice on product decisions before launch, scaling or fundraising.</p>${textLink('For founders', '/review/')}</article>
      </div>
    </div></section>
    ${contactBand()}`,
};
