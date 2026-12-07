export const SITE_META = {
  brand: 'Kiran Adep',
  role: 'Freelance Full-Stack & Digital Systems Studio',
  status: 'Available for work',
  email: 'kiran221202adep@gmail.com',
  location: 'Solapur & Pune, India',
  timezone: 'Asia/Kolkata',
  github: 'https://github.com/kiranadep',
};

export const HERO_CONTENT = {
  eyebrow: 'Studio · Moving businesses from paperwork to digital',
  headlineBefore: 'Websites and',
  headlineHighlight: 'systems',
  headlineAfter: 'that run the business',
  subhead:
    'I help businesses replace manual paperwork and registers with fast websites, digital dashboards, and automated client workflows.',
  primaryCta: 'Start a project',
  secondaryCta: 'See client work',
  trustChips: ['<1s load', '95+ Lighthouse', 'Paperwork to digital'],
};

export const MARQUEE_ITEMS = [
  'React 18',
  'Next.js',
  'Django REST',
  'PostgreSQL',
  'Paperless Workflows',
  'Telegram Bots',
  'Conversion Websites',
  'Digital Dashboards',
  'Google Sheets Sync',
  'Vercel Edge',
];

export const IMPACT_METRICS = [
  { value: '<1s', label: 'First load on Vercel' },
  { value: '95+', label: 'Lighthouse target' },
  { value: '70%', label: 'Less manual paperwork' },
  { value: '24h', label: 'Direct response' },
];

export const CASE_STUDIES = [
  {
    id: 'goodlife',
    title: 'The GoodLife Fitness Club & Gym',
    client: '2-Branch Gym · Solapur',
    date: 'Nov 2025',
    metric: '2 Branches',
    metricLabel: 'Paper registers digitized',
    problem:
      'Staff tracked two gym branches on paper registers, missing membership renewals and losing walk-in enquiries.',
    solution:
      'Built a React + Tailwind website with QR onboarding, auto-synced multi-branch member records, and a Telegram bot for 1-tap owner approvals and 5:00 AM expiry alerts.',
    result:
      'Replaced daily paperwork with instant digital approvals, live weight-progress tracking, and 1-tap WhatsApp renewal reminders.',
    technologies: ['React', 'Google Apps Script', 'Telegram Bot', 'Google Sheets', 'Tailwind CSS'],
    liveLink: 'https://thegoodlife-rosy.vercel.app/',
    imageUrl: '/images/goodlife.jpg',
  },
  {
    id: 'f7-digital',
    title: 'F7 Digital Hub',
    client: 'Video Growth Agency',
    date: 'Nov 2024',
    metric: '1.2M+',
    metricLabel: 'Client views showcased',
    problem:
      'Needed an agency storefront that proved video ROI immediately and converted founder traffic into discovery calls.',
    solution:
      'Designed and shipped a dark conversion site with service tiers, an analytics preview card, FAQ accordion, and a consultation booking flow.',
    result:
      'Fast Vercel deployment with clear service positioning and direct consultation capture.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    liveLink: 'https://f7-digital-hub.vercel.app',
    imageUrl: '/images/f7-digital.jpg',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Paperwork & Bottleneck Audit',
    duration: 'Day 1–2',
    detail:
      'We map your manual registers, spreadsheets, or conversion goals and lock a clear digital deliverable list.',
  },
  {
    num: '02',
    title: 'Interface & System Design',
    duration: 'Day 3–5',
    detail:
      'Responsive UI prototype paired with your database, digital records, or API schema so nothing gets rebuilt twice.',
  },
  {
    num: '03',
    title: 'Build, Motion & Automation',
    duration: 'Week 2',
    detail:
      'Clean React frontend, backend endpoints or Apps Script triggers, Telegram/WhatsApp notifications, and speed tuning.',
  },
  {
    num: '04',
    title: 'Launch & Team Handover',
    duration: 'Week 3',
    detail:
      'Production deploy on Vercel/Render, testing across 375px–1440px, and a walkthrough so your team goes paperless effortlessly.',
  },
];
