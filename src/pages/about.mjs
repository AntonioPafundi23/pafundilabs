import { site } from '../content/site.mjs';
import { pageIntro, portrait, textLink, sectionHeading, informationCards, contactBand } from '../components/ui.mjs';

export default {
  path: '/about/', title: 'About Antonio & Pafundi Labs',
  description: 'Meet Antonio Pafundi, founder of Pafundi Labs. Former VP at Barclays, leading Python engineering across Rates, with trading technology experience at Man Group.',
  render: () => `${pageIntro({ title: 'About Pafundi Labs', description: 'A founder-led technology and AI consultancy. Clients work directly with Antonio Pafundi.' })}
    <section class="wrap founder-section about-profile">${portrait({ large: true })}<div><p class="eyebrow">Founder</p><h2>Antonio Pafundi</h2><p>Antonio was a VP at Barclays, leading Python engineering across Rates, and worked on trading technology at Man Group. He has led engineering modernisation across London, Paris and New York, working with real-time platforms, data flows and the operational demands of financial firms.</p><p>That experience informs a practical approach: understand the system and the people around it, make the important trade-offs clear, and focus effort where it will make a useful difference.</p><p>Pafundi Labs brings that approach to advisory work, engineering and automation. Clients work directly with Antonio, from the initial discussion through the agreed engagement.</p>${textLink('Antonio’s background on LinkedIn', site.founderLinkedIn)}<div class="expertise" aria-label="Areas of experience"><span>Python</span><span>kdb+</span><span>C++</span><span>Real-time platforms</span><span>AI tooling</span></div></div></section>
    <section class="wrap section-space">
      ${sectionHeading('', 'How Antonio works')}
      ${informationCards([
        { title: 'Understand the system', text: 'Existing systems usually have a history and a reason. Antonio looks at both before recommending a replacement.' },
        { title: 'Make the trade-offs visible', text: 'Antonio compares cost, delivery time, operational risk and maintainability so the choices are clear.' },
        { title: 'Make the next step clear', text: 'The outcome may be a clear decision, an actionable roadmap or a working improvement.' },
      ])}
    </section>
    ${contactBand()}`,
};
