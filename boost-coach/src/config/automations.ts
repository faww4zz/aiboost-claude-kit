/* ————— Production automations registry —————
   One canonical list of every background job Boost Coach runs in
   production. Convention borrowed from the Shiney client-system template:
   each slug maps to a folder in the backend worker
   (boost-coach_backend/src/automations/<slug>/) with a mirrored Zod schema
   on each side, both sides sharing one Trigger.dev project
   (TRIGGER_PROJECT_REF + TRIGGER_SECRET_KEY must match).

   In the testing build nothing executes from here: the Settings page reads
   this registry so the production surface is visible in the demo, and
   docs/PRODUCTION.md carries the full architecture. */

/* Runtime split (see docs/PRODUCTION.md): latency-sensitive, per-turn work
   runs as plain streaming API routes calling the provider directly;
   scheduled and retry-needing work runs as Trigger.dev v4 tasks. Chat never
   pays a queue hop. */
export type AutomationRuntime = 'api-route' | 'trigger.dev'

export interface AutomationDef {
  slug: string
  title: string
  what: string
  runtime: AutomationRuntime
  trigger: { kind: 'on-demand' } | { kind: 'scheduled'; cron: string } | { kind: 'event'; on: string }
  status: 'planned' | 'live'
}

export const AUTOMATIONS: AutomationDef[] = [
  {
    slug: 'coach-reply',
    title: 'Coach reply generation',
    what: "Streams Aida's replies from Claude, tuned to role, level, and mode.",
    runtime: 'api-route',
    trigger: { kind: 'on-demand' },
    status: 'planned',
  },
  {
    slug: 'assessment-scoring',
    title: 'Fitness Check scoring',
    what: 'Grades the 8-question check into a score and five skill scores.',
    runtime: 'api-route',
    trigger: { kind: 'on-demand' },
    status: 'planned',
  },
  {
    slug: 'practice-rubric',
    title: 'Practice prompt grading',
    what: 'Model-graded rubric replacing the local heuristic in Practice mode.',
    runtime: 'api-route',
    trigger: { kind: 'on-demand' },
    status: 'planned',
  },
  {
    slug: 'weekly-plan-build',
    title: 'Weekly coaching plan',
    what: "Rebuilds each person's plan from profile, score, and progress.",
    runtime: 'trigger.dev',
    trigger: { kind: 'scheduled', cron: '0 0 * * 1' },
    status: 'planned',
  },
  {
    slug: 'hq-nightly-rollup',
    title: 'HQ nightly rollup',
    what: 'Aggregates org fitness, adoption, and leaderboards per orgId.',
    runtime: 'trigger.dev',
    trigger: { kind: 'scheduled', cron: '0 2 * * *' },
    status: 'planned',
  },
  {
    slug: 'weekly-admin-digest',
    title: 'Weekly admin digest',
    what: 'Emails HQ admins the adoption trend, movers, and stalled people.',
    runtime: 'trigger.dev',
    trigger: { kind: 'scheduled', cron: '0 8 * * 1' },
    status: 'planned',
  },
  {
    slug: 'cert-issuance',
    title: 'Certificate issuance',
    what: 'Detects newly earned certs, generates the PDF, notifies the person.',
    runtime: 'trigger.dev',
    trigger: { kind: 'event', on: 'earned-flip' },
    status: 'planned',
  },
]

export function triggerLabel(t: AutomationDef['trigger']): string {
  if (t.kind === 'on-demand') return 'On demand'
  if (t.kind === 'event') return `On event: ${t.on}`
  return `Cron ${t.cron}`
}
