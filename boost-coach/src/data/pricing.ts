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
    id: 'benchmark',
    name: 'Org Benchmark',
    price: 'RM149',
    per: '/person/year',
    blurb: 'Measure the whole company. Know exactly where every team stands.',
    features: [
      'AI Fitness Check for every employee',
      'Quarterly re-benchmark, movement tracked',
      'Boost HQ: fitness distribution, license utilization, hours returned',
      'Department and role breakdowns',
      'Board-ready quarterly capability report',
    ],
    cta: 'Benchmark my company',
  },
  {
    id: 'champions',
    name: 'Champions',
    price: 'RM2,900',
    per: '/seat/year',
    blurb: 'The full coach for your champion cohort. HRD Corp claimable, we file the paperwork.',
    features: [
      'Everything in Org Benchmark',
      'Unlimited coaching with Aida, daily reps on real work',
      'All programs, spaced reviews, and certifications',
      'Win log with manager confirmation',
      'Two instructor-led days with AIBC trainers, levy-structured',
    ],
    cta: 'Build my champion cohort',
    highlight: true,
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
    q: 'Why not just let everyone use ChatGPT or Copilot directly?',
    a: "You should. We train your people on those exact tools, we don't replace them. But the tool can't tell you who in your company can actually use it, and left alone the numbers land the same way everywhere: three-quarters dabbling, about five percent proficient, licenses idle. Boost Coach measures every person, coaches them ten minutes a day on their own work, and shows you the score moving. The tool is the gym. We're the trainer who gets people to show up.",
  },
  {
    q: 'AI models change every few months. Won\'t this go stale?',
    a: "The opposite. The faster models change, the faster static courses and one-off workshops rot, and the more you need a layer that absorbs the change. When the next Claude or GPT ships, AIBC updates the lessons, the recipes, and Aida's coaching. Your team's scores, habits, and use-case library carry over. Look for the \"Updated for\" stamp on every lesson and recipe.",
  },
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
    a: 'The ones you rolled out: ChatGPT, Claude, Copilot, or Gemini. The tools cannot measure your team or build the habit. We do both, and the skills transfer when the tools change.',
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
