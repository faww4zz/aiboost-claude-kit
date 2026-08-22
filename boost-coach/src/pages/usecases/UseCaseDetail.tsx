import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, Trophy, X } from 'lucide-react'
import type { UseCase } from '@/types'
import { Avatar, Badge, Button, Eyebrow } from '@/components/ui'
import { DIFF_LABEL, DifficultyDots, FreshnessBadge } from './shared'

/* Slide-over detail: everything you need to run the use case today. */

export default function UseCaseDetail({
  uc,
  isCustom,
  onLogWin,
  onClose,
}: {
  uc: UseCase
  isCustom: boolean
  onLogWin: () => void
  onClose: () => void
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(t)
  }, [copied])

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(uc.promptTemplate)
      setCopied(true)
    } catch {
      /* Clipboard can be blocked in some browsers. The prompt stays selectable. */
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-30 animate-fadein bg-[rgba(22,19,16,0.35)]" onClick={onClose} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={uc.title}
        className="fixed inset-y-0 right-0 z-40 w-full max-w-md animate-fadein overflow-y-auto border-l border-line bg-card shadow-pop"
      >
        <div className="flex flex-col gap-5 p-6 pb-8">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Eyebrow accent>Use case</Eyebrow>
              <h2 className="display mt-1.5 text-[22px] leading-tight text-ink">{uc.title}</h2>
              <div className="mt-1 text-[13px] text-ink3">{uc.task}</div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge>{uc.dept}</Badge>
            {isCustom && <Badge tone="accent">Yours</Badge>}
            <Badge tone="good" className="tnum">
              {uc.minutesSavedPerWeek} min/week
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink3">
              <DifficultyDots level={uc.difficulty} />
              {DIFF_LABEL[uc.difficulty]}
            </span>
            <span className="text-[12px] text-ink3">{uc.tool}</span>
            <FreshnessBadge id={uc.id} />
          </div>

          <p className="text-[14px] leading-relaxed text-ink2">{uc.description}</p>

          {uc.sharedBy ? (
            <div className="hairline flex items-center gap-3 rounded-xl bg-paper p-3">
              <Avatar name={uc.sharedBy} />
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold text-ink">Shared by {uc.sharedBy}</div>
                <div className="text-[12px] text-ink3">
                  {uc.adopters ? (
                    <span className="tnum">{uc.adopters} teammates adopted it</span>
                  ) : (
                    'Fresh in the team library'
                  )}
                </div>
              </div>
            </div>
          ) : null}

          <div>
            <div className="eyebrow text-ink3">How it runs</div>
            <ol className="mt-3 space-y-2.5">
              {uc.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="tnum flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-line2 text-[12px] font-bold text-ink">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[13.5px] leading-relaxed text-ink2">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="eyebrow text-ink3">The prompt</div>
              <Button variant="outline" size="sm" onClick={copyPrompt}>
                {copied ? <Check className="h-3.5 w-3.5 text-good" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <pre className="mt-2.5 whitespace-pre-wrap break-words rounded-xl bg-dark p-4 font-mono text-[12.5px] leading-relaxed text-paperdark">
              {uc.promptTemplate}
            </pre>
            <p className="mt-1.5 text-[12px] text-ink3">Anything in [BRACKETS] gets replaced with your real input.</p>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <Button variant="accent" className="w-full" onClick={onLogWin}>
              <Trophy className="h-4 w-4" />
              Log a win with this
            </Button>
            <div className="flex gap-2">
              <Link to="/app/coach" className="min-w-0 flex-1">
                <Button variant="outline" className="w-full">
                  Practice this with Aida
                </Button>
              </Link>
              <Button variant="ghost" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
