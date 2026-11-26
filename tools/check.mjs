import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build, publicRoot } from './build.mjs';
import { site, barclaysExperience, founderOffers, reviews, founderBookingLink } from '../src/content/site.mjs';

const pages = await build();
const documents = new Map();
const titles = new Set();
const idsIn = (html) => [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
for (const page of pages) {
  const file = resolve(publicRoot, page.path === '/404.html' ? '404.html' : `.${page.path}index.html`);
  const html = await readFile(file, 'utf8');
  documents.set(page.path, html);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `One h1 required: ${page.path}`);
  assert.equal(new Set(idsIn(html)).size, idsIn(html).length, `Duplicate IDs: ${page.path}`);
  assert(!/<script\b/.test(html), `Unexpected browser script: ${page.path}`);
  assert(!/€2,200|EUR 2,200|\[INSERT|\[ADD YOUR/.test(html), `Stale copy or placeholder: ${page.path}`);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  if (!page.noindex) {
    assert(html.includes(`<link rel="canonical" href="${site.origin}${page.path}">`));
    assert.equal([...html.matchAll(/aria-current="page"/g)].length, 1, `Missing current-page navigation: ${page.path}`);
  }
}

let linksChecked = 0;
for (const [path, html] of documents) {
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    const target = new URL(raw.replaceAll('&amp;', '&'), `${site.origin}${path}`);
    const route = target.pathname;
    let destination = resolve(publicRoot, `.${route}`);
    if (route.endsWith('/')) destination = resolve(destination, 'index.html');
    assert((await stat(destination)).isFile(), `Broken asset/link: ${path} -> ${raw}`);
    if (target.hash) {
      const targetHtml = documents.get(route) ?? await readFile(destination, 'utf8');
      assert(idsIn(targetHtml).includes(decodeURIComponent(target.hash.slice(1))), `Broken anchor: ${path} -> ${raw}`);
    }
    linksChecked++;
  }
}
const catalogue = documents.get('/reviews/');
const landing = documents.get('/review/');
assert(catalogue.includes(site.fee), 'Financial review price missing from the catalogue');
assert(!documents.get('/services/').includes(site.fee), 'Bespoke services should use individual quotes');
const contact = documents.get('/contact/');
assert(contact.includes(`href="${site.introductoryBookingUrl}"`), 'Contact should link to the general introductory call');
assert(!contact.includes(site.founderBookingUrl + '?'), 'Contact should exclude the founder booking form');
assert(contact.includes(`href="${site.founderLinkedIn}">Antonio Pafundi on LinkedIn`), 'Identify the personal LinkedIn profile on Contact');
for (const path of ['/', '/services/', '/reviews/', '/financial-services/', '/about/']) {
  assert(documents.get(path).includes(`href="${site.introductoryBookingUrl}">Book an introductory call`), `Missing general booking CTA: ${path}`);
}

assert(![...documents.values()].some((html) => html.includes('10-minute')), 'Introductory calls should be 15 minutes');
assert.deepEqual(site.navigation.map(({ href }) => href), ['/services/', '/reviews/', '/about/', '/contact/']);
for (const review of reviews) {
  assert(idsIn(documents.get('/services/')).includes(review.id), `Legacy financial review anchor missing: #${review.id}`);
  assert(catalogue.includes(`id="${review.id}"`) && catalogue.includes(review.pdf), `Catalogue review missing: ${review.id}`);
}
for (const id of ['advisory', 'engineering', 'automation', 'example', 'reviews', 'approach']) {
  assert(idsIn(documents.get('/services/')).includes(id), `Legacy service anchor missing: #${id}`);
}
assert(idsIn(documents.get('/services/')).includes('leadership'), 'Engineering leadership link target missing');
for (const id of ['offers', 'book', 'process', 'contact']) {
  assert(idsIn(landing).includes(id), `Legacy founder anchor missing: #${id}`);
}
assert(!documents.get('/').includes(site.fee), 'Homepage should distinguish engagement types, not advertise a universal fee');
assert(!documents.get('/contact/').includes(site.fee), 'Contact should cover individually scoped engagements');
const sitemap = await readFile(resolve(publicRoot, 'sitemap.xml'), 'utf8');
assert.equal([...sitemap.matchAll(/<loc>/g)].length, 7, 'Sitemap should list the seven public pages');
assert(catalogue.includes('From US$1,500'), 'Founder offer pricing missing from the catalogue');
assert(documents.get('/review/').includes('Book a call with Antonio'), 'Founder booking CTA missing');
assert(documents.get('/review/').includes('Book an introductory call'), 'Final booking CTA missing');
assert(!documents.get('/review/').includes('What this is not'), 'Defensive exclusions should not appear on /review/');
assert(!documents.get('/review/').includes('not a junior team'), 'Negative comparison copy should not appear on /review/');
assert(documents.get('/review/').includes('Production Systems'), 'Founder credibility strip should emphasise production systems');
assert(documents.get('/review/').includes('Confidential discussions. NDA available on request.'), 'Confidentiality note missing');
assert(documents.get('/review/').includes(site.founderBookingUrl), 'Cal.com booking URL missing');
assert(documents.get('/review/').includes(`${site.bookingServiceParam}=`), 'Cal.com service prefill missing');
assert(!documents.get('/review/').includes('href="/contact/">Book a call with Antonio'), 'Booking CTAs must not point at contact');
assert(!documents.get('/review/').includes('href="/contact/">Book an introductory call'), 'Final CTA must not point at contact');
for (const offer of founderOffers) {
  assert(documents.get('/review/').includes(`id="${offer.id}"`), `Missing service anchor #${offer.id}`);
  assert(landing.includes(founderBookingLink(offer.calService)), `Missing Cal.com prefill for ${offer.id}`);
  assert(landing.includes(`/reviews/#${offer.id}`), `Founder landing should link to ${offer.id} in the catalogue`);
  assert(idsIn(catalogue).includes(offer.id), `Catalogue offer missing: ${offer.id}`);
  assert(catalogue.includes(founderBookingLink(offer.calService)), `Missing catalogue Cal.com prefill for ${offer.id}`);
  assert(catalogue.includes(offer.price) && catalogue.includes(offer.timing), `Missing pricing or timing for ${offer.id}`);
}
for (const html of [landing, catalogue]) {
  assert(idsIn(html).includes('custom'), 'Legacy bespoke advisory anchor missing');
  assert(html.includes('class="review-card offer-card offer-card--secondary" id="custom"'), 'Bespoke advisory card missing');
  assert(html.includes('Quoted individually'), 'Bespoke advisory quote label missing');
  assert(html.includes('Technical Readiness for Fundraising'), 'Fundraising review title missing');
}
for (const path of ['/', '/financial-services/', '/review/']) {
  assert(documents.get(path).includes(barclaysExperience.title) && documents.get(path).includes(barclaysExperience.detail), `Barclays experience missing: ${path}`);
}
assert(![...documents.values()].some(html => html.includes('VP Engineering')), 'Inaccurate Barclays title');
assert(documents.get('/services/').includes('Technical due diligence for transactions and investments'), 'Technical due diligence missing');
assert(!documents.get('/review/').includes('launch-blueprint'), 'Legacy anchors should be removed');
assert(!documents.get('/review/').includes('scaling-assessment'), 'Legacy anchors should be removed');
assert(!documents.get('/review/').includes('strategic-advisory'), 'Legacy anchors should be removed');
assert(documents.get('/review/').includes(founderBookingLink()), 'Founder introductory booking link missing');
assert(documents.get('/review/').includes('Book a free 15-minute call'), 'Hero booking CTA missing');
assert(documents.get('/review/').includes('href="#offers"'), 'Explore services jump link missing');
assert(documents.get('/review/').includes('Built on experience in financial technology'), 'Credibility eyebrow should use Built on');
assert(documents.get('/review/').includes('Work directly with Antonio.'), 'Founder heading should name Antonio');
assert(documents.get('/review/').includes('Delivered within 10 business days'), 'Delivery wording should be firm');
assert(catalogue.includes('and who should build it'), 'Product strategy audience line missing');
process.stdout.write(`Checked ${pages.length} pages and ${linksChecked} local links/assets. Titles, anchors, navigation, pricing and sitemap passed.\n`);
