import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'
import { cn, initials } from '@/lib/util'
import { Zap } from 'lucide-react'

/* ————— Boost Coach UI kit —————
   Warm paper, warm ink, one vermilion accent. Everything rounded-lg to
   rounded-2xl, hairline borders, soft shadows. Compose these; don't restyle
   them per page. */

type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost' | 'dark'
type ButtonSize = 'sm' | 'md' | 'lg'

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }
>(function Button({ className, variant = 'primary', size = 'md', ...props }, ref) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-ui font-semibold transition-all duration-150 select-none',
        'disabled:opacity-45 disabled:pointer-events-none active:translate-y-px',
        size === 'sm' && 'h-8 px-3 text-[13px] rounded-lg',
        size === 'md' && 'h-10 px-4 text-sm rounded-xl',
        size === 'lg' && 'h-12 px-6 text-[15px] rounded-xl',
        variant === 'primary' && 'bg-ink text-paperdark hover:bg-[#2a251f]',
        variant === 'accent' && 'bg-accent text-white hover:bg-accentink',
        variant === 'outline' && 'bg-card text-ink hairline hover:bg-paper',
        variant === 'ghost' && 'text-ink2 hover:text-ink hover:bg-line2/60',
        variant === 'dark' && 'bg-paperdark text-ink hover:bg-white',
        className,
      )}
      {...props}
    />
  )
})

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('bg-card rounded-2xl hairline shadow-card', className)} {...props} />
}

export function Eyebrow({ className, children, accent }: { className?: string; children: ReactNode; accent?: boolean }) {
  return <div className={cn('eyebrow', accent ? 'text-accentink' : 'text-ink3', className)}>{children}</div>
}

export function Badge({
  className,
  children,
  tone = 'neutral',
}: {
  className?: string
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'good' | 'warn' | 'dark'
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold leading-5',
        tone === 'neutral' && 'bg-line2 text-ink2',
        tone === 'accent' && 'bg-accentsoft text-accentink',
        tone === 'good' && 'bg-[#e6f4e6] text-[#006300]',
        tone === 'warn' && 'bg-[#fdf3e0] text-[#8a5a00]',
        tone === 'dark' && 'bg-ink text-paperdark',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Chip({
  active,
  className,
  children,
  onClick,
}: {
  active?: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'h-8 shrink-0 rounded-full px-3.5 text-[13px] font-medium transition-colors',
        active ? 'bg-ink text-paperdark' : 'bg-card text-ink2 hairline hover:text-ink hover:bg-paper',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function ProgressBar({
  value,
  className,
  tone = 'ink',
}: {
  value: number // 0–100
  className?: string
  tone?: 'ink' | 'accent' | 'good'
}) {
  return (
    <div className={cn('h-1.5 w-full rounded-full bg-line2 overflow-hidden', className)}>
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-500',
          tone === 'ink' && 'bg-ink',
          tone === 'accent' && 'bg-accent',
          tone === 'good' && 'bg-good',
        )}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}

export function Stat({
  label,
  value,
  sub,
  className,
}: {
  label: string
  value: ReactNode
  sub?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="text-[12px] font-medium text-ink3">{label}</div>
      <div className="mt-1 text-[26px] leading-8 font-semibold tracking-tight tnum">{value}</div>
      {sub ? <div className="mt-0.5 text-[12.5px] text-ink2">{sub}</div> : null}
    </div>
  )
}

export function Avatar({ name, className, dark }: { name: string; className?: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold',
        dark ? 'bg-darkcard text-paperdark hairline-dark' : 'bg-accentsoft text-accentink',
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </div>
  )
}

export function CoachDot({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-card',
        size === 'sm' && 'h-7 w-7',
        size === 'md' && 'h-9 w-9',
        size === 'lg' && 'h-12 w-12',
        className,
      )}
      aria-label="Aida, your AI coach"
    >
      <Zap className={cn(size === 'sm' ? 'h-3.5 w-3.5' : size === 'md' ? 'h-[18px] w-[18px]' : 'h-6 w-6')} fill="currentColor" strokeWidth={0} />
    </div>
  )
}

export function Logo({ dark, className, compact }: { dark?: boolean; className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
        <Zap className="h-4 w-4" fill="currentColor" strokeWidth={0} />
      </span>
      {!compact && (
        <span className={cn('font-ui text-[15.5px] font-bold tracking-tight', dark ? 'text-paperdark' : 'text-ink')}>
          Boost Coach
          <span className={cn('ml-2 align-middle text-[10px] font-bold uppercase tracking-[0.12em]', dark ? 'text-muteddark' : 'text-ink3')}>
            by AIBC
          </span>
        </span>
      )}
    </span>
  )
}

export function TestingPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-[#fdf3e0] px-2.5 py-1 text-[11px] font-semibold text-[#8a5a00]',
        className,
      )}
      title="Coach responses are simulated. Production connects your API keys in Settings."
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#b97800]" />
      Testing build
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  className,
  align = 'left',
  dark,
}: {
  eyebrow?: string
  title: ReactNode
  sub?: ReactNode
  className?: string
  align?: 'left' | 'center'
  dark?: boolean
}) {
  return (
    <div className={cn(align === 'center' && 'text-center mx-auto max-w-2xl', className)}>
      {eyebrow ? <Eyebrow accent className="mb-3">{eyebrow}</Eyebrow> : null}
      <h2 className={cn('display text-[clamp(26px,3.4vw,40px)] leading-[1.08]', dark ? 'text-paperdark' : 'text-ink')}>{title}</h2>
      {sub ? <p className={cn('mt-3.5 text-[15.5px] leading-relaxed', dark ? 'text-muteddark' : 'text-ink2')}>{sub}</p> : null}
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  body,
  action,
  className,
}: {
  icon?: ReactNode
  title: string
  body?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-paper/60 px-6 py-12 text-center', className)}>
      {icon ? <div className="mb-3 text-ink3">{icon}</div> : null}
      <div className="text-[15px] font-semibold text-ink">{title}</div>
      {body ? <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-ink2">{body}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

export function LevelBadge({ levelName, score, className }: { levelName: string; score?: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-paperdark', className)}>
      <Zap className="h-3 w-3 text-accent" fill="currentColor" strokeWidth={0} />
      {levelName}
      {score != null && <span className="tnum text-muteddark">· {score}</span>}
    </span>
  )
}
