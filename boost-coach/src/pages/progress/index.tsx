import { useMemo, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Award, Gauge, TrendingUp } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Eyebrow, LevelBadge, ProgressBar, TestingPill } from '@/components/ui'
import { Bars, DistBar, Radar, ScoreDial, SEQ, SERIES, TrendChart } from '@/components/charts'
import { useApp, useCoachQuality, useLevel, useScore, useStreak } from '@/lib/store'
import { SKILLS } from '@/data/skills'
import { BENCHMARK_DIST, LEVELS, nextLevel } from '@/data/levels'
import { CERTS } from '@/data/certs'
import { deptAverages } from '@/data/team'
import { clamp, cn } from '@/lib/util'
import type { SkillId } from '@/types'
import { PromptsRail, WinsSection } from './Wins'

/* Deterministic synthetic series for the testing build. Everything derives
   from live state (score, lessons done), so charts move as you train. */

const ORG_RADAR = [54, 48, 41, 30, 36]
const WOBBLE = [0, 2, -1, 3, 1, 2, 0, 0]
const MINUTES_BASE = [12, 18, 9, 22, 15, 26, 20, 10]

const PROGRAM_FOR: Record<SkillId, string> = {
  prompting: 'AI Foundations',
  judgment: 'AI Foundations',
  workflows: 'AI Operator',
  agents: 'AI Architect',
  multiplying: 'AI Architect',
}

function CardTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
      <h2 className="text-[15px] font-bold text-ink">{children}</h2>
      {right}
    </div>
  )
}

function SkillsLink({ children }: { children: ReactNode }) {
  return (
    <Link to="/app/skills" className="font-semibold text-accentink underline-offset-2 hover:underline">
      {children}
    </Link>
  )
}

