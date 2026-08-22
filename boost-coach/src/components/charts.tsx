import { useMemo, useState, type ReactNode } from 'react'
import { cn } from '@/lib/util'

/* ————— Chart primitives —————
   Rules baked in (do not override per page):
   - Text is always ink tokens, never series colors.
   - Thin marks: 2px lines, hairline grids, 4px rounded bar ends.
   - No dual axes. Legend whenever 2+ series. Tooltips on hover.
   - Series colors come from the validated palette below, assigned in order. */

export const SERIES = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4'] as const
export const SEQ = ['#cde2fb', '#9ec5f4', '#6da7ec', '#3987e5', '#256abf', '#184f95'] as const

const GRID = '#e1e0d9'
const AXIS = '#c3c2b7'
const MUTED = '#898781'
const INK = '#161310'

export function Legend({ items, className }: { items: { label: string; color: string }[]; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-1.5', className)}>
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink2">
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: it.color }} />
          {it.label}
        </span>
      ))}
    </div>
  )
}

function Tooltip({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <div
      className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-lg bg-ink px-2.5 py-1.5 text-[11.5px] font-medium text-paperdark shadow-pop whitespace-nowrap"
      style={{ left: x, top: y - 8 }}
    >
      {children}
    </div>
  )
}

/* — Line/area trend with hover crosshair — */
export function TrendChart({
  data,
  height = 180,
  color = SERIES[0],
  yLabel,
  formatValue = (v) => String(v),
  className,
  area = true,
}: {
  data: { label: string; value: number }[]
  height?: number
  color?: string
  yLabel?: string
  formatValue?: (v: number) => string
  className?: string
  area?: boolean
}) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 560
  const H = height
  const PAD = { l: 34, r: 10, t: 12, b: 24 }
  const max = Math.max(...data.map((d) => d.value), 1)
  const niceMax = Math.max(10, Math.ceil(max / 10) * 10)
  const xw = (W - PAD.l - PAD.r) / Math.max(1, data.length - 1)
  const px = (i: number) => PAD.l + i * xw
  const py = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / niceMax)
  const path = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${px(i).toFixed(1)} ${py(d.value).toFixed(1)}`).join(' ')
  const areaPath = `${path} L ${px(data.length - 1).toFixed(1)} ${py(0)} L ${px(0)} ${py(0)} Z`
  const ticks = [0, niceMax / 2, niceMax]

  return (
    <div className={cn('relative', className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={yLabel ?? 'trend chart'}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={py(t)} y2={py(t)} stroke={GRID} strokeWidth={1} />
            <text x={PAD.l - 8} y={py(t) + 3.5} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {t}
            </text>
          </g>
        ))}
        {area && <path d={areaPath} fill={color} opacity={0.09} />}
        <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {data.map((d, i) => (
          <g key={i}>
            {(hover === i || i === data.length - 1) && (
              <circle cx={px(i)} cy={py(d.value)} r={4} fill={color} stroke="#fff" strokeWidth={2} />
            )}
            <text x={px(i)} y={H - 7} textAnchor="middle" fontSize={10.5} fill={i % 2 === 0 || data.length <= 7 ? MUTED : 'transparent'}>
              {d.label}
            </text>
            <rect
              x={px(i) - xw / 2}
              y={0}
              width={xw}
              height={H}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          </g>
        ))}
        {hover != null && (
          <g>
            <line x1={px(hover)} x2={px(hover)} y1={PAD.t} y2={H - PAD.b} stroke={AXIS} strokeWidth={1} strokeDasharray="3 3" />
            <text
              x={Math.min(Math.max(px(hover), PAD.l + 30), W - PAD.r - 30)}
              y={Math.max(py(data[hover].value) - 10, 11)}
              textAnchor="middle"
              fontSize={11}
              fontWeight={600}
              fill={INK}
              className="tnum"
            >
              {data[hover].label}: {formatValue(data[hover].value)}
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

/* — Vertical bars with hover — */
export function Bars({
  data,
  height = 160,
  color = SERIES[0],
  formatValue = (v) => String(v),
  className,
}: {
  data: { label: string; value: number }[]
  height?: number
  color?: string
  formatValue?: (v: number) => string
  className?: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 560
  const H = height
  const PAD = { l: 10, r: 10, t: 14, b: 24 }
  const max = Math.max(...data.map((d) => d.value), 1)
  const bw = Math.min(34, ((W - PAD.l - PAD.r) / data.length) * 0.58)
  const step = (W - PAD.l - PAD.r) / data.length
  const py = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max)

  return (
    <div className={cn('relative', className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="bar chart">
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={AXIS} strokeWidth={1} />
        {data.map((d, i) => {
          const x = PAD.l + i * step + (step - bw) / 2
          const y = py(d.value)
          const h = H - PAD.b - y
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={PAD.l + i * step} y={PAD.t} width={step} height={H - PAD.t - PAD.b} fill="transparent" />
              <rect
                x={x}
                y={y}
                width={bw}
                height={Math.max(2, h)}
                rx={4}
                fill={color}
                opacity={hover === null || hover === i ? 1 : 0.45}
              />
              {hover === i && (
                <text x={x + bw / 2} y={y - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={INK} className="tnum">
                  {formatValue(d.value)}
                </text>
              )}
              <text x={x + bw / 2} y={H - 7} textAnchor="middle" fontSize={10.5} fill={MUTED}>
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* — Horizontal distribution (one bar, ordered segments, 2px gaps) — */
export function DistBar({
  segments,
  className,
  showLegend = true,
  formatValue = (v) => `${Math.round(v * 100)}%`,
}: {
  segments: { label: string; value: number; color: string }[] // values sum ~1
  className?: string
  showLegend?: boolean
  formatValue?: (v: number) => string
}) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  return (
    <div className={className}>
      <div className="flex h-3.5 w-full overflow-hidden rounded-full" style={{ gap: 2 }}>
        {segments.map((s) => (
          <div
            key={s.label}
            title={`${s.label}: ${formatValue(s.value / total)}`}
            className="h-full rounded-[3px] first:rounded-l-full last:rounded-r-full"
            style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
          />
        ))}
      </div>
      {showLegend && (
        <Legend className="mt-2.5" items={segments.map((s) => ({ label: `${s.label} ${formatValue(s.value / total)}`, color: s.color }))} />
      )}
    </div>
  )
}

/* — 5-axis skill radar (single series) — */
export function Radar({
  axes,
  size = 240,
  color = SERIES[0],
  compare,
  className,
}: {
  axes: { label: string; value: number }[] // value 0–100
  size?: number
  color?: string
  compare?: { label: string; values: number[]; color: string } // optional second outline series
  className?: string
}) {
  const n = axes.length
  const H = size
  const W = size + 140 // horizontal room so side labels never clip
  const C = { x: W / 2, y: H / 2 }
  const R = H / 2 - 34
  const ang = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2
  const ptr = (i: number, r: number) => [C.x + r * Math.cos(ang(i)), C.y + r * Math.sin(ang(i))] as const
  const pt = (i: number, v: number) => ptr(i, (v / 100) * R)
  const ring = (v: number) => axes.map((_, i) => pt(i, v).join(',')).join(' ')
  const poly = axes.map((a, i) => pt(i, a.value).join(',')).join(' ')
  const cmp = compare ? compare.values.map((v, i) => pt(i, v).join(',')).join(' ') : null

  return (
    <div className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[360px]" role="img" aria-label="skill radar">
        {[25, 50, 75, 100].map((v) => (
          <polygon key={v} points={ring(v)} fill="none" stroke={GRID} strokeWidth={1} />
        ))}
        {axes.map((_, i) => {
          const [x, y] = pt(i, 100)
          return <line key={i} x1={C.x} y1={C.y} x2={x} y2={y} stroke={GRID} strokeWidth={1} />
        })}
        {cmp && <polygon points={cmp} fill="none" stroke={compare!.color} strokeWidth={2} strokeDasharray="4 4" />}
        <polygon points={poly} fill={color} opacity={0.12} />
        <polygon points={poly} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
        {axes.map((a, i) => {
          const [x, y] = pt(i, a.value)
          return <circle key={i} cx={x} cy={y} r={3.5} fill={color} stroke="#fff" strokeWidth={1.5} />
        })}
        {axes.map((a, i) => {
          const c = Math.cos(ang(i))
          const s = Math.sin(ang(i))
          const [x, y] = ptr(i, R + 12)
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor={c > 0.25 ? 'start' : c < -0.25 ? 'end' : 'middle'}
              dominantBaseline={s > 0.5 ? 'hanging' : s < -0.5 ? 'auto' : 'middle'}
              fontSize={11}
              fontWeight={600}
              fill={INK}
            >
              {a.label}
            </text>
          )
        })}
      </svg>
      {compare && (
        <Legend
          className="mt-1 justify-center"
          items={[
            { label: 'You', color },
            { label: compare.label, color: compare.color },
          ]}
        />
      )}
    </div>
  )
}

/* — Score dial (semicircle gauge for the fitness score) — */
export function ScoreDial({
  score,
  size = 200,
  className,
  label,
}: {
  score: number // 0–100
  size?: number
  className?: string
  label?: string
}) {
  const W = size
  const H = size * 0.62
  const C = { x: W / 2, y: H - 10 }
  const R = W / 2 - 14
  const arc = (from: number, to: number) => {
    const a0 = Math.PI * (1 - from)
    const a1 = Math.PI * (1 - to)
    const x0 = C.x + R * Math.cos(a0)
    const y0 = C.y - R * Math.sin(a0)
    const x1 = C.x + R * Math.cos(a1)
    const y1 = C.y - R * Math.sin(a1)
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 ${to - from > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`
  }
  const v = Math.max(0, Math.min(100, score)) / 100
  return (
    <div className={cn('relative', className)} style={{ width: W }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
        <path d={arc(0, 1)} fill="none" stroke="var(--line-2)" strokeWidth={12} strokeLinecap="round" />
        {v > 0.01 && <path d={arc(0, v)} fill="none" stroke="var(--accent)" strokeWidth={12} strokeLinecap="round" />}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <div className="display text-[40px] leading-none text-ink tnum">{Math.round(score)}</div>
        {label ? <div className="mt-1 text-[12px] font-semibold text-ink3">{label}</div> : null}
      </div>
    </div>
  )
}

/* — Tiny sparkline for table rows / stat cards — */
export function Sparkline({ data, width = 96, height = 28, color = SERIES[0], className }: { data: number[]; width?: number; height?: number; color?: string; className?: string }) {
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const span = max - min || 1
  const pts = useMemo(
    () =>
      data
        .map((v, i) => `${((i / Math.max(1, data.length - 1)) * (width - 4) + 2).toFixed(1)},${(height - 3 - ((v - min) / span) * (height - 6)).toFixed(1)}`)
        .join(' '),
    [data, width, height, min, span],
  )
  return (
    <svg width={width} height={height} className={cn('block', className)} aria-hidden>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
