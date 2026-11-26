import { button, pageIntro } from '../components/ui.mjs';

export default {
  path: '/404.html', title: 'Page not found', noindex: true,
  description: 'This page does not exist. Return to Pafundi Labs.',
  render: () => `${pageIntro({ title: 'Page not found', description: 'The page may have moved. You can return home or browse the services.' })}<div class="wrap section-bottom actions">${button('Back to the homepage', '/')}${button('Explore the services', '/services/', { outline: true })}</div>`,
};
