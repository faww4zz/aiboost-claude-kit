import type { Dept, TeamMember } from '@/types'

/* Mock org for Boost HQ: PetronOne Logistics, a fictional 240-person
   Malaysian company, showing the 24-person pilot cohort. */

export const ORG = {
  name: 'PetronOne Logistics',
  seats: 240,
  cohort: 'Pilot cohort · Q3 2026',
} as const

const M = (
  id: string,
  name: string,
  role: string,
  dept: Dept,
  score: number,
  streak: number,
  lessonsDone: number,
  useCasesShared: number,
  lastActive: string,
): TeamMember => ({ id, name, role, dept, score, streak, lessonsDone, useCasesShared, lastActive })

export const TEAM: TeamMember[] = [
  M('t1', 'Nurul Huda', 'Head of People', 'HR', 78, 21, 24, 5, '1h ago'),
  M('t2', 'Marcus Tan', 'Growth Lead', 'Marketing', 84, 34, 27, 7, '20m ago'),
  M('t3', 'Aisyah Rahman', 'Finance Manager', 'Finance', 71, 12, 19, 3, '3h ago'),
  M('t4', 'Daniel Wong', 'Ops Supervisor', 'Operations', 66, 9, 17, 2, '1d ago'),
  M('t5', 'Priya Nair', 'Talent Partner', 'HR', 58, 6, 12, 1, '2h ago'),
  M('t6', 'Hafiz Ismail', 'Account Executive', 'Sales', 52, 4, 11, 1, '5h ago'),
  M('t7', 'Chen Wei Ling', 'Content Strategist', 'Marketing', 63, 11, 15, 2, '30m ago'),
  M('t8', 'Ravi Kumar', 'Backend Engineer', 'Engineering', 74, 16, 18, 4, '2d ago'),
  M('t9', 'Siti Aminah', 'AP Executive', 'Finance', 44, 3, 8, 0, '1d ago'),
  M('t10', 'Jason Lim', 'Sales Manager', 'Sales', 61, 8, 14, 2, '4h ago'),
  M('t11', 'Farah Zainal', 'Brand Designer', 'Marketing', 49, 2, 9, 1, '6h ago'),
  M('t12', 'Kavitha Pillai', 'HR Executive', 'HR', 38, 1, 6, 0, '3d ago'),
  M('t13', 'Adam Ng', 'Fleet Analyst', 'Operations', 57, 7, 13, 1, '1h ago'),
  M('t14', 'Zulkifli Hassan', 'Warehouse Lead', 'Operations', 31, 0, 4, 0, '5d ago'),
  M('t15', 'Grace Foo', 'FP&A Analyst', 'Finance', 69, 14, 16, 2, '45m ago'),
  M('t16', 'Syafiq Roslan', 'SDR', 'Sales', 42, 2, 7, 0, '2d ago'),
  M('t17', 'Mei Yen Chong', 'Frontend Engineer', 'Engineering', 81, 25, 22, 5, '10m ago'),
  M('t18', 'Arjun Menon', 'Data Engineer', 'Engineering', 76, 18, 20, 3, '1h ago'),
  M('t19', 'Liyana Mohd', 'Customer Success', 'Operations', 54, 5, 10, 1, '2h ago'),
  M('t20', 'Bryan Yeoh', 'Performance Marketer', 'Marketing', 72, 13, 17, 3, '4h ago'),
  M('t21', 'Tan Sri Musa', 'COO', 'Leadership', 47, 3, 8, 1, '1d ago'),
  M('t22', 'Elaine Koh', 'CFO', 'Leadership', 55, 6, 11, 1, '7h ago'),
  M('t23', 'Harith Iqbal', 'Recruiter', 'HR', 35, 1, 5, 0, '4d ago'),
  M('t24', 'Vanessa Raj', 'Legal Counsel', 'Leadership', 29, 0, 3, 0, '6d ago'),
]

/* Weekly active coaching minutes across the cohort, last 12 weeks. */
export const WEEKLY_ACTIVE: { week: string; minutes: number; activePct: number }[] = [
  { week: 'W1', minutes: 310, activePct: 22 },
  { week: 'W2', minutes: 420, activePct: 29 },
  { week: 'W3', minutes: 505, activePct: 33 },
  { week: 'W4', minutes: 470, activePct: 31 },
  { week: 'W5', minutes: 610, activePct: 38 },
  { week: 'W6', minutes: 720, activePct: 44 },
  { week: 'W7', minutes: 685, activePct: 42 },
  { week: 'W8', minutes: 790, activePct: 49 },
  { week: 'W9', minutes: 880, activePct: 54 },
  { week: 'W10', minutes: 940, activePct: 58 },
  { week: 'W11', minutes: 1010, activePct: 63 },
  { week: 'W12', minutes: 1120, activePct: 67 },
]

