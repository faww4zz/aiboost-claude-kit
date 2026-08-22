/* Brand constants. Single source of truth for names and claims. */

export const BRAND = {
  company: 'AI Boost Center',
  companyShort: 'AIBC',
  product: 'Boost Coach',
  hq: 'Boost HQ',
  coachName: 'Aida',
  tagline: 'The AI coach for every employee',
  country: 'Malaysia',
  site: 'aiboostcenter.com',
  email: 'hello@aiboostcenter.com',
  claim80: 'Real ROI starts when 80% of your people use AI every working day.',
  founder: 'Fawwaz',
  founderTitle: 'Founder and lead trainer, AI Boost Center',
} as const

export const NAV_MARKETING = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how' },
  { label: 'Fitness levels', href: '#levels' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const

/* Small print shown wherever the simulated engine is visible. */
export const TESTING_NOTICE = 'Testing build. Coach responses are simulated; production connects your API keys in Settings.'
