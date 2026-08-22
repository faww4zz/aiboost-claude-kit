import { Link, useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Flame,
  Gauge,
  GraduationCap,
  Users,
} from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CoachDot,
  EmptyState,
  Eyebrow,
  LevelBadge,
  ProgressBar,
  Stat,
} from '@/components/ui'
import { ScoreDial } from '@/components/charts'
import { useApp, useLevel, useProgressPct, useScore, useStreak } from '@/lib/store'
import { allLessonIds, findLesson } from '@/data/programs'
import { USECASES } from '@/data/usecases'
import { TEAM } from '@/data/team'
import { nextLevel } from '@/data/levels'
import { TESTING_NOTICE } from '@/data/site'
import { clamp, fmtMinutes } from '@/lib/util'
import type { Dept, LevelId } from '@/types'

/* One coaching line per level. Short, concrete, no fluff. */
const COACH_LINES: Record<LevelId, string> = {
  observer: 'Off the sideline today: one short lesson, then one question for Aida.',
  explorer: 'Make it stick this week: one lesson a day, used on real work the same day.',
  operator: 'Daily reps this week: one lesson, one real task with Aida.',
  architect: 'Builder week: ship one workflow and hand it to a teammate.',
  multiplier: 'You set the pace. Share one use case and coach one teammate this week.',
}

/* Two starter questions for Aida, tuned to the user's department. */
const DEPT_QUESTIONS: Record<Dept, [string, string]> = {
  Marketing: [
    'Turn three bullet points into a campaign brief',
    'Which content tasks should AI take first?',
  ],
  Sales: [
    'Draft a follow-up that revives a stalled deal',
    'Prep me for tomorrow’s discovery call in 10 minutes',
  ],
  HR: [
    'Screen 40 CVs without losing the careful part',
    'Draft a policy update people will actually read',
  ],
  Finance: [
    'Turn a messy export into a clean summary table',
    'Where does AI fit in month-end close?',
  ],
  Operations: [
    'Get my weekly report down to 15 minutes',
    'Which of my tasks should AI take first?',
  ],
  Engineering: [
    'Write a reusable prompt for code review notes',
    'Where do agents fit in my sprint work?',
  ],
  Leadership: [
    'What should my team automate first?',
    'How do I get 80% of my people using AI daily?',
  ],
}

const fadeDelay = (i: number) => ({ animationDelay: `${i * 70}ms` })

interface PlanItem {
  key: string
  to: string
  done: boolean
  title: string
  meta: string
}

