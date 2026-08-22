import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, Trophy } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Stat } from '@/components/ui'
import { useApp, useWinTotals } from '@/lib/store'
import { fmtMinutes } from '@/lib/util'
import type { SavedPrompt, Win } from '@/types'

/* ————— Wins on real work —————
   The evidence layer. Activity says you trained; a win says the training ran
   on a real task and gave time back. Confirmed wins are the numbers that
   survive a renewal conversation, so they get the loudest badge. */

const fmtDate = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

function StatusChip({ status }: { status: Win['managerStatus'] }) {
  if (status === 'confirmed') return <Badge tone="good">Manager confirmed</Badge>
  if (status === 'sent') return <Badge tone="warn">Awaiting confirm</Badge>
  return <Badge>Private</Badge>
}

export function WinsSection() {
  const wins = useApp((s) => s.wins)
  const updateWin = useApp((s) => s.updateWin)
  const totals = useWinTotals()

  return (
    <section className="mt-10">
      <h2 className="display text-[20px] text-ink">Wins on real work</h2>
      <p className="mt-1 text-[13.5px] text-ink2">Documented applications. This is the evidence, for you and for HQ.</p>

      {wins.length === 0 ? (
        <EmptyState
          className="mt-4"
          icon={<Trophy className="h-6 w-6" />}
          title="No wins logged yet"
          body="Run a recipe on a real task, then log what it saved. Wins move your score and make the case HQ believes."
          action={
            <Link to="/app/usecases">
              <Button variant="accent">Log your first win</Button>
            </Link>
          }
        />
      ) : (
        <>
          <Card className="mt-4 grid grid-cols-3 divide-x divide-line2 p-5">
            <Stat className="pr-3 sm:pr-5" label="Wins logged" value={totals.count} sub="Real tasks, documented" />
            <Stat
              className="px-3 sm:px-5"
              label="Time back"
              value={fmtMinutes(totals.minutesPerWeek)}
              sub="Per week, your estimates"
            />
            <Stat
              className="pl-3 sm:pl-5"
              label="Manager confirmed"
              value={totals.confirmed}
              sub={
                totals.confirmed > 0 ? (
                  <Badge tone="good">Verified evidence</Badge>
                ) : (
                  'Ask for a confirm when you log'
                )
              }
            />
          </Card>

          <Card className="mt-4 divide-y divide-line2 px-5">
            {wins.map((w) => (
              <div key={w.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-3.5">
                <div className="min-w-0 grow basis-52">
                  <div className="text-[13.5px] font-semibold leading-snug text-ink">{w.task}</div>
                  <div className="mt-0.5 text-[12.5px] text-ink3">
                    {w.tool}
                    {w.artifactNote ? <> · {w.artifactNote}</> : null} · {fmtDate(w.at)}
                  </div>
                </div>
                <Badge tone="good" className="tnum shrink-0">
                  {w.minutesSaved} min
                </Badge>
                <StatusChip status={w.managerStatus} />
                {w.managerStatus === 'sent' ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Testing build: stands in for the manager's one-tap confirm."
                    onClick={() => updateWin(w.id, { managerStatus: 'confirmed' })}
                  >
                    Mark confirmed
                  </Button>
                ) : null}
              </div>
            ))}
          </Card>
        </>
      )}
    </section>
  )
}

/* ————— My prompts —————
   The prompt library Practice builds for you: each save is stored value you
   would lose by going back to a blank chat box. Copy takes the stronger
   rewrite when Aida wrote one. */

export function PromptsRail() {
  const savedPrompts = useApp((s) => s.savedPrompts)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!copiedId) return
    const t = setTimeout(() => setCopiedId(null), 1500)
    return () => clearTimeout(t)
  }, [copiedId])

  if (savedPrompts.length === 0) return null
  const shown = savedPrompts.slice(0, 5)

  async function copy(p: SavedPrompt) {
    try {
      await navigator.clipboard.writeText(p.strongerText ?? p.text)
      setCopiedId(p.id)
    } catch {
      /* Clipboard can be blocked in some browsers; nothing to break. */
    }
  }

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="display text-[20px] text-ink">My prompts</h2>
        {savedPrompts.length > shown.length ? (
          <span className="tnum text-[12.5px] font-medium text-ink3">
            Latest {shown.length} of {savedPrompts.length}
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-[13.5px] text-ink2">Scored and rewritten in Practice. Yours to reuse.</p>
      <Card className="mt-4 divide-y divide-line2 px-5">
        {shown.map((p) => (
          <div key={p.id} className="flex items-center gap-3 py-3">
            <span className="line-clamp-1 min-w-0 flex-1 font-mono text-[12px] leading-relaxed text-ink2">{p.text}</span>
            <Badge className="tnum shrink-0">{p.score}/100</Badge>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0"
              onClick={() => copy(p)}
              title={p.strongerText ? 'Copies the stronger rewrite' : 'Copy this prompt'}
            >
              {copiedId === p.id ? <Check className="h-3.5 w-3.5 text-good" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === p.id ? 'Copied' : 'Copy'}
            </Button>
          </div>
        ))}
      </Card>
    </section>
  )
}
