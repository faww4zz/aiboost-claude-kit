import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDownRight, ArrowUpDown, ArrowUpRight, FileText } from 'lucide-react'
import { Badge, Button, Card, ProgressBar, Stat } from '@/components/ui'
import { DistBar, SEQ, SERIES, TrendChart } from '@/components/charts'
import { LEVELS, levelForScore } from '@/data/levels'
import {
  AI_STACK,
  ORG,
  ORG_DIST_TREND,
  ORG_WINS,
  TEAM,
  WEEKLY_ACTIVE,
  WEEK_MOVERS,
  deptAverages,
  stackWaste,
} from '@/data/team'
import { cn, pct } from '@/lib/util'

/* Boost HQ: the admin view a CFO can read. Headline row is money and
   verified application, not product activity. */

const AVG_SCORE = Math.round(TEAM.reduce((a, m) => a + m.score, 0) / TEAM.length)
const TOTAL_LESSONS = TEAM.reduce((a, m) => a + m.lessonsDone, 0)
const TOTAL_SHARED = TEAM.reduce((a, m) => a + m.useCasesShared, 0)
const WASTE = stackWaste()
const RM_RETURNED = ORG_WINS.hoursPerMonth * ORG_WINS.loadedHourlyRM

const fmtRM = (n: number) => `RM${n.toLocaleString('en-GB')}`

const TREND_DATA = WEEKLY_ACTIVE.map((w) => ({ label: w.week, value: w.activePct }))

const FIRST_DIST = ORG_DIST_TREND[0]
const LATEST_DIST = ORG_DIST_TREND[ORG_DIST_TREND.length - 1]
const DIST_SEGMENTS = LEVELS.map((l, i) => ({
  label: l.name,
  value: LATEST_DIST[l.id],
  color: SEQ[i + 1],
}))
/* The two levels whose share moved most since the first tracked month. */
const MOVERS = LEVELS.map((l) => ({
  name: l.name,
  from: FIRST_DIST[l.id],
  to: LATEST_DIST[l.id],
  delta: LATEST_DIST[l.id] - FIRST_DIST[l.id],
}))
  .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
  .slice(0, 2)

const DEPT_ROWS = deptAverages()

type SortKey = 'score' | 'name'

function CardHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div>
      <h2 className="text-[15px] font-bold text-ink">{title}</h2>
      {sub ? <p className="mt-0.5 text-[12.5px] text-ink2">{sub}</p> : null}
    </div>
  )
}

