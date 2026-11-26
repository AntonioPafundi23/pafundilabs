import { barclaysExperience, services, site } from '../content/site.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const arrow = '<span aria-hidden="true">↗</span>';

export function button(label, href, { outline = false } = {}) {
  return `<a class="button${outline ? ' button--outline' : ''}" href="${escapeHtml(href)}">${escapeHtml(label)}${arrow}</a>`;
}

export function textLink(label, href) {
  return `<a class="text-link" href="${escapeHtml(href)}">${escapeHtml(label)}${arrow}</a>`;
}

export function sectionHeading(eyebrow, title, description = '') {
  return `<div class="section-heading">${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ''}<h2>${escapeHtml(title)}</h2>${description ? `<p class="section-description">${escapeHtml(description)}</p>` : ''}</div>`;
}

export function pageIntro({ title, description, eyebrow, actions = '' }) {
  return `<header class="wrap page-intro">${eyebrow ? `\n      <p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ''}
      <h1>${escapeHtml(title)}</h1>
      <p class="lead">${escapeHtml(description)}</p>${actions ? `\n      ${actions}` : ''}
    </header>`;
}

export function informationCards(items) {
  return `<div class="service-grid">${items.map(({ title, text, href }) => `
    <article class="service-card">
      <h3>${href ? `<a href="${escapeHtml(href)}">${escapeHtml(title)}${arrow}</a>` : escapeHtml(title)}</h3>
      <p>${escapeHtml(text)}</p>
    </article>`).join('')}</div>`;
}

export function serviceCards() {
  return informationCards(services.map(({ id, title, short }) => ({ title, text: short, href: `/services/#${id}` })));
}

export function stepList(steps, { fourColumns = false } = {}) {
  return `<ol class="steps${fourColumns ? ' steps--four' : ''}">${steps.map(({ title, text }) => `
    <li><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></li>`).join('')}</ol>`;
}

export function reviewCards(offers) {
  return `<div class="offer-grid">${offers.map((offer) => `
    <article class="review-card offer-card${offer.secondary ? ' offer-card--secondary' : ''}" id="${offer.id}">
      <h3>${escapeHtml(offer.title)}</h3>${offer.question ? `\n      <p class="offer-question">${escapeHtml(offer.question)}</p>` : ''}${offer.description ? `\n      <p>${escapeHtml(offer.description)}</p>` : ''}${offer.deliverables ? `
      ${offer.scope ? `<p><strong>Scope.</strong> ${escapeHtml(offer.scope)}</p>
      <p><strong>What to share.</strong> ${escapeHtml(offer.inputs)}</p>` : ''}<h4 class="label">What you receive</h4>
      <ul class="arrow-list">${offer.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
      <div class="review-bottom">${offer.price ? `\n        <p class="price">${escapeHtml(offer.price)}<span>${escapeHtml(offer.timing)}</span></p>` : ''}${offer.detailsHref ? `\n        ${textLink('See deliverables, price and timing', offer.detailsHref)}` : ''}
        ${button(offer.booking.label, offer.booking.href)}${offer.pdf ? `<a class="download-link" href="${escapeHtml(offer.pdf)}" target="_blank" rel="noopener">Read the one-page outline (PDF)${arrow}<span class="sr-only"> — ${escapeHtml(offer.title)} (opens in a new tab)</span></a>` : ''}
      </div>
    </article>`).join('')}</div>`;
}

export function contactBand({
  title = 'Discuss your next technology decision',
  text = 'Book a free 15-minute call with Antonio to discuss what you need.',
  buttonLabel = 'Book an introductory call',
  buttonHref = site.introductoryBookingUrl,
} = {}) {
  return `<section class="contact-band" id="contact"><div class="wrap contact-band-inner"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></div>${button(buttonLabel, buttonHref, { outline: true })}</div></section>`;
}

export function portrait({ large = false } = {}) {
  return `<figure class="portrait${large ? ' portrait--large' : ''}"><img src="/assets/antonio-800.webp" srcset="/assets/antonio-480.webp 480w, /assets/antonio-800.webp 800w" sizes="(max-width: 760px) min(280px, calc(100vw - 40px)), min(360px, 34vw)" width="800" height="1000" loading="lazy" alt="Antonio Pafundi, founder of Pafundi Labs"><figcaption><span>Antonio Pafundi</span><span>Founder · Engineer · Adviser</span></figcaption></figure>`;
}

export function credibility(
  items = [
    barclaysExperience,
    { title: 'Man Group', detail: 'Trading technology experience' },
    { title: 'London · Paris · New York', detail: 'Engineering modernisation' },
  ],
  { eyebrow = 'Founded on experience in financial technology' } = {},
) {
  return `<div class="credibility wrap"><p class="eyebrow">${escapeHtml(eyebrow)}</p><div>${items.map((item) => `<span>${escapeHtml(item.title)} <small>${escapeHtml(item.detail)}</small></span>`).join('')}</div></div>`;
}
