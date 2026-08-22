/* ————— Boost Coach domain model —————
   This file is the frozen contract between the data layer, the mock engine,
   and every page. Do not change shapes without updating all consumers. */

export type Dept =
  | 'Marketing'
  | 'Sales'
  | 'HR'
  | 'Finance'
  | 'Operations'
  | 'Engineering'
  | 'Leadership'

export const DEPTS: Dept[] = ['Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Engineering', 'Leadership']

/* — AI Fitness framework — */

export type LevelId = 'observer' | 'explorer' | 'operator' | 'architect' | 'multiplier'

export interface Level {
  id: LevelId
  name: string
  band: [number, number] // inclusive score band, 0–100
  tagline: string
  description: string
}

export type SkillId = 'prompting' | 'judgment' | 'workflows' | 'agents' | 'multiplying'

export interface Skill {
  id: SkillId
  name: string
  blurb: string
}

/* — People — */

/* Multi-tenancy is baked into the data model from day one: every profile
   belongs to an org. The testing build runs everything under DEMO_ORG_ID;
   production scopes queries, rollups, and digests by orgId. */
export interface Org {
  id: string
  name: string
  domain?: string // verified email domain for enterprise auto-join
}

export const DEMO_ORG_ID = 'demo-org'

export interface Profile {
  name: string
  role: string // job title, free text
  dept: Dept
  industry: string
  goals: string[] // selected goal chips
  tools: string[] // AI tools they already touch
  orgId: string
  createdAt: number
}

export interface AssessmentResult {
  score: number // 0–100
  bySkill: Record<SkillId, number> // 0–100 per skill
  answers: Record<string, number> // questionId → chosen option index
  at: number
}

/* — Assessment — */

export interface AssessmentOption {
  label: string
  points: number // 0–4
}

export interface AssessmentQuestion {
  id: string
  skill: SkillId
  prompt: string
  help?: string
  options: AssessmentOption[] // exactly 4, ordered low → high is NOT required
}

/* — Skills Library (programs → modules → lessons) — */

export interface QuizQuestion {
  prompt: string
  options: string[] // 3–4
  correct: number // index into options
  explain: string
}

export interface LessonStep {
  heading: string
  body: string // plain text, may contain \n\n paragraphs
  tip?: string
  example?: { label: string; content: string } // rendered as a mono block
}

export interface Lesson {
  id: string
  title: string
  minutes: number
  summary: string
  steps: LessonStep[] // 2–4
  exercise: { instruction: string; placeholder: string } // hands-on try-it box
  quiz: QuizQuestion[] // 2–3
}

export interface Module {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
}

export interface Program {
  id: string
  title: string
  level: LevelId // intended audience level
  summary: string
  outcome: string // what you can do after
  modules: Module[]
}

/* — Use Case Studio — */

export interface UseCase {
  id: string
  title: string
  dept: Dept | 'All'
  task: string // the work task it replaces/speeds up
  minutesSavedPerWeek: number
  difficulty: 1 | 2 | 3 // 1 starter, 2 solid, 3 advanced
  tool: string // e.g. 'Claude', 'ChatGPT', 'Copilot', 'Any chat AI'
  description: string
  steps: string[] // 3–5
  promptTemplate: string // multi-line, with [PLACEHOLDERS]
  sharedBy?: string // teammate name if team-shared
  adopters?: number
}

/* — Coach — */

export type CoachMode = 'coach' | 'practice' | 'discover'

export interface CoachCard {
  kind: 'lesson' | 'usecase' | 'score'
  refId?: string // lesson id or use case id
  title: string
  note?: string
}

export interface CoachMessage {
  id: string
  role: 'user' | 'coach'
  text: string
  at: number
  card?: CoachCard
  rating?: 'up' | 'down' // viewer feedback on coach replies; feeds the coach quality stat
}

export interface PracticeRubric {
  clarity: number // 0–5
  context: number
  constraints: number
  format: number
  overall: number // 0–100
  notes: string[] // specific, actionable
  strongerPrompt: string // rewritten version
}

/* — Wins (application evidence: the Success Case Method impact profile) — */

export interface Win {
  id: string
  task: string // the real work task it ran on
  useCaseId?: string // linked library recipe, if any
  tool: string
  minutesSaved: number // per run, user-estimated
  artifactNote?: string // what was produced, one line
  managerStatus: 'private' | 'sent' | 'confirmed' // manager confirmation state
  at: number
}

export interface SavedPrompt {
  id: string
  text: string
  score: number // rubric overall at save time
  strongerText?: string
  at: number
}

/* — Daily loop — */

export interface DayLog {
  reps: number
  kinds: string[] // 'coach' | 'practice' | 'lesson' | 'review' | 'win' | 'usecase'
}

/* — Certifications — */

export interface Certification {
  id: string
  name: string
  requirement: string
  blurb: string
  earned: (state: { score: number; completedLessons: string[]; wins: number }) => boolean
}

/* — Team (Boost HQ) — */

export interface TeamMember {
  id: string
  name: string
  role: string
  dept: Dept
  score: number
  streak: number
  lessonsDone: number
  useCasesShared: number
  lastActive: string // human string, e.g. '2h ago'
}

/* — Marketing — */

export interface PricingTier {
  id: string
  name: string
  price: string // display string, e.g. 'RM119'
  per: string // '/month' | '/seat/year' | ''
  blurb: string
  features: string[]
  cta: string
  highlight?: boolean
}

export interface Testimonial {
  quote: string
  name: string
  title: string
  company: string
}

export interface Faq {
  q: string
  a: string
}