export default function HqPage() {
  const navigate = useNavigate()
  const [sortKey, setSortKey] = useState<SortKey>('score')
  const [asc, setAsc] = useState(false)

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setAsc((a) => !a)
    } else {
      setSortKey(key)
      setAsc(key === 'name')
    }
  }

  const sorted = useMemo(() => {
    const arr = [...TEAM].sort((a, b) => (sortKey === 'score' ? a.score - b.score : a.name.localeCompare(b.name)))
    if (!asc) arr.reverse()
    return arr
  }, [sortKey, asc])

  return (
    <div className="mx-auto w-full max-w-6xl animate-fadeup px-5 py-8 lg:px-8 lg:py-10">
      {/* Dark admin band */}
      <div className="rounded-2xl bg-dark p-6 text-paperdark shadow-card lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="eyebrow text-accent">Boost HQ</div>
            <h1 className="display mt-2 text-[26px] leading-tight text-paperdark lg:text-[32px]">{ORG.name}</h1>
            <p className="mt-1.5 text-[13.5px] text-muteddark">
              {ORG.cohort} · <span className="tnum">{ORG.seats}</span> seats · admin preview with sample data
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-3">
            <span className="hairline-dark inline-flex shrink-0 items-center gap-1.5 rounded-full bg-darkcard px-3 py-1 text-[11px] font-semibold text-muteddark">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Testing data
            </span>
            <Button variant="dark" size="sm" onClick={() => navigate('/app/hq/report')}>
              <FileText className="h-3.5 w-3.5" />
              Quarterly report
            </Button>
          </div>
        </div>
      </div>

      {/* CFO strip: money and verified application first */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-5">
          <Stat
            label="Hours returned / month"
            value={ORG_WINS.hoursPerMonth}
            sub={`${fmtRM(RM_RETURNED)} at loaded cost`}
          />
        </Card>
        <Card className="p-5">
          <Stat
            label="Application rate"
            value={pct(ORG_WINS.applicationRate)}
            sub={`${ORG_WINS.verified} verified wins of ${ORG_WINS.claimed} claimed`}
          />
        </Card>
        <Card className="p-5">
          <Stat
            label="License spend at risk"
            value={`${fmtRM(WASTE.wasteRMMonth)}/mo`}
            sub={`${WASTE.dormantSeats} dormant AI seats`}
          />
        </Card>
        <Card className="p-5">
          <Stat
            label="Average fitness"
            value={AVG_SCORE}
            sub={<span className="font-semibold text-good">+9 vs June</span>}
          />
        </Card>
      </div>

      {/* AI stack utilization: measure what they already bought */}
      <Card className="mt-5 p-5">
        <CardHead
          title="The stack you already pay for"
          sub={`Weekly active seats on every AI license ${ORG.name} pays for, from the baseline audit`}
        />
        <div className="mt-2 divide-y divide-line2">
          {AI_STACK.map((t) => (
            <div key={t.tool} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:gap-4">
              <div className="w-44 shrink-0">
                <div className="text-[13.5px] font-semibold text-ink">{t.tool}</div>
                <div className="tnum text-[11.5px] text-ink3">
                  {t.seatsPaid} seats paid · RM{t.monthlyCostRM}/seat/mo
                </div>
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <ProgressBar value={(t.weeklyActive / t.seatsPaid) * 100} tone="ink" className="flex-1" />
                <div className="tnum w-20 shrink-0 text-right text-[13px] text-ink2">
                  <span className="font-bold text-ink">{t.weeklyActive}</span> of {t.seatsPaid}
                </div>
              </div>
              <div className="tnum w-40 shrink-0 text-[12.5px] font-semibold text-good sm:text-right">
                {t.sinceBaseline >= 0 ? '+' : ''}
                {t.sinceBaseline} since baseline
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1 border-t border-line2 pt-3 text-[12px] text-ink2">
          Coaching is pointed at these licenses. Dormant seats above are the{' '}
          <span className="tnum font-semibold text-ink">{fmtRM(WASTE.wasteRMMonth)}/mo</span> in the strip.
        </div>
      </Card>

      {/* Charts row */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <CardHead title="Weekly active coaching" sub="Share of the cohort that coached with Aida each week" />
          <TrendChart className="mt-4" data={TREND_DATA} formatValue={(v) => `${v}%`} color={SERIES[0]} />
          <div className="mt-3 border-t border-line2 pt-3 text-[12px] text-ink2">
            <span className="tnum font-semibold text-ink">{TOTAL_LESSONS}</span> lessons completed ·{' '}
            <span className="tnum font-semibold text-ink">{TOTAL_SHARED}</span> use cases shared · activity, not impact
          </div>
        </Card>
        <Card className="p-5">
          <CardHead title="Fitness distribution" sub={`Share of the cohort at each level in ${LATEST_DIST.month}`} />
          <DistBar className="mt-5" segments={DIST_SEGMENTS} />
          <div className="mt-5 border-t border-line2 pt-3.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink3">
              Biggest moves since {FIRST_DIST.month}
            </div>
            <div className="mt-2 space-y-1.5">
              {MOVERS.map((m) => (
                <div key={m.name} className="flex items-center gap-1.5 text-[12.5px]">
                  {m.delta >= 0 ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-good" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-good" />
                  )}
                  <span className="font-semibold text-ink">{m.name}s</span>
                  <span className="tnum text-ink2">
                    {pct(m.from)} → {pct(m.to)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Impact profiles: the evidence a renewal survives on */}
      <Card className="mt-5 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <CardHead
            title="Verified wins this month"
            sub="Success Case Method: documented, manager-confirmed application"
          />
          <Badge tone="neutral" className="tnum">
            {ORG_WINS.verified} verified this quarter
          </Badge>
        </div>
        <div className="mt-2 divide-y divide-line2">
          {ORG_WINS.profiles.map((p) => (
            <div key={p.name} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-semibold text-ink">
                  {p.name} · {p.task}
                </div>
                <div className="mt-0.5 text-[12.5px] text-ink3">Artifact: {p.artifact}</div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge tone="good" className="tnum">
                  {p.minutesSavedPerWeek} min/week
                </Badge>
                {p.confirmed ? <Badge tone="good">Confirmed</Badge> : <Badge tone="neutral">Awaiting manager</Badge>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1 border-t border-line2 pt-3 text-[12.5px] text-ink2">
          <span className="tnum font-semibold text-ink">
            {ORG_WINS.zeroApplication} of {TEAM.length}
          </span>{' '}
          have no application yet · top blocker: {ORG_WINS.topBlocker.charAt(0).toLowerCase() + ORG_WINS.topBlocker.slice(1)}
        </div>
      </Card>

      {/* Departments + this week's movement */}
      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-2">
          <CardHead title="By department" sub="Average fitness score per team" />
          <div className="mt-4 space-y-4">
            {DEPT_ROWS.map((r) => (
              <div key={r.dept} className="flex items-center gap-3">
                <div className="w-24 shrink-0 sm:w-28">
                  <div className="truncate text-[13.5px] font-semibold text-ink">{r.dept}</div>
                  <div className="text-[11.5px] text-ink3">{r.members} people</div>
                </div>
                <ProgressBar value={r.avg} tone="ink" className="flex-1" />
                <div className="tnum w-10 shrink-0 text-right text-[14px] font-bold text-ink">{r.avg}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-3">
          <CardHead title="This week's movement" sub="Which departments put the minutes in this week" />
          <div className="mt-4 space-y-3.5">
            {WEEK_MOVERS.map((m) => (
              <div key={m.dept} className="flex items-center gap-3">
                <div className="w-24 shrink-0 truncate text-[13.5px] font-semibold text-ink sm:w-28">{m.dept}</div>
                <ProgressBar value={(m.minutesPerPerson / 40) * 100} tone="ink" className="flex-1" />
                <div className="tnum w-8 shrink-0 text-right text-[14px] font-bold text-ink">{m.minutesPerPerson}</div>
                <div
                  className={cn(
                    'tnum flex w-12 shrink-0 items-center justify-end gap-0.5 text-[12.5px] font-semibold',
                    m.delta >= 0 ? 'text-good' : 'text-ink3',
                  )}
                >
                  {m.delta >= 0 ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                  )}
                  {m.delta >= 0 ? `+${m.delta}` : m.delta}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-line2 pt-3 text-[12px] text-ink3">
            Training minutes per person · resets Monday
          </div>
        </Card>
      </div>

      {/* Full member table */}
      <Card className="mt-5 p-5">
        <CardHead title="All members" sub={`${TEAM.length} people in the pilot cohort`} />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="text-[11px] uppercase tracking-wide text-ink3">
                <th className="py-2 pr-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => toggleSort('name')}
                    className="inline-flex items-center gap-1 uppercase tracking-wide transition-colors hover:text-ink"
                  >
                    Name
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-2 pr-4 font-semibold">Dept</th>
                <th className="py-2 pr-4 font-semibold">Level</th>
                <th className="py-2 pr-4 text-right font-semibold">
                  <button
                    type="button"
                    onClick={() => toggleSort('score')}
                    className="inline-flex items-center gap-1 uppercase tracking-wide transition-colors hover:text-ink"
                  >
                    Fitness
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-2 pr-4 text-right font-semibold">Lessons</th>
                <th className="py-2 pr-4 text-right font-semibold">Wins</th>
                <th className="py-2 font-semibold">Last active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line2 text-[13.5px]">
              {sorted.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 pr-4">
                    <div className="font-semibold text-ink">{m.name}</div>
                    <div className="text-[12px] text-ink3">{m.role}</div>
                  </td>
                  <td className="py-2.5 pr-4 text-ink2">{m.dept}</td>
                  <td className="py-2.5 pr-4">
                    <Badge tone="neutral">{levelForScore(m.score).name}</Badge>
                  </td>
                  <td className="tnum py-2.5 pr-4 text-right font-semibold text-ink">{m.score}</td>
                  <td className="tnum py-2.5 pr-4 text-right text-ink2">{m.lessonsDone}</td>
                  <td className="tnum py-2.5 pr-4 text-right text-ink2">{m.useCasesShared}</td>
                  <td className="whitespace-nowrap py-2.5 text-ink3">{m.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Bottom CTA */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#f2cabb] bg-accentsoft p-5 lg:p-6">
        <div>
          <div className="text-[15px] font-semibold text-ink">The numbers your CFO asks for at renewal.</div>
          <p className="mt-0.5 text-[13px] text-ink2">
            License utilization, hours returned, and verified wins with names attached.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button onClick={() => navigate('/app/hq/report')}>Quarterly report</Button>
          <Button variant="outline" onClick={() => navigate('/')}>
            See the pitch
          </Button>
        </div>
      </div>
    </div>
  )
}
