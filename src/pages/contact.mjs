import { site } from '../content/site.mjs';
import { button, escapeHtml, pageIntro, textLink } from '../components/ui.mjs';

export default {
  path: '/contact/',
  title: 'Contact',
  description: 'Book a free 15-minute introductory call or email Antonio Pafundi about a technology decision or engineering project.',
  render: () => `${pageIntro({ title: 'Contact', description: 'Talk to Antonio about a technology decision, a platform change or an engineering engagement.' })}
    <div class="wrap contact-page section-bottom">
      <section class="contact-card" aria-labelledby="contact-booking">
        <h2 id="contact-booking">Book an introductory call</h2>
        <p>A free 15-minute conversation to discuss what you’re working on and how Pafundi Labs could help.</p>
        ${button('Book a 15-minute call', site.introductoryBookingUrl)}
        <div class="contact-methods">
          <h3>Prefer to write?</h3>
          <a class="contact-email" href="mailto:${site.email}?subject=Let%27s%20discuss%20a%20project">${escapeHtml(site.email)}</a>
          ${textLink('Antonio Pafundi on LinkedIn', site.founderLinkedIn)}
        </div>
      </section>
      <section class="contact-guidance" aria-labelledby="contact-guidance">
        <h2 id="contact-guidance">What to share</h2>
        <ol class="contact-prompts">
          <li><h3>The situation</h3><p>A little about your business and the system, workflow or decision involved.</p></li>
          <li><h3>The outcome</h3><p>What you would like to be different, and why it matters now.</p></li>
          <li><h3>The constraints</h3><p>Any relevant timing, team capacity or technical requirements.</p></li>
        </ol>
      </section>
    </div>`,
};