/* Org fitness distribution over time (share per level, sums to 1). */
export const ORG_DIST_TREND: { month: string; observer: number; explorer: number; operator: number; architect: number; multiplier: number }[] = [
  { month: 'Jun', observer: 0.38, explorer: 0.45, operator: 0.14, architect: 0.03, multiplier: 0 },
  { month: 'Jul', observer: 0.27, explorer: 0.48, operator: 0.2, architect: 0.04, multiplier: 0.01 },
  { month: 'Aug', observer: 0.17, explorer: 0.46, operator: 0.28, architect: 0.07, multiplier: 0.02 },
]

/* — CFO-grade sample telemetry for Boost HQ —
   License utilization of the AI stack the org already pays for, and the
   verified-wins ledger. Sample data shaped like the production rollup. */

export const AI_STACK = [
  { tool: 'Microsoft Copilot', seatsPaid: 240, weeklyActive: 98, monthlyCostRM: 30, sinceBaseline: +14 },
  { tool: 'ChatGPT Team', seatsPaid: 60, weeklyActive: 41, monthlyCostRM: 118, sinceBaseline: +11 },
  { tool: 'Claude Team', seatsPaid: 40, weeklyActive: 29, monthlyCostRM: 130, sinceBaseline: +9 },
] as const

export function stackWaste(): { dormantSeats: number; wasteRMMonth: number } {
  let dormantSeats = 0
  let wasteRMMonth = 0
  for (const t of AI_STACK) {
    const dormant = t.seatsPaid - t.weeklyActive
    dormantSeats += dormant
    wasteRMMonth += dormant * t.monthlyCostRM
  }
  return { dormantSeats, wasteRMMonth }
}

/* Verified application wins across the cohort (Success Case Method rollup):
   count, hours returned, and the month's exemplar profiles. */
export const ORG_WINS = {
  verified: 61,
  claimed: 89,
  hoursPerMonth: 214, // verified minutes/week × adopters, monthly
  loadedHourlyRM: 55, // configurable in production
  applicationRate: 0.63, // share of cohort with ≥1 verified win in 30 days
  zeroApplication: 6, // people with no application yet
  topBlocker: 'No manager time to confirm wins',
  profiles: [
    { name: 'Grace Foo', task: 'Month-end variance commentary', minutesSavedPerWeek: 90, confirmed: true, artifact: 'Commentary pack, 12 pages' },
    { name: 'Daniel Wong', task: 'Weekly ops report', minutesSavedPerWeek: 75, confirmed: true, artifact: 'Report in team format' },
    { name: 'Nurul Huda', task: 'CV screening summaries', minutesSavedPerWeek: 120, confirmed: true, artifact: 'Requirements-vs-evidence tables' },
    { name: 'Marcus Tan', task: 'Campaign copy in 3 languages', minutesSavedPerWeek: 90, confirmed: false, artifact: 'Raya campaign set' },
    { name: 'Jason Lim', task: 'Proposal drafts from discovery notes', minutesSavedPerWeek: 150, confirmed: true, artifact: '2-page proposal, client phrasing' },
  ],
} as const

/* This week's department movement (training minutes per person, resets
   Monday): team pride, not individual shame. */
export const WEEK_MOVERS: { dept: Dept; minutesPerPerson: number; delta: number }[] = [
  { dept: 'Finance', minutesPerPerson: 34, delta: +12 },
  { dept: 'Marketing', minutesPerPerson: 31, delta: +4 },
  { dept: 'Engineering', minutesPerPerson: 28, delta: -3 },
  { dept: 'HR', minutesPerPerson: 24, delta: +9 },
  { dept: 'Operations', minutesPerPerson: 19, delta: +6 },
  { dept: 'Sales', minutesPerPerson: 17, delta: -2 },
  { dept: 'Leadership', minutesPerPerson: 12, delta: +3 },
]

export function deptAverages(): { dept: Dept; avg: number; members: number }[] {
  const byDept = new Map<Dept, number[]>()
  for (const m of TEAM) {
    byDept.set(m.dept, [...(byDept.get(m.dept) ?? []), m.score])
  }
  return [...byDept.entries()]
    .map(([dept, scores]) => ({
      dept,
      avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      members: scores.length,
    }))
    .sort((a, b) => b.avg - a.avg)
}
