import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDownRight, ArrowUpDown, ArrowUpRight, Flame, Share2 } from 'lucide-react'
import { Avatar, Badge, Button, Card, ProgressBar, Stat } from '@/components/ui'
import { DistBar, SEQ, SERIES, TrendChart } from '@/components/charts'
import { LEVELS, levelForScore } from '@/data/levels'
import { ORG, ORG_DIST_TREND, TEAM, WEEKLY_ACTIVE, deptAverages } from '@/data/team'
import { cn, pct } from '@/lib/util'

/* Boost HQ: the L&D admin view over the sample pilot cohort. */

const AVG_SCORE = Math.round(TEAM.reduce((a, m) => a + m.score, 0) / TEAM.length)
const TOTAL_LESSONS = TEAM.reduce((a, m) => a + m.lessonsDone, 0)
const TOTAL_SHARED = TEAM.reduce((a, m) => a + m.useCasesShared, 0)
const LAST_WEEK = WEEKLY_ACTIVE[WEEKLY_ACTIVE.length - 1]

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
const TOP8 = [...TEAM].sort((a, b) => b.score - a.score).slice(0, 8)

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
          <span className="hairline-dark inline-flex shrink-0 items-center gap-1.5 rounded-full bg-darkcard px-3 py-1 text-[11px] font-semibold text-muteddark">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Testing data
          </span>
        </div>
      </div>

      {/* KPI row */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-5">
          <Stat
            label="Average fitness"
            value={AVG_SCORE}
            sub={<span className="font-semibold text-good">+9 vs June</span>}
          />
        </Card>
        <Card className="p-5">
          <Stat label="Weekly active" value={`${LAST_WEEK.activePct}%`} sub="of cohort coached this week" />
        </Card>
        <Card className="p-5">
          <Stat label="Lessons completed" value={TOTAL_LESSONS} sub="across the cohort" />
        </Card>
        <Card className="p-5">
          <Stat label="Use cases shared" value={TOTAL_SHARED} sub="adopted org-wide" />
        </Card>
      </div>

      {/* Charts row */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <CardHead title="Weekly active coaching" sub="Share of the cohort that coached with Aida each week" />
          <TrendChart className="mt-4" data={TREND_DATA} formatValue={(v) => `${v}%`} color={SERIES[0]} />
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

      {/* Departments + leaderboard */}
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
          <CardHead title="Leaderboard" sub="Top of the cohort this quarter" />
          <div className="mt-2 divide-y divide-line2">
            {TOP8.map((m, i) => (
              <div key={m.id} className="flex items-center gap-3 py-2.5">
                <div className={cn('tnum w-6 shrink-0 text-center text-[13px]', i < 3 ? 'font-bold text-accentink' : 'text-ink3')}>
                  {i + 1}
                </div>
                <Avatar name={m.name} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13.5px] font-semibold text-ink">{m.name}</div>
                  <div className="truncate text-[12px] text-ink3">{m.role}</div>
                </div>
                <Badge tone="neutral" className="hidden sm:inline-flex">
                  {m.dept}
                </Badge>
                <div className="tnum w-8 shrink-0 text-right text-[14px] font-bold text-ink">{m.score}</div>
                <div className="flex w-11 shrink-0 items-center gap-1 text-[12.5px] text-ink2">
                  <Flame className="h-3.5 w-3.5 shrink-0 text-accentink" />
                  <span className="tnum">{m.streak}</span>
                </div>
                <div className="hidden w-10 shrink-0 items-center gap-1 text-[12.5px] text-ink2 md:flex">
                  <Share2 className="h-3.5 w-3.5 shrink-0 text-ink3" />
                  <span className="tnum">{m.useCasesShared}</span>
                </div>
              </div>
            ))}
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
                    Score
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-2 pr-4 text-right font-semibold">Lessons</th>
                <th className="py-2 pr-4 text-right font-semibold">Shared</th>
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
          <div className="text-[15px] font-semibold text-ink">This is the view your L&D team gets on day one.</div>
          <p className="mt-0.5 text-[13px] text-ink2">Cohort health, adoption trends, and who to promote as champions.</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/')}>
          See the pitch
        </Button>
      </div>
    </div>
  )
}
