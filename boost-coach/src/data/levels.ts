import type { Level, LevelId } from '@/types'

export const LEVELS: Level[] = [
  {
    id: 'observer',
    name: 'Observer',
    band: [0, 20],
    tagline: 'Watching from the side',
    description: 'AI is not part of any task yet. You have seen it, maybe tried it once, and gone back to the old way.',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    band: [21, 45],
    tagline: 'One-off tasks, no habits',
    description: 'You reach for AI now and then: a draft here, a summary there. Nothing repeatable, and results are hit or miss.',
  },
  {
    id: 'operator',
    name: 'Operator',
    band: [46, 70],
    tagline: 'Daily use, reliable results',
    description: 'AI is in your daily flow. Your prompts work, you know when to trust output, and you own a few workflows.',
  },
  {
    id: 'architect',
    name: 'Architect',
    band: [71, 88],
    tagline: 'Builds workflows and agents',
    description: 'You redesign work around AI: multi-step workflows, agents on repeat tasks, and judgment about where AI fits.',
  },
  {
    id: 'multiplier',
    name: 'Multiplier',
    band: [89, 100],
    tagline: 'Raises the whole team',
    description: 'Your use cases get adopted by others. You coach teammates, set the standard, and compound the gains.',
  },
]

export function levelForScore(score: number): Level {
  const s = Math.max(0, Math.min(100, Math.round(score)))
  return LEVELS.find((l) => s >= l.band[0] && s <= l.band[1]) ?? LEVELS[0]
}

export function nextLevel(id: LevelId): Level | undefined {
  const i = LEVELS.findIndex((l) => l.id === id)
  return LEVELS[i + 1]
}

/* Workforce benchmark distribution (share of workforce per level).
   Mock data modeled on published AI-proficiency research: most of the
   workforce experiments, almost nobody operates daily. */
export const BENCHMARK_DIST: Record<LevelId, number> = {
  observer: 0.21,
  explorer: 0.53,
  operator: 0.2,
  architect: 0.045,
  multiplier: 0.015,
}