function PlanRow({ item }: { item: PlanItem }) {
  return (
    <Link
      to={item.to}
      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
    >
      {item.done ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-good" />
      ) : (
        <Circle className="h-5 w-5 shrink-0 text-ink3" />
      )}
      <div className="min-w-0 flex-1">
        <div className={item.done ? 'truncate text-[14px] font-semibold text-ink3' : 'truncate text-[14px] font-semibold text-ink'}>
          {item.title}
        </div>
        <div className="mt-0.5 truncate text-[12.5px] text-ink3">{item.meta}</div>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-ink3" />
    </Link>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const profile = useApp((s) => s.profile)
  const assessment = useApp((s) => s.assessment)
  const completedLessons = useApp((s) => s.completedLessons)
  const practiceMessages = useApp((s) => s.chat.practice)
  const customUseCaseCount = useApp((s) => s.customUseCases.length)
  const score = useScore()
  const level = useLevel()
  const progressPct = useProgressPct()
  const streak = useStreak()

  const firstName = (profile?.name ?? 'there').trim().split(/\s+/)[0]
  const dept: Dept = profile?.dept ?? 'Operations'

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const dateLine = new Date().toLocaleDateString('en-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  /* Next unfinished lesson */
  const lessonIds = allLessonIds()
  const totalLessons = lessonIds.length
  const lessonsDone = Math.min(completedLessons.length, totalLessons)
  const nextLessonId = lessonIds.find((id) => !completedLessons.includes(id))
  const nextUp = nextLessonId ? findLesson(nextLessonId) : undefined
  const nextModuleTitle = nextUp
    ? nextUp.program.modules.find((m) => m.id === nextUp.moduleId)?.title ?? nextUp.program.title
    : ''

  /* Today's plan */
  const practiceDone = practiceMessages.some((m) => m.role === 'user')
  const pickDone = customUseCaseCount > 0
  const plan: PlanItem[] = [
    nextUp
      ? {
          key: 'lesson',
          to: `/app/skills/${nextUp.lesson.id}`,
          done: false,
          title: nextUp.lesson.title,
          meta: `${fmtMinutes(nextUp.lesson.minutes)} · ${nextModuleTitle}`,
        }
      : { key: 'lesson', to: '/app/skills', done: true, title: 'All lessons complete', meta: 'Skills library' },
    {
      key: 'practice',
      to: '/app/coach',
      done: practiceDone,
      title: 'Practice one real prompt with Aida',
      meta: 'Coach · practice mode',
    },
    {
      key: 'usecase',
      to: '/app/usecases',
      done: pickDone,
      title: `Pick one use case for ${dept}`,
      meta: 'Use Case Studio',
    },
  ]
  const planDone = plan.filter((p) => p.done).length

  /* Level progression */
  const next = nextLevel(level.id)
  const toNextPct = next
    ? clamp(((score - level.band[0]) / Math.max(1, next.band[0] - level.band[0])) * 100, 0, 100)
    : 100

  /* Team-shared use cases, own department first */
  const teamPicks = USECASES.filter((u) => u.sharedBy)
    .sort((a, b) => Number(b.dept === dept) - Number(a.dept === dept))
    .slice(0, 2)
  const roleOf = (name?: string) => TEAM.find((t) => t.name === name)?.role

  const questions = DEPT_QUESTIONS[dept]

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-8 lg:py-10">
      {/* Missing-assessment guard */}
      {!assessment && (
        <Card className="mb-6 flex animate-fadeup flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accentsoft p-2.5 text-accentink">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[14px] font-semibold text-ink">Your AI Fitness Score is missing</div>
              <div className="text-[12.5px] text-ink2">Take the 3 minute check to get your level and a plan that fits.</div>
            </div>
          </div>
          <Button variant="accent" size="sm" className="shrink-0" onClick={() => navigate('/start')}>
            Take the Fitness Check
          </Button>
        </Card>
      )}

      {/* Header */}
      <div className="flex animate-fadeup items-end justify-between gap-4">
        <div className="min-w-0">
          <Eyebrow accent>{dateLine}</Eyebrow>
          <h1 className="display mt-2 text-[26px] leading-tight lg:text-[32px]">
            {greeting}, {firstName}
          </h1>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink2">{COACH_LINES[level.id]}</p>
        </div>
        <div className="hidden shrink-0 pb-1 md:block">
          <LevelBadge levelName={level.name} score={score} />
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Today's plan */}
          <Card className="animate-fadeup p-5" style={fadeDelay(1)}>
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[15px] font-bold text-ink">Today&rsquo;s plan</h2>
              <span className="text-[12.5px] font-medium text-ink3">
                <span className="tnum">{planDone} of 3</span> done
              </span>
            </div>
            <div className="mt-2 space-y-1">
              {plan.map((item) => (
                <PlanRow key={item.key} item={item} />
              ))}
            </div>
          </Card>

          {/* Continue learning */}
          <Card className="animate-fadeup p-5" style={fadeDelay(2)}>
            <h2 className="px-1 text-[15px] font-bold text-ink">Continue learning</h2>
            {nextUp ? (
              <div className="mt-3 px-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{nextUp.program.title}</Badge>
                  <span className="text-[12.5px] text-ink3">{nextModuleTitle}</span>
                </div>
                <h3 className="display mt-3 text-[19px] leading-snug text-ink">{nextUp.lesson.title}</h3>
                <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink2">{nextUp.lesson.summary}</p>
                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <ProgressBar value={progressPct} />
                    <div className="mt-1.5 text-[12px] text-ink3">
                      <span className="tnum">
                        {lessonsDone} of {totalLessons}
                      </span>{' '}
                      lessons
                    </div>
                  </div>
                  <Button className="shrink-0" onClick={() => navigate(`/app/skills/${nextUp.lesson.id}`)}>
                    Resume
                  </Button>
                </div>
              </div>
            ) : (
              <EmptyState
                className="mt-3"
                icon={<GraduationCap className="h-6 w-6" />}
                title="Library complete"
                body={`All ${totalLessons} lessons done. Ask Aida what to take on next.`}
                action={
                  <Button variant="outline" size="sm" onClick={() => navigate('/app/coach')}>
                    Talk to Aida
                  </Button>
                }
              />
            )}
          </Card>

          {/* From your team */}
          <Card className="animate-fadeup p-5" style={fadeDelay(3)}>
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[15px] font-bold text-ink">From your team</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/app/usecases')}>
                See all
              </Button>
            </div>
            <div className="mt-2 space-y-1">
              {teamPicks.map((u) => {
                const role = roleOf(u.sharedBy)
                return (
                  <Link
                    key={u.id}
                    to="/app/usecases"
                    className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                  >
                    <Avatar name={u.sharedBy ?? ''} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[14px] font-semibold text-ink">{u.title}</div>
                      <div className="truncate text-[12.5px] text-ink3">
                        shared by {u.sharedBy}
                        {role ? ` · ${role}` : ''}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <Badge className="tnum">{u.minutesSavedPerWeek} min/week</Badge>
                      <span className="inline-flex items-center gap-1 text-[12.5px] text-ink3">
                        <Users className="h-3.5 w-3.5" />
                        <span className="tnum">{u.adopters ?? 0}</span>
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Score */}
          <Card className="animate-fadeup p-6 text-center" style={fadeDelay(2)}>
            <Eyebrow className="mb-4">AI Fitness Score</Eyebrow>
            <div className="flex justify-center">
              <ScoreDial score={score} label={level.name} size={190} />
            </div>
            {next ? (
              <div className="mt-5">
                <div className="text-[13px] text-ink2">
                  Next: <span className="font-semibold text-ink">{next.name}</span> at{' '}
                  <span className="tnum font-semibold text-ink">{next.band[0]}</span>
                </div>
                <ProgressBar className="mt-2" tone="accent" value={toNextPct} />
              </div>
            ) : (
              <div className="mt-5 text-[13px] text-ink2">Top of the ladder.</div>
            )}
            <Button variant="outline" size="sm" className="mt-5" onClick={() => navigate('/start')}>
              {assessment ? 'Retake the check' : 'Take the check'}
            </Button>
          </Card>

          {/* Streak */}
          <Card className="flex animate-fadeup items-center gap-4 p-5" style={fadeDelay(3)}>
            <div className="shrink-0 rounded-xl bg-accentsoft p-3 text-accentink">
              <Flame className="h-6 w-6" />
            </div>
            <Stat label="Day streak" value={streak} sub="Keep it alive with one lesson today." />
          </Card>

          {/* Ask Aida */}
          <div className="animate-fadeup rounded-2xl bg-dark p-5 text-paperdark shadow-card" style={fadeDelay(4)}>
            <div className="flex items-center gap-3">
              <CoachDot />
              <div>
                <div className="text-[14.5px] font-bold">Ask Aida</div>
                <div className="text-[12px] text-muteddark">Two good places to start.</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {questions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => navigate('/app/coach')}
                  className="w-full rounded-xl bg-darkcard p-3 text-left text-[13.5px] leading-snug text-paperdark transition-colors hover:bg-[#2a251f]"
                >
                  {q}
                </button>
              ))}
            </div>
            <p className="mt-4 text-[11.5px] leading-relaxed text-muteddark">{TESTING_NOTICE}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
