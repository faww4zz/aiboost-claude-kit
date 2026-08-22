import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Badge, Button, Card, CoachDot, Eyebrow } from '@/components/ui'
import { dayKey, useApp } from '@/lib/store'
import type { Dept } from '@/types'

/* One tiny daily rep: ask Aida one thing about real work. The card is the
   biggest thing on Home, flips to a celebrated state the moment today's
   first rep lands, and never asks for more than a minute. */

/* Three one-tap starters per department. Concrete desk work, not homework. */
const STARTERS: Record<Dept, [string, string, string]> = {
  Marketing: [
    'Turn three bullets into a campaign brief',
    'Tighten this draft post before it goes out',
    'Which content tasks should AI take first?',
  ],
  Sales: [
    'Draft a follow-up that revives a stalled deal',
    'Prep me for tomorrow’s discovery call',
    'Summarise this RFQ and flag the risks',
  ],
  HR: [
    'Screen these 40 CVs against the JD',
    'Draft a policy update people will read',
    'Write interview questions for this role',
  ],
  Finance: [
    'Turn this messy export into a clean summary',
    'Draft the variance commentary for month-end',
    'Where does AI fit in month-end close?',
  ],
  Operations: [
    'Get my weekly report down to 15 minutes',
    'Turn these notes into an SOP draft',
    'Which of my tasks should AI take first?',
  ],
  Engineering: [
    'Write a reusable prompt for code review notes',
    'Draft the incident summary from these logs',
    'Where do agents fit in my sprint work?',
  ],
  Leadership: [
    'Turn these notes into a board update',
    'What should my team automate first?',
    'Draft talking points for Monday’s town hall',
  ],
}

export default function TodaysRep({ dept }: { dept: Dept }) {
  const navigate = useNavigate()
  const setPendingQuestion = useApp((s) => s.setPendingQuestion)
  const repsToday = useApp((s) => s.dailyLog[dayKey()]?.reps ?? 0)
  const [text, setText] = useState('')
  const [more, setMore] = useState('')

  const ask = (q: string) => {
    const t = q.trim()
    if (!t) return
    setPendingQuestion(t)
    navigate('/app/coach')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    ask(text)
  }

  const onMoreSubmit = (e: FormEvent) => {
    e.preventDefault()
    ask(more)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ask(text)
    }
  }

  /* — Celebrated state: today's rep is in — */
  if (repsToday >= 1) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <Eyebrow>Today&rsquo;s rep</Eyebrow>
          {repsToday > 1 && (
            <Badge tone="good" className="tnum">
              {repsToday} reps today
            </Badge>
          )}
        </div>
        <div className="mt-4 flex items-start gap-4">
          <div className="shrink-0 rounded-xl bg-[#e6f4e6] p-3 text-good">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h2 className="display text-[22px] leading-tight text-ink lg:text-[26px]">
              That&rsquo;s a rep. Done for today.
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink2">Everything below is extra credit.</p>
          </div>
        </div>
        <form onSubmit={onMoreSubmit} className="mt-5 flex items-center gap-2 border-t border-line pt-4">
          <input
            value={more}
            onChange={(e) => setMore(e.target.value)}
            placeholder="One more for Aida?"
            aria-label="Ask Aida one more question"
            className="hairline h-9 min-w-0 flex-1 rounded-lg bg-paper px-3 text-[13px] text-ink placeholder:text-ink3 focus:outline-none"
          />
          <Button type="submit" variant="ghost" size="sm" disabled={!more.trim()} className="shrink-0">
            Ask
          </Button>
        </form>
      </Card>
    )
  }

  /* — Composer state: the one tiny ask — */
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <Eyebrow accent>Today&rsquo;s rep</Eyebrow>
        <span className="text-[12px] text-ink3">About a minute</span>
      </div>
      <div className="mt-3 flex items-start gap-3">
        <CoachDot className="mt-1 hidden sm:flex" />
        <label htmlFor="rep-composer" className="display block text-[21px] leading-snug text-ink lg:text-[25px]">
          Ask Aida one thing about the work on your desk
        </label>
      </div>
      <form onSubmit={onSubmit} className="mt-4">
        <textarea
          id="rep-composer"
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Paste the task, the email, the half-done draft. Aida takes it from there."
          className="hairline w-full resize-none rounded-xl bg-paper p-3.5 text-[14px] leading-relaxed text-ink placeholder:text-ink3 focus:outline-none"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[12px] leading-snug text-ink3">One question counts as the day&rsquo;s rep.</span>
          <Button type="submit" variant="accent" disabled={!text.trim()} className="shrink-0">
            Ask Aida
          </Button>
        </div>
      </form>
      <div className="mt-5 border-t border-line pt-4">
        <div className="text-[12px] font-medium text-ink3">Or one tap to start</div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {STARTERS[dept].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              className="hairline rounded-full bg-paper px-3.5 py-1.5 text-left text-[12.5px] font-medium leading-snug text-ink2 transition-colors hover:bg-line2/60 hover:text-ink"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
