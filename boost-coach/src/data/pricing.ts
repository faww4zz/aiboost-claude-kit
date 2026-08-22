import type { Faq, PricingTier, Testimonial } from '@/types'

/* Marketing data. Shapes, ids, and prices are frozen. */

export const TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'Free',
    per: '',
    blurb: 'See your AI Fitness Score and start the habit.',
    features: ['AI Fitness Check and level', '3 coach sessions with Aida a month', 'First module of AI Foundations', 'Use case library, read only'],
    cta: 'Take the Fitness Check',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'RM119',
    per: '/month',
    blurb: 'The full coach, for one professional who wants the jump.',
    features: [
      'Unlimited coaching with Aida',
      'All 3 programs and every certification',
      'Practice mode with prompt scoring',
      'Build and save your own use cases',
      'Progress tracking against the workforce benchmark',
    ],
    cta: 'Start Pro',
    highlight: true,
  },
  {
    id: 'teams',
    name: 'Teams',
    price: 'RM2,900',
    per: '/seat/year',
    blurb: 'For teams up to 100. HRD Corp claimable.',
    features: [
      'Everything in Pro, every seat',
      'Boost HQ adoption dashboard',
      'Shared team use case library',
      'Quarterly live workshop with AIBC trainers',
      'Rollout playbook and AI policy template',
    ],
    cta: 'Talk to us',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    per: '',
    blurb: 'For 100+ seats: your curriculum, your LLM, your policy.',
    features: [
      'Coach tuned to your AI policy and approved tools',
      'SSO and admin controls',
      'Department benchmarks and exec reporting',
      'Dedicated programme manager',
    ],
    cta: 'Book a demo',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'We put 60 people through in a quarter. The difference was daily coaching, not another webinar: our ops team now runs 14 shared use cases and Friday reporting takes half the time.',
    name: 'Sarah Lim',
    title: 'Chief Operating Officer',
    company: 'Kestrel Logistics',
  },
  {
    quote: 'The Fitness Check told us what no survey could: 70% of our managers were Explorers who thought they were Operators. Six months later, half of them actually are.',
    name: 'Amir Hakim',
    title: 'Head of L&D',
    company: 'MYT Financial Group',
  },
  {
    quote: 'I was the person who "didn\'t need AI". Aida got me from zero to running my month-end commentary on it in three weeks.',
    name: 'Grace Foo',
    title: 'FP&A Analyst',
    company: 'PetronOne Logistics',
  },
]

export const FAQS: Faq[] = [
  {
    q: 'Is this another course library?',
    a: 'No. Courses are in there, but the product is a coach: it knows your role and level, gives you a plan, and trains you on your real work. Watching videos never made anyone an Operator.',
  },
  {
    q: 'How fast do people actually improve?',
    a: 'Ten minutes a day, most days. Explorers who keep a streak typically re-test 10 to 15 points higher within 8 weeks, and the jump to Operator is 2 or 3 use cases running weekly. Boost HQ shows the distribution moving by month two.',
  },
  {
    q: 'Is it HRD Corp claimable?',
    a: 'Team plans are structured to be claimable under HRD Corp, and we handle the paperwork with you. Ask us about your specific levy situation.',
  },
  {
    q: 'Which AI tools does it cover?',
    a: "The skills transfer across ChatGPT, Claude, Copilot, and Gemini. Enterprise plans tune the coach and the use case library to the tools you've actually rolled out.",
  },
  {
    q: 'How is progress measured?',
    a: 'Everyone gets an AI Fitness Score from 0 to 100 across five skills, re-checked as they train. Boost HQ shows the distribution by team, so L&D reports movement, not attendance.',
  },
  {
    q: 'What about our data?',
    a: 'Responsible use is a core module, not a footnote. Enterprise deployments run on your approved LLM with your policy built into the coach.',
  },
]
