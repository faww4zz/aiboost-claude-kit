import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge, Button, ProgressBar } from '@/components/ui'
import { ASSESSMENT } from '@/data/assessment'
import { SKILLS } from '@/data/skills'
import { cn } from '@/lib/util'

/* One question at a time. Selecting an option stores it and auto-advances
   after 250ms so the choice is visible before the swap. The last question
   holds for an explicit "See my score". */

export default function AssessmentStage({
  answers,
  onAnswer,
  onBack,
  onFinish,
}: {
  answers: Record<string, number>
  onAnswer: (questionId: string, optionIndex: number) => void
  onBack: () => void
  onFinish: () => void
}) {
  const [i, setI] = useState(0)
  const timer = useRef<number | null>(null)

  const total = ASSESSMENT.length
  const q = ASSESSMENT[i]
  const skillName = SKILLS.find((s) => s.id === q.skill)?.name ?? q.skill
  const chosen = answers[q.id]
  const last = i === total - 1

  const clearTimer = () => {
    if (timer.current != null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }

  useEffect(() => clearTimer, [])

  const select = (idx: number) => {
    onAnswer(q.id, idx)
    if (last) return
    clearTimer()
    timer.current = window.setTimeout(() => {
      timer.current = null
      setI((n) => Math.min(n + 1, total - 1))
    }, 250)
  }

  const back = () => {
    clearTimer()
    if (i === 0) onBack()
    else setI(i - 1)
  }

  return (
    <div className="mx-auto w-full max-w-2xl animate-fadein px-5 py-8 lg:py-14">
      <ProgressBar value={((i + 1) / total) * 100} tone="accent" />
      <div className="mt-3 flex items-center justify-between">
        <div className="text-[13px] font-medium text-ink3 tnum">
          Question {i + 1} of {total}
        </div>
        <Badge tone="neutral">{skillName}</Badge>
      </div>

      <div key={q.id} className="animate-fadein">
        <h1 className="display mt-6 text-[22px] leading-snug lg:text-[26px]">{q.prompt}</h1>
        {q.help ? <p className="mt-2 text-sm text-ink2">{q.help}</p> : null}

        <div className="mt-6 space-y-3">
          {q.options.map((opt, idx) => {
            const selected = chosen === idx
            return (
              <button
                key={idx}
                type="button"
                onClick={() => select(idx)}
                aria-pressed={selected}
                className={cn(
                  'w-full rounded-2xl p-4 text-left transition-all duration-150',
                  selected
                    ? 'bg-accentsoft/40 ring-2 ring-accent'
                    : 'bg-card hairline hover:bg-paper',
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                      selected ? 'border-accent bg-accent' : 'border-line bg-card',
                    )}
                    aria-hidden
                  >
                    {selected ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                  </span>
                  <span
                    className={cn(
                      'text-sm font-medium leading-relaxed',
                      selected ? 'text-ink' : 'text-ink2',
                    )}
                  >
                    {opt.label}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={back}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        {last ? (
          <Button variant="accent" disabled={chosen == null} onClick={onFinish}>
            See my score
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  )
}
