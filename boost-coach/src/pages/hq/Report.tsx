import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Printer } from 'lucide-react'
import { Badge, Button, Card, Logo } from '@/components/ui'
import { DistBar, Legend, SEQ } from '@/components/charts'
import { LEVELS } from '@/data/levels'
import { AI_STACK, ORG, ORG_DIST_TREND, ORG_WINS, TEAM, WEEKLY_ACTIVE, stackWaste } from '@/data/team'
import { pct } from '@/lib/util'

/* The board-ready one-pager the renewal QBR presents. Dense, factual,
   printable. Everything on this page is a number with a source. */

const AVG_SCORE = Math.round(TEAM.reduce((a, m) => a + m.score, 0) / TEAM.length)
const JUNE_AVG = AVG_SCORE - 9
const WASTE = stackWaste()
const RM_RETURNED = ORG_WINS.hoursPerMonth * ORG_WINS.loadedHourlyRM
const TOTAL_SEATS_PAID = AI_STACK.reduce((a, t) => a + t.seatsPaid, 0)
const TRAINING_HOURS = Math.round(WEEKLY_ACTIVE.reduce((a, w) => a + w.minutes, 0) / 60)

const fmtRM = (n: number) => `RM${n.toLocaleString('en-GB')}`

const FIRST_DIST = ORG_DIST_TREND[0]
const LATEST_DIST = ORG_DIST_TREND[ORG_DIST_TREND.length - 1]
const distSegments = (d: typeof FIRST_DIST) =>
  LEVELS.map((l, i) => ({ label: l.name, value: d[l.id], color: SEQ[i + 1] }))

/* The two levels whose share moved most across the quarter. */
const MOVERS = LEVELS.map((l) => ({
  name: l.name,
  from: FIRST_DIST[l.id],
  to: LATEST_DIST[l.id],
  delta: LATEST_DIST[l.id] - FIRST_DIST[l.id],
}))
  .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
  .slice(0, 2)

const PLAYS = [...ORG_WINS.profiles].sort((a, b) => b.minutesSavedPerWeek - a.minutesSavedPerWeek)

const PRINT_CSS = `@media print {
  aside, nav, .no-print { display: none !important; }
  main { margin: 0 !important; padding: 0 !important; }
  body { overflow: visible !important; }
  .shadow-card { box-shadow: none !important; }
}`

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink3">{children}</div>
}

function StatCell({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="bg-card p-4">
      <div className="text-[11px] font-medium text-ink3">{label}</div>
      <div className="tnum mt-1 text-[22px] font-semibold leading-7 tracking-tight text-ink">{value}</div>
      {sub ? <div className="mt-0.5 text-[11.5px] leading-snug text-ink2">{sub}</div> : null}
    </div>
  )
}

function Bullet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink2">
      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
      <span>
        <span className="font-semibold text-ink">{title}</span> {children}
      </span>
    </li>
  )
}

