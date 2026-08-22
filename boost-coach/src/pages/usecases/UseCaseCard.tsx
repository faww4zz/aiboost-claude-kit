import type { KeyboardEvent } from 'react'
import type { UseCase } from '@/types'
import { Badge, Card } from '@/components/ui'
import { DifficultyDots, FreshnessBadge, MiniAvatar } from './shared'

export default function UseCaseCard({
  uc,
  isCustom,
  onOpen,
}: {
  uc: UseCase
  isCustom: boolean
  onOpen: () => void
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen()
    }
  }

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      className="flex cursor-pointer flex-col gap-3 p-5 transition-shadow hover:shadow-pop"
    >
      <div className="flex items-center gap-2">
        <Badge>{uc.dept}</Badge>
        {isCustom && <Badge tone="accent">Yours</Badge>}
        <DifficultyDots level={uc.difficulty} className="ml-auto" />
      </div>

      <div>
        <h3 className="text-[15.5px] font-bold leading-snug text-ink">{uc.title}</h3>
        <div className="mt-1 text-[13px] text-ink3">{uc.task}</div>
      </div>

      <p className="line-clamp-2 text-[13.5px] leading-relaxed text-ink2">{uc.description}</p>

      <div className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-0.5">
        <Badge tone="good" className="tnum">
          {uc.minutesSavedPerWeek} min/week
        </Badge>
        <span className="text-[12px] text-ink3">{uc.tool}</span>
        <FreshnessBadge id={uc.id} />
        {uc.sharedBy ? (
          <span className="ml-auto inline-flex min-w-0 items-center gap-1.5 text-[12px] text-ink3">
            <MiniAvatar name={uc.sharedBy} />
            <span className="truncate">
              {uc.sharedBy}
              {uc.adopters ? <span className="tnum"> · {uc.adopters} adopted</span> : null}
            </span>
          </span>
        ) : null}
      </div>
    </Card>
  )
}
