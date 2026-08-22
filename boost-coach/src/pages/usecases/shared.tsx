import { RefreshCw } from 'lucide-react'
import { Badge } from '@/components/ui'
import { UPDATED_FOR } from '@/data/site'
import { cn, initials } from '@/lib/util'

/* Small pieces shared by the Use Case Studio card, detail panel, and wizard. */

/* Freshness stamp: visible proof the recipe was re-tested against current
   models. Renders nothing for content without a stamp. */
export function FreshnessBadge({ id, className }: { id: string; className?: string }) {
  const stamp = UPDATED_FOR[id]
  if (!stamp) return null
  return (
    <Badge className={className}>
      <RefreshCw className="h-3 w-3" />
      Updated · {stamp}
    </Badge>
  )
}

export const TOOLS = ['Any chat AI', 'Claude', 'ChatGPT', 'Copilot', 'Gemini'] as const

export const DIFF_LABEL: Record<1 | 2 | 3, string> = { 1: 'Starter', 2: 'Solid', 3: 'Advanced' }

export function DifficultyDots({ level, className }: { level: 1 | 2 | 3; className?: string }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1', className)}
      title={`Difficulty: ${DIFF_LABEL[level]}`}
      role="img"
      aria-label={`Difficulty ${level} of 3, ${DIFF_LABEL[level].toLowerCase()}`}
    >
      {([1, 2, 3] as const).map((i) => (
        <span key={i} className={cn('h-1.5 w-1.5 rounded-full', i <= level ? 'bg-accent' : 'bg-line')} />
      ))}
    </span>
  )
}

export function MiniAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accentsoft text-[10px] font-bold text-accentink',
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </span>
  )
}