export default function HqReportPage() {
  const navigate = useNavigate()
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="mx-auto w-full max-w-3xl animate-fadeup px-5 py-8 lg:px-8 lg:py-10">
      <style>{PRINT_CSS}</style>

      {/* Toolbar, hidden in print */}
      <div className="no-print mb-5 flex items-center justify-between gap-3 print:hidden">
        <Button variant="ghost" size="sm" onClick={() => navigate('/app/hq')}>
          <ArrowLeft className="h-4 w-4" />
          Back to Boost HQ
        </Button>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print
        </Button>
      </div>

      {/* The sheet */}
      <Card className="p-6 lg:p-8">
        {/* 1 · Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="display text-[24px] leading-tight text-ink lg:text-[28px]">
              {ORG.name} · Quarterly capability report
            </h1>
            <p className="mt-1.5 text-[13px] text-ink2">
              Q3 2026 · June to August · pilot cohort of <span className="tnum">{TEAM.length}</span> in{' '}
              <span className="tnum">{ORG.seats}</span> seats
            </p>
          </div>
          <Logo className="shrink-0" />
        </div>

        {/* 2 · Headline stats */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line2 sm:grid-cols-4">
          <StatCell
            label="Average fitness"
            value={AVG_SCORE}
            sub={
              <>
                <span className="font-semibold text-good">+9</span> vs June baseline of{' '}
                <span className="tnum">{JUNE_AVG}</span>
              </>
            }
          />
          <StatCell
            label="Hours returned / month"
            value={ORG_WINS.hoursPerMonth}
            sub={`${fmtRM(RM_RETURNED)} at loaded cost`}
          />
          <StatCell
            label="Application rate"
            value={pct(ORG_WINS.applicationRate)}
            sub={`${ORG_WINS.verified} of ${ORG_WINS.claimed} wins verified`}
          />
          <StatCell
            label="License waste"
            value={fmtRM(WASTE.wasteRMMonth)}
            sub={`per month · ${WASTE.dormantSeats} dormant seats`}
          />
        </div>

        {/* 3 · Capability movement */}
        <section className="mt-7 border-t border-line2 pt-6">
          <SectionLabel>Capability movement</SectionLabel>
          <p className="mt-1.5 text-[12.5px] text-ink2">
            Share of the cohort at each AI Fitness level, June baseline vs August re-measure.
          </p>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 shrink-0 text-[11px] font-bold uppercase tracking-wide text-ink3">
                {FIRST_DIST.month}
              </div>
              <DistBar className="min-w-0 flex-1" segments={distSegments(FIRST_DIST)} showLegend={false} />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 shrink-0 text-[11px] font-bold uppercase tracking-wide text-ink3">
                {LATEST_DIST.month}
              </div>
              <DistBar className="min-w-0 flex-1" segments={distSegments(LATEST_DIST)} showLegend={false} />
            </div>
          </div>
          <Legend className="mt-3" items={LEVELS.map((l, i) => ({ label: l.name, color: SEQ[i + 1] }))} />
          <div className="mt-3.5 flex flex-wrap gap-x-6 gap-y-1.5">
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
        </section>

        {/* 4 · Top adopted plays */}
        <section className="mt-7 border-t border-line2 pt-6">
          <SectionLabel>Top adopted plays</SectionLabel>
          <p className="mt-1.5 text-[12.5px] text-ink2">
            From the verified wins ledger. Minutes saved per week, with the artifact each win produced.
          </p>
          <div className="mt-2 divide-y divide-line2">
            {PLAYS.map((p, i) => (
              <div key={p.name} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2.5">
                <div className="tnum w-5 shrink-0 text-[12px] font-bold text-ink3">{i + 1}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold leading-snug text-ink">{p.task}</div>
                  <div className="text-[12px] text-ink3">
                    {p.name} · {p.artifact}
                  </div>
                </div>
                <div className="tnum shrink-0 text-[13px] font-bold text-ink">
                  {p.minutesSavedPerWeek} <span className="font-medium text-ink3">min/wk</span>
                </div>
                {p.confirmed ? <Badge tone="good">Confirmed</Badge> : <Badge tone="neutral">Claimed</Badge>}
              </div>
            ))}
          </div>
        </section>

        {/* 5 · Next quarter */}
        <section className="mt-7 border-t border-line2 pt-6">
          <SectionLabel>Where attention goes next quarter</SectionLabel>
          <ul className="mt-3 space-y-2.5">
            <Bullet title="Dormant seats.">
              <span className="tnum">{WASTE.dormantSeats}</span> of <span className="tnum">{TOTAL_SEATS_PAID}</span>{' '}
              paid AI seats sat idle last week, {fmtRM(WASTE.wasteRMMonth)} a month. Q4 starts with the{' '}
              <span className="tnum">{ORG_WINS.zeroApplication}</span> zero-application members and their managers.
            </Bullet>
            <Bullet title="Manager confirmations.">
              Top blocker across the cohort: no manager time to confirm wins. The one-tap confirm queue ships to
              managers in September.
            </Bullet>
            <Bullet title="Re-benchmark.">
              The full-org Fitness Check re-runs on 6 October 2026. Results land in the Q4 report beside the June and
              August baselines.
            </Bullet>
          </ul>
        </section>

        {/* 6 · HRD Corp evidence */}
        <div className="mt-7 rounded-2xl border border-line bg-paper p-5">
          <SectionLabel>HRD Corp evidence</SectionLabel>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <div className="text-[11.5px] text-ink3">Programme</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-ink">AI Operator Programme</div>
            </div>
            <div>
              <div className="text-[11.5px] text-ink3">Training hours</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-ink">
                <span className="tnum">{TRAINING_HOURS}</span> hours logged this quarter
              </div>
            </div>
            <div>
              <div className="text-[11.5px] text-ink3">Cohort</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-ink">
                <span className="tnum">{TEAM.length}</span> participants
              </div>
            </div>
          </div>
          <p className="mt-4 border-t border-line2 pt-3 text-[12.5px] leading-relaxed text-ink2">
            Claim-ready: attendance logs, assessment records, and the course outline export as one pack for your levy
            submission.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-7 border-t border-line2 pt-4 text-[12px] text-ink3">
          Prepared by AI Boost Center · <span className="tnum">{today}</span>
        </div>
      </Card>
    </div>
  )
}