export default function ProgressPage() {
  const navigate = useNavigate()
  const profile = useApp((s) => s.profile)
  const assessment = useApp((s) => s.assessment)
  const completedLessons = useApp((s) => s.completedLessons)
  const score = useScore()
  const level = useLevel()
  const streak = useStreak()
  const quality = useCoachQuality()
  const winCount = useApp((s) => s.wins.length)

  const done = completedLessons.length
  const gained = Math.round(done * 1.5)
  const next = nextLevel(level.id)
  const pctToNext = next ? clamp(((score - level.band[0]) / (next.band[0] - level.band[0])) * 100, 0, 100) : 100

  /* Radar: your five skills vs the org outline. */
  const skillAxes = SKILLS.map((s) => ({
    label: s.name,
    value: clamp(Math.round(assessment?.bySkill[s.id] ?? 0), 0, 100),
  }))
  const lowest = useMemo(() => {
    const rows = SKILLS.map((s) => ({ id: s.id, name: s.name, value: assessment?.bySkill[s.id] ?? 0 }))
    return [...rows].sort((a, b) => a.value - b.value).slice(0, 2)
  }, [assessment])
  const [lowA, lowB] = lowest
  const progA = PROGRAM_FOR[lowA.id]
  const progB = PROGRAM_FOR[lowB.id]

  /* Trajectory: 8 weeks, ends exactly at the current score. */
  const trajectory = useMemo(() => {
    const start = Math.max(5, score - 14 - done)
    return WOBBLE.map((w, i) => ({
      label: `W${i + 1}`,
      value: clamp(Math.round(start + ((score - start) * i) / (WOBBLE.length - 1) + w), 0, 100),
    }))
  }, [score, done])

  /* Training minutes: fixed cadence scaled by lessons completed. */
  const minutes = useMemo(() => {
    const scale = 1 + done * 0.15
    return MINUTES_BASE.map((b, i) => ({ label: `W${i + 1}`, value: Math.round(b * scale) }))
  }, [done])
  const totalMinutes = minutes.reduce((a, m) => a + m.value, 0)

  /* Benchmark: workforce distribution and your position in it. */
  const levelIdx = LEVELS.findIndex((l) => l.id === level.id)
  const aheadPct = Math.round(LEVELS.slice(0, levelIdx).reduce((a, l) => a + BENCHMARK_DIST[l.id], 0) * 100)
  const deptAvg = profile ? deptAverages().find((d) => d.dept === profile.dept)?.avg : undefined
  const distSegments = LEVELS.map((l, i) => ({ label: l.name, value: BENCHMARK_DIST[l.id], color: SEQ[i + 1] }))
  const fmtPct = (v: number) => {
    const p = v * 100
    return `${p < 5 ? p.toFixed(1) : Math.round(p)}%`
  }

  const earnedCount = CERTS.filter((c) => c.earned({ score, completedLessons, wins: winCount })).length

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-8 lg:py-10 animate-fadeup">
      <header>
        <Eyebrow accent>Progress</Eyebrow>
        <h1 className="display mt-2 text-[26px] leading-tight lg:text-[32px]">Your fitness, measured</h1>
        <p className="mt-2 text-[15px] text-ink2">Every lesson you finish moves the score. Here's the full picture.</p>
      </header>

      {!assessment && (
        <EmptyState
          className="mt-6"
          icon={<Gauge className="h-6 w-6" />}
          title="No fitness data yet"
          body="Take the 3-minute assessment to get your AI Fitness Score. Everything below fills in from there."
          action={
            <Button variant="accent" onClick={() => navigate('/start')}>
              Take the assessment
            </Button>
          }
        />
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* — Score — */}
        <Card className="p-5 lg:p-6">
          <CardTitle>AI Fitness Score</CardTitle>
          <div className="flex justify-center pt-1">
            <ScoreDial score={score} label={level.name} size={200} />
          </div>
          {next && (
            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3 text-[12px]">
                <span className="font-semibold text-ink2">
                  Next: {next.name} at <span className="tnum">{next.band[0]}</span>
                </span>
                <span className="tnum text-ink3">{Math.max(0, next.band[0] - score)} pts to go</span>
              </div>
              <ProgressBar value={pctToNext} className="mt-2" />
            </div>
          )}
          <div className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-good">
            <TrendingUp className="h-4 w-4" />
            <span className="tnum">+{gained} pts from training</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3 border-t border-line pt-4">
            <div title="Lessons completed">
              <div className="text-[12px] font-medium text-ink3">Lessons</div>
              <div className="mt-0.5 text-[20px] font-semibold text-ink tnum">{done}</div>
            </div>
            <div title="Working-day streak. Weekends are free.">
              <div className="text-[12px] font-medium text-ink3">Streak</div>
              <div className="mt-0.5 text-[20px] font-semibold text-ink tnum">{streak}</div>
            </div>
            <div title="Wins logged on real work. See the full record below.">
              <div className="text-[12px] font-medium text-ink3">Wins</div>
              <div className="mt-0.5 text-[20px] font-semibold text-ink tnum">{winCount}</div>
            </div>
            <div title="Share of Aida's replies you marked helpful. Rate replies in Coach.">
              <div className="text-[12px] font-medium text-ink3">Helpful</div>
              <div className="mt-0.5 text-[20px] font-semibold text-ink tnum">
                {quality.total ? `${quality.pct}%` : '—'}
              </div>
            </div>
          </div>
        </Card>

        {/* — Radar — */}
        <Card className="p-5 lg:p-6">
          <CardTitle>Skill shape</CardTitle>
          <Radar axes={skillAxes} compare={{ label: 'Org average', values: ORG_RADAR, color: SERIES[1] }} />
          <p className="mt-4 border-t border-line pt-3.5 text-[12.5px] leading-relaxed text-ink2">
            Lowest: <span className="font-semibold text-ink">{lowA.name}</span> and{' '}
            <span className="font-semibold text-ink">{lowB.name}</span>.{' '}
            {progA === progB ? (
              <>
                Train both in <SkillsLink>{progA}</SkillsLink>.
              </>
            ) : (
              <>
                Start with <SkillsLink>{progA}</SkillsLink>, then <SkillsLink>{progB}</SkillsLink>.
              </>
            )}
          </p>
        </Card>

        {/* — Trajectory — */}
        <Card className="p-5 lg:p-6">
          <CardTitle right={<span className="text-[12px] font-medium text-ink3">Last 8 weeks</span>}>
            Score trajectory
          </CardTitle>
          <TrendChart data={trajectory} height={200} color={SERIES[0]} formatValue={(v) => `${v} pts`} />
          <p className="mt-3 text-[12.5px] text-ink2">
            From <span className="tnum font-semibold text-ink">{trajectory[0].value}</span> to{' '}
            <span className="tnum font-semibold text-ink">{score}</span> since you started.
          </p>
        </Card>

        {/* — Weekly minutes — */}
        <Card className="p-5 lg:col-span-3 lg:p-6">
          <CardTitle
            right={
              <span className="text-[12.5px] font-medium text-ink2">
                <span className="tnum font-semibold text-ink">{totalMinutes}</span> min over 8 weeks
              </span>
            }
          >
            Weekly training minutes
          </CardTitle>
          <Bars data={minutes} height={170} formatValue={(v) => `${v} min`} />
          <p className="mt-3 text-[11.5px] text-ink3">Sample cadence in the testing build. Production tracks real sessions.</p>
        </Card>

        {/* — Benchmark — */}
        <Card className="p-5 lg:col-span-3 lg:p-6">
          <CardTitle right={<LevelBadge levelName={level.name} score={score} />}>Where you stand</CardTitle>
          <p className="text-[13.5px] leading-relaxed text-ink2">
            You're ahead of <span className="tnum font-semibold text-ink">{aheadPct}%</span> of the workforce.
            {deptAvg != null && profile && (
              <>
                {' '}
                {profile.dept} average here: <span className="tnum font-semibold text-ink">{deptAvg} pts</span>.
              </>
            )}
          </p>
          <DistBar className="mt-4" segments={distSegments} formatValue={fmtPct} />
        </Card>
      </div>

      {/* — Wins: the application evidence record — */}
      <WinsSection />

      {/* — My prompts: the library Practice builds — */}
      <PromptsRail />

      {/* — Certifications — */}
      <section className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="display text-[20px] text-ink">Certifications</h2>
          <span className="text-[12.5px] font-medium text-ink3 tnum">
            {earnedCount} of {CERTS.length} earned
          </span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map((cert) => {
            const isEarned = cert.earned({ score, completedLessons, wins: winCount })
            return (
              <Card key={cert.id} className={cn('p-5', isEarned ? 'ring-2 ring-good' : 'opacity-70')}>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      'inline-flex rounded-xl p-2.5',
                      isEarned ? 'bg-[#e9f7e9] text-good' : 'bg-line2 text-ink3',
                    )}
                  >
                    <Award className="h-[18px] w-[18px]" />
                  </span>
                  {isEarned ? <Badge tone="good">Earned</Badge> : <Badge tone="neutral">Locked</Badge>}
                </div>
                <div className="mt-3 text-[14.5px] font-bold text-ink">{cert.name}</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink2">{cert.blurb}</p>
                <p className="mt-2.5 text-[11.5px] text-ink3">{cert.requirement}</p>
              </Card>
            )
          })}
        </div>
      </section>

      {/* — Footer — */}
      <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-5">
        <TestingPill />
        <p className="text-[12.5px] text-ink3">
          This page is your view. The team's numbers live in{' '}
          <Link to="/app/hq" className="font-semibold text-ink underline underline-offset-2 hover:text-accentink">
            Boost HQ
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
