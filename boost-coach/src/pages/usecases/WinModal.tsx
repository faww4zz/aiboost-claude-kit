import { useState } from 'react'
import { Trophy, X } from 'lucide-react'
import type { UseCase, Win } from '@/types'
import { Button, Card, Eyebrow } from '@/components/ui'
import { useApp } from '@/lib/store'
import { clamp, cn, fmtMinutes, uid } from '@/lib/util'

/* The 60-second win record: task, time saved, what it produced, optional
   manager confirm. Everything else in the app is practice for this moment.
   Mirrors the Success Case Method impact profile, kept small enough to fill
   in before the feeling of the save wears off. */

const inputCls = 'hairline h-10 w-full rounded-xl bg-card px-3.5 text-sm text-ink placeholder:text-ink3 outline-none'

export default function WinModal({
  uc,
  onLogged,
  onClose,
}: {
  uc?: UseCase
  onLogged: (w: Win) => void
  onClose: () => void
}) {
  const addWin = useApp((s) => s.addWin)
  const [task, setTask] = useState(uc?.task ?? '')
  const [tool, setTool] = useState(uc?.tool ?? 'Any chat AI')
  const [minutes, setMinutes] = useState(() => clamp(uc?.minutesSavedPerWeek ?? 30, 5, 240))
  const [artifactNote, setArtifactNote] = useState('')
  const [askManager, setAskManager] = useState(false)

  function submit() {
    if (!task.trim()) return
    const w: Win = {
      id: uid('w'),
      task: task.trim(),
      useCaseId: uc?.id,
      tool: tool.trim() || 'Any chat AI',
      minutesSaved: minutes,
      artifactNote: artifactNote.trim() || undefined,
      managerStatus: askManager ? 'sent' : 'private',
      at: Date.now(),
    }
    addWin(w)
    onLogged(w)
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 animate-fadein bg-[rgba(22,19,16,0.35)]" onClick={onClose} aria-hidden />
      <Card
        role="dialog"
        aria-modal="true"
        aria-label="Log a win"
        className="relative z-10 max-h-[90vh] w-full max-w-md animate-fadeup overflow-y-auto p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Eyebrow accent>Win log</Eyebrow>
            <h2 className="display mt-1.5 text-[22px] leading-tight text-ink">Log a win</h2>
            <p className="mt-1 text-[12.5px] text-ink3">
              {uc ? (
                <>
                  From: {uc.title} · {uc.tool}
                </>
              ) : (
                'What ran, what it saved, what it produced.'
              )}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-[12.5px] font-semibold text-ink2">The real task it ran on</span>
            <input
              autoFocus
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Weekly ops report for my manager"
              className={inputCls}
            />
          </label>

          {!uc && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold text-ink2">Tool</span>
              <input
                value={tool}
                onChange={(e) => setTool(e.target.value)}
                placeholder="Any chat AI"
                className={inputCls}
              />
            </label>
          )}

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[12.5px] font-semibold text-ink2">Time saved this run</span>
              <span className="tnum text-[13.5px] font-semibold text-ink">{fmtMinutes(minutes)}</span>
            </div>
            <input
              type="range"
              min={5}
              max={240}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="accent-accent mt-2.5 w-full cursor-pointer"
              aria-label="Minutes saved this run"
            />
            <div className="mt-1 flex justify-between text-[11px] font-medium text-ink3">
              <span>5 min</span>
              <span>4h</span>
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-[12.5px] font-semibold text-ink2">
              What it produced <span className="font-normal text-ink3">(optional)</span>
            </span>
            <input
              value={artifactNote}
              onChange={(e) => setArtifactNote(e.target.value)}
              placeholder="Draft went out same day, zero rewrites"
              className={inputCls}
            />
          </label>

          <button
            type="button"
            role="switch"
            aria-checked={askManager}
            onClick={() => setAskManager((v) => !v)}
            className="hairline flex w-full items-center justify-between gap-3 rounded-xl bg-paper p-3 text-left"
          >
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-ink">Ask my manager to confirm</span>
              <span className="mt-0.5 block text-[12px] leading-snug text-ink3">
                One tap on their side. Confirmed wins count as verified evidence.
              </span>
            </span>
            <span
              className={cn(
                'relative h-5 w-9 shrink-0 rounded-full transition-colors duration-150',
                askManager ? 'bg-accent' : 'bg-line',
              )}
              aria-hidden
            >
              <span
                className={cn(
                  'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-card transition-all duration-150',
                  askManager ? 'left-[18px]' : 'left-0.5',
                )}
              />
            </span>
          </button>
        </div>

        <Button variant="accent" className="mt-5 w-full" disabled={!task.trim()} onClick={submit}>
          <Trophy className="h-4 w-4" />
          Log the win
        </Button>
        <p className="mt-2 text-center text-[11.5px] text-ink3">Wins move your fitness score and roll up to HQ as evidence.</p>
      </Card>
    </div>
  )
}
