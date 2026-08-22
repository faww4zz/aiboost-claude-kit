import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronDown, Compass, Timer } from 'lucide-react'
import { Button, Card, Chip, Eyebrow } from '@/components/ui'
import { useApp } from '@/lib/store'
import { scoreAssessment } from '@/data/assessment'
import { BRAND } from '@/data/site'
import { DEMO_ORG_ID, DEPTS, type Dept, type Profile } from '@/types'
import { cn } from '@/lib/util'
import type { ProfileDraft } from './index'

const INDUSTRIES = [
  'Logistics',
  'Financial services',
  'Retail',
  'Manufacturing',
  'Tech',
  'Media',
  'Public sector',
  'Other',
]

const GOALS = [
  'Write faster',
  'Tame my inbox',
  'Reports and analysis',
  'Automate repeat work',
  'Coach my team',
  'Stay compliant',
]

const TOOLS = ['ChatGPT', 'Claude', 'Copilot', 'Gemini', 'None yet']

/* Plausible mid-Explorer answers for the sample profile: dabbles most days,
   decent instincts, nothing repeatable yet. Scores 38. */
const SAMPLE_ANSWERS: Record<string, number> = {
  q1: 1,
  q2: 1,
  q3: 2,
  q4: 1,
  q5: 1,
  q6: 1,
  q7: 1,
  q8: 1,
}

const inputCls =
  'h-10 w-full rounded-xl bg-card hairline px-3 text-sm text-ink placeholder:text-ink3'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink2">{label}</span>
      {children}
    </label>
  )
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (v: string) => void
  options: readonly string[]
}) {
  return (
    <div className="relative">
      <select
        className={cn(inputCls, 'cursor-pointer appearance-none pr-9')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink3" />
    </div>
  )
}

const REASSURE = [
  {
    icon: CheckCircle2,
    title: 'No wrong answers',
    body: 'Honest beats impressive. The check finds your starting point, nothing else.',
  },
  {
    icon: Timer,
    title: 'Takes 3 minutes',
    body: 'Eight questions, one tap each.',
  },
  {
    icon: Compass,
    title: 'Your coach adapts to the result',
    body: `${BRAND.coachName} starts where you are, not where a syllabus says you should be.`,
  },
]

export default function ProfileStage({
  draft,
  onChange,
  onContinue,
}: {
  draft: ProfileDraft
  onChange: (d: ProfileDraft) => void
  onContinue: () => void
}) {
  const navigate = useNavigate()
  const setProfile = useApp((s) => s.setProfile)
  const setAssessment = useApp((s) => s.setAssessment)

  const set = <K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) =>
    onChange({ ...draft, [key]: value })

  const toggleGoal = (g: string) =>
    set('goals', draft.goals.includes(g) ? draft.goals.filter((x) => x !== g) : [...draft.goals, g])

  const toggleTool = (t: string) => {
    if (t === 'None yet') {
      set('tools', draft.tools.includes(t) ? [] : ['None yet'])
      return
    }
    set(
      'tools',
      draft.tools.includes(t)
        ? draft.tools.filter((x) => x !== t)
        : [...draft.tools.filter((x) => x !== 'None yet'), t],
    )
  }

  const canContinue = draft.name.trim().length > 0 && draft.role.trim().length > 0

  const loadSample = () => {
    const profile: Profile = {
      name: 'Amira Yusof',
      role: 'Marketing Manager',
      dept: 'Marketing',
      industry: 'Logistics',
      goals: ['Write faster', 'Reports and analysis'],
      tools: ['ChatGPT'],
      orgId: DEMO_ORG_ID,
      createdAt: Date.now(),
    }
    setProfile(profile)
    setAssessment(scoreAssessment(SAMPLE_ANSWERS))
    navigate('/app')
  }

  return (
    <div className="mx-auto w-full max-w-6xl animate-fadein px-5 py-8 lg:px-8 lg:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left: what happens next */}
        <div className="lg:pt-4">
          <Eyebrow accent>The AI Fitness Check</Eyebrow>
          <h1 className="display mt-3 text-[30px] leading-tight lg:text-[38px]">
            First, the 3-minute check-up
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink2 lg:text-[15.5px]">
            Eight questions about how you actually work with AI today. Answer honestly and you get
            an AI Fitness Score out of 100, plus one of five levels from Observer to Multiplier.
          </p>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink2 lg:text-[15.5px]">
            Then {BRAND.coachName}, your coach, turns the result into a plan built for your role:
            which skills to train first, and which use cases pay off fastest.
          </p>

          <ul className="mt-8 space-y-5">
            {REASSURE.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ink3" />
                <div>
                  <div className="text-sm font-semibold text-ink">{title}</div>
                  <div className="mt-0.5 max-w-md text-[13.5px] leading-relaxed text-ink2">{body}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: profile form */}
        <div>
          <Card className="p-6">
            <div className="text-[15px] font-semibold text-ink">About you</div>
            <p className="mt-1 text-[13px] text-ink2">{BRAND.coachName} shapes your plan around this.</p>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    className={inputCls}
                    value={draft.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Adam Tan"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Job title">
                  <input
                    className={inputCls}
                    value={draft.role}
                    onChange={(e) => set('role', e.target.value)}
                    placeholder="Ops team lead"
                    autoComplete="organization-title"
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Department">
                  <Select value={draft.dept} onChange={(v) => set('dept', v as Dept)} options={DEPTS} />
                </Field>
                <Field label="Industry">
                  <Select value={draft.industry} onChange={(v) => set('industry', v)} options={INDUSTRIES} />
                </Field>
              </div>

              <div>
                <div className="mb-1.5 text-[13px] font-medium text-ink2">
                  What do you want AI to do for you?
                </div>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map((g) => (
                    <Chip key={g} active={draft.goals.includes(g)} onClick={() => toggleGoal(g)}>
                      {g}
                    </Chip>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-[13px] font-medium text-ink2">Tools you already touch</div>
                <div className="flex flex-wrap gap-2">
                  {TOOLS.map((t) => (
                    <Chip key={t} active={draft.tools.includes(t)} onClick={() => toggleTool(t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </div>

              <Button
                variant="accent"
                size="lg"
                className="w-full"
                disabled={!canContinue}
                onClick={onContinue}
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>

          <button
            type="button"
            onClick={loadSample}
            className="mx-auto mt-4 block text-[13px] font-medium text-ink2 underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            Just exploring? Load a sample profile
          </button>
        </div>
      </div>
    </div>
  )
}
