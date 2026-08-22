import { Link, useNavigate } from 'react-router-dom'
import { Gauge, Users } from 'lucide-react'
import { Avatar, Badge, Button, Card, Eyebrow, LevelBadge, ProgressBar } from '@/components/ui'
import { ScoreDial } from '@/components/charts'
import { useApp, useLevel, useScore } from '@/lib/store'
import { USECASES } from '@/data/usecases'
import { TEAM } from '@/data/team'
import { nextLevel } from '@/data/levels'
import { clamp } from '@/lib/util'
import type { Dept, LevelId } from '@/types'
import TodaysRep from './TodaysRep'
import ExtraCredit from './ExtraCredit'
import StreakCard from './StreakCard'
import WinsCard from './WinsCard'
import AiMonthCard from './AiMonthCard'

/* Home is built around one tiny daily rep: ask Aida one thing about real
   work, celebrate the moment it lands, and keep everything else optional.
   Personal trajectory only; no rank-versus-others framing on this surface. */

/* One coaching line per level. Tiny-rep framing, short, concrete. */
const COACH_LINES: Record<LevelId, string> = {
  observer: 'Today is one question to Aida. That is the whole ask.',
  explorer: 'One rep a day beats a big push once a month.',
  operator: 'Ask about the task in front of you. The rest is extra credit.',
  architect: 'One rep first. Then ship one workflow this week.',
  multiplier: 'One rep, then share what worked with your team.',
}

const fadeDelay = (i: number) => ({ animationDelay: `${i * 70}ms` })

export default function HomePage() {
  const navigate = useNavigate()
  const profile = useApp((s) => s.profile)
  const assessment = useApp((s) => s.assessment)
  const score = useScore()
  const level = useLevel()

  const firstName = (profile?.name ?? 'there').trim().split(/\s+/)[0]
  const dept: Dept = profile?.dept ?? 'Operations'

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const dateLine = new Date().toLocaleDateString('en-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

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
          <div className="animate-fadeup" style={fadeDelay(1)}>
            <TodaysRep dept={dept} />
          </div>

          <div className="animate-fadeup" style={fadeDelay(2)}>
            <ExtraCredit />
          </div>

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

          <div className="animate-fadeup" style={fadeDelay(3)}>
            <StreakCard />
          </div>

          <div className="animate-fadeup" style={fadeDelay(4)}>
            <WinsCard />
          </div>

          <div className="animate-fadeup" style={fadeDelay(5)}>
            <AiMonthCard />
          </div>
        </div>
      </div>
    </div>
  )
}
