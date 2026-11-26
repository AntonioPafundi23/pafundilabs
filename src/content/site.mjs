export const site = {
  name: 'Pafundi Labs',
  origin: 'https://pafundilabs.com',
  email: 'antonio@pafundilabs.com',
  founderLinkedIn: 'https://www.linkedin.com/in/antonio-pafundi-143732100/',
  fee: 'US$2,500',
  duration: '3 business days',
  introductoryBookingUrl: 'https://cal.com/antonio-pafundi/pafundi-labs-introductory-call',
  founderBookingUrl: 'https://cal.com/antonio-pafundi/pafundi-labs',
  bookingServiceParam: 'Which-service-are-you-interested-in',
  navigation: [
    { href: '/services/', label: 'Services' },
    { href: '/reviews/', label: 'Reviews' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  audiences: [
    { href: '/financial-services/', label: 'Financial services' },
    { href: '/review/', label: 'For founders' },
  ],
};

export const services = [
  {
    id: 'advisory', number: '01', title: 'Technology & AI advisory',
    short: 'Make well-informed decisions about architecture, investment and AI adoption.',
    description: 'Get an independent view before committing budget, choosing a vendor or setting a technology strategy. Understand the options, what they cost and where to invest first.',
    examples: ['Technology strategy, architecture and investment roadmaps', 'Technical due diligence for transactions and investments', 'Build-versus-buy decisions and vendor selection', 'AI and automation strategy, feasibility and adoption'],
    outcome: 'A decision you can explain. A plan you can act on.',
  },
  {
    id: 'engineering', number: '02', title: 'Platform & technology transformation',
    short: 'Lead changes to the platforms and workflows the business depends on.',
    description: 'Plan and lead the evolution of an existing platform or the move to a new one. Set the target architecture, sequence delivery and manage the operational risks of the transition.',
    examples: ['Trading, research and real-time platform modernisation', 'Data platform migrations and systems integration', 'Automation of business-critical workflows as part of a wider transformation'],
    outcome: 'A platform fit for the next stage, with a practical transition and handover.',
  },
  {
    id: 'leadership', number: '03', title: 'Engineering leadership',
    short: 'Bring senior engineering leadership to a programme or a period of change.',
    description: 'Work directly with Antonio to make architecture and delivery decisions, guide engineering teams and take responsibility for agreed outcomes.',
    examples: ['Fractional or interim technology leadership', 'Engineering leadership for a platform programme or transition', 'Delivery oversight, technical standards and handover to internal teams'],
    outcome: 'Clear technical direction and accountability for delivery.',
  },
];

export const reviews = [
  {
    id: 'technology-ai', number: '01', audience: 'For management teams',
    title: 'Technology & AI Review',
    description: 'For financial firms deciding what to automate, buy, build or leave alone.',
    scope: 'An initial assessment of one agreed business area or technology decision. Recommendations and the 90-day roadmap focus on that scope.',
    inputs: 'A short brief on your priorities, the relevant systems or workflows, and the constraints or decisions to consider.',
    outcomes: ['A prioritised 90-day technology roadmap', 'Your first three recommended investments', 'Build, buy and practical AI recommendations'],
    pdf: '/reviews/technology-ai-review.pdf',
  },
  {
    id: 'trading-platform', number: '02', audience: 'For engineering teams',
    title: 'Real-Time Trading & Python Platform Review',
    description: 'For fintech, trading and quant teams assessing a Python-heavy real-time platform.',
    scope: 'A read-only assessment of an agreed platform area or signal path. Architecture, latency and reliability findings are based on the evidence available for that scope.',
    inputs: 'A system overview, the performance or reliability questions to address, and any relevant diagrams or existing measurements. Production access is unnecessary.',
    outcomes: ['A five-page report with prioritised findings', 'Architecture, latency and failure-mode analysis', 'Engineering quality and developer workflow recommendations'],
    pdf: '/reviews/trading-platform-review.pdf',
  },
];

export const founderOffers = [
  {
    id: 'product-strategy',
    number: '01',
    title: 'Product Strategy & Launch Blueprint',
    // Must match the Cal.com select option value exactly.
    calService: 'Product Strategy & Launch Blueprint',
    question: 'Is this worth building, what should the first version do, and how should I approach it?',
    description: 'For founders with an idea or early prototype who need to decide what to build, buy or leave out, and who should build it, before commissioning development.',
    deliverables: [
      'Product concept assessment and competitor landscape',
      'MVP feature scope and build-versus-buy decisions',
      'Proposed architecture and technology choices',
      'Indicative budget ranges, development phases and launch checklist',
    ],
    price: 'From US$1,500',
    timing: 'Within 10 business days',
  },
  {
    id: 'scaling',
    number: '02',
    title: 'Product & Technology Scaling Assessment',
    calService: 'Product & Technology Scaling Assessment',
    question: 'Can my existing product support the next stage of the business?',
    description: 'For companies with a working product preparing for more customers, deployments, integrations or operational load.',
    deliverables: [
      'Map of the current product and technical capabilities',
      'Bottlenecks, failure risks and scaling scenarios',
      'Target architecture sketches where useful',
      'Investment requirements and an implementation sequence',
    ],
    price: 'From US$2,500',
    timing: 'Within 10 business days',
  },
  {
    id: 'investment-readiness',
    number: '03',
    title: 'Technical Readiness for Fundraising',
    calService: 'Investment Readiness Assessment',
    question: 'Is my product and technology strategy ready for investor scrutiny?',
    description: 'For startups approaching a funding round who want an independent view of technical credibility, risks and the engineering roadmap.',
    deliverables: [
      'Product and technology overview suitable for investor conversations',
      'Technical risk register and evidence gaps',
      'Scalability assessment and development roadmap',
      'Anticipated due-diligence questions and how to address them',
    ],
    price: 'From US$2,500',
    timing: 'Within 10 business days',
  },
  {
    id: 'custom',
    number: '04',
    title: 'Strategic Product & Technology Advisory',
    calService: 'Custom Product & Technology Advisory',
    question: 'I have a specific decision to make. What are my options?',
    description: 'For a focused engineering or product decision that does not fit a standard package. Scope and fee are agreed before work starts.',
    deliverables: [
      'Agreed decision question and evaluation criteria',
      'Comparison of options, costs and risks',
      'A recommended course of action',
      'Written summary you can share with your team or board',
    ],
    price: 'Quoted individually',
    timing: 'Agreed with scope',
    secondary: true,
  },
];

export const barclaysExperience = { title: 'VP at Barclays', detail: 'Led Python engineering across Rates' };

/** Founder Cal.com event with its service selection prefilled. */
export function founderBookingLink(service = 'Not sure yet') {
  const url = new URL(site.founderBookingUrl);
  url.searchParams.set(site.bookingServiceParam, service);
  return url.toString();
}

export const founderProcess = [
  {
    number: '01',
    title: 'Introductory conversation',
    text: 'A complimentary 15-minute call with Antonio to discuss objectives, identify the relevant service and confirm the proposed scope.',
  },
  {
    number: '02',
    title: 'Confirm the engagement',
    text: 'Agree the deliverables, fixed price and terms before work begins.',
  },
  {
    number: '03',
    title: 'Kickoff and assessment',
    text: 'A 45-minute working session to establish context, followed by independent product and technology analysis.',
  },
  {
    number: '04',
    title: 'Report and walkthrough',
    text: 'The written assessment, then a dedicated 60-minute session to discuss the conclusions and answer questions.',
  },
];

export const founderCredibility = [
  barclaysExperience,
  { title: 'Man Group', detail: 'Trading technology experience' },
  { title: 'Production Systems', detail: 'Architecture, engineering leadership and technology modernisation' },
];

export const sectors = [
  { title: 'Investment & wealth firms', text: 'Asset and wealth managers, brokers and investment-focused family offices making decisions about platforms, reporting and data.' },
  { title: 'Trading & quant teams', text: 'Teams building and operating real-time systems, with questions about architecture, reliability, Python engineering and delivery.' },
  { title: 'Banks, lenders & payments', text: 'Teams assessing a defined workflow, integration or technology investment across financial operations.' },
];

export const exampleEngagement = {
  title: 'Modernising a live trading platform',
  introduction: 'How Pafundi Labs could help a trading firm make a major architecture decision and lead the transition.',
  stages: [
    {
      title: 'The situation',
      text: 'A trading firm wants to add strategies, but its research, market data and execution systems are tightly coupled. Leadership needs to decide what to keep, what to replace and how to modernise while trading continues.',
    },
    {
      title: 'The approach',
      text: 'Assess the current architecture and compare modernising in place, replacing components in stages and moving to a new platform. Work with trading, risk and engineering to agree the target architecture, investment and migration sequence.',
    },
    {
      title: 'The outcome',
      text: 'An architecture recommendation and a migration plan leadership can fund. If delivery is part of the engagement, Pafundi Labs can lead the transition alongside the internal team, with parallel validation, cutover criteria and a clear handover.',
    },
  ],
};
