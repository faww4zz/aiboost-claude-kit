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

/* Freshness stamps: which model release the content was last revised for.
   AIBC maintains these as models update; this is the visible proof that the
   coach absorbs model change instead of going stale. Keyed by lesson id or
   use case id; content without a stamp shows nothing. */
export const UPDATED_FOR: Record<string, string> = {
  'four-part-prompt': 'GPT-5.2 & Claude Opus 5 · Aug 2026',
  'iterate-not-retype': 'GPT-5.2 & Claude Opus 5 · Aug 2026',
  'responsible-ai': 'PDPA guidance · Jul 2026',
  'first-agent-task': 'Claude Opus 5 agents · Aug 2026',
  'uc-weekly-report': 'Claude Opus 5 · Aug 2026',
  'uc-jd-screening': 'Claude Opus 5 · Aug 2026',
  'uc-meeting-brief': 'GPT-5.2 · Aug 2026',
  'uc-festive-campaign': 'Gemini 3 Pro · Jul 2026',
  'uc-proposal-draft': 'GPT-5.2 · Aug 2026',
}

/* What changed in AI this month: the Home digest card that shows the
   product tracking model change for the user. Rotates monthly in
   production, static sample here. */
export const AI_THIS_MONTH = {
  month: 'August 2026',
  items: [
    { title: 'Claude Opus 5 ships longer agent runs', note: 'Your "first agent task" lesson and 3 recipes re-tested and updated.' },
    { title: 'Copilot adds meeting recap agents', note: 'The pre-meeting brief recipe now has a Copilot variant.' },
    { title: 'GPT-5.2 changes file handling', note: 'Two data-analysis recipes updated; re-run them once this week.' },
  ],
} as const
