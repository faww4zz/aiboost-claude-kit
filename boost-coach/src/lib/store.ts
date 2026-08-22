import { useMemo } from 'react'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AssessmentResult, CoachMessage, CoachMode, DayLog, Profile, SavedPrompt, UseCase, Win } from '@/types'
import { levelForScore } from '@/data/levels'
import { allLessonIds } from '@/data/programs'
import { clamp } from '@/lib/util'

export type EngineId = 'mock' | 'claude' | 'openai'
export type RepKind = 'coach' | 'practice' | 'lesson' | 'review' | 'win' | 'usecase'

/* Spaced retrieval intervals after lesson completion (days). Two delayed
   checks per lesson: recognition fades in days, so the check comes back
   when forgetting starts, not seconds after reading. */
export const REVIEW_INTERVALS_DAYS = [3, 14]

export function dayKey(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

interface AppState {
  profile?: Profile
  assessment?: AssessmentResult
  completedLessons: string[]
  chat: Record<CoachMode, CoachMessage[]>
  customUseCases: UseCase[]
  engineId: EngineId
  /* Provider API keys deliberately have no home in this store: they live
     server-side behind the backend worker in production, never in the
     browser. See src/config/automations.ts and docs/PRODUCTION.md. */

  /* — the daily loop — */
  dailyLog: Record<string, DayLog> // dayKey → reps done that day
  wins: Win[]
  savedPrompts: SavedPrompt[]
  reviews: Record<string, { dueAt: number; stage: number }> // lessonId → next spaced check
  reviewsDone: number
  pendingQuestion?: string // one-tap ask: Home hands the question to Coach, which auto-sends it

  setProfile: (p: Profile) => void
  setAssessment: (r: AssessmentResult) => void
  completeLesson: (lessonId: string) => void
  pushMessage: (mode: CoachMode, msg: CoachMessage) => void
  updateMessage: (mode: CoachMode, id: string, patch: Partial<CoachMessage>) => void
  clearChat: (mode: CoachMode) => void
  addCustomUseCase: (u: UseCase) => void
  setEngine: (e: EngineId) => void
  logRep: (kind: RepKind) => void
  addWin: (w: Win) => void
  updateWin: (id: string, patch: Partial<Win>) => void
  savePrompt: (p: SavedPrompt) => void
  completeReview: (lessonId: string) => void
  setPendingQuestion: (q?: string) => void
  resetDemo: () => void
}

/* localStorage can throw (private windows, blocked storage). Never let
   persistence break the app. */
const safeStorage = () => {
  try {
    const t = '__boost_probe__'
    localStorage.setItem(t, '1')
    localStorage.removeItem(t)
    return localStorage
  } catch {
    const mem = new Map<string, string>()
    return {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    } as Storage
  }
}

const emptyChat = (): Record<CoachMode, CoachMessage[]> => ({ coach: [], practice: [], discover: [] })

const DAY_MS = 24 * 60 * 60 * 1000

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      profile: undefined,
      assessment: undefined,
      completedLessons: [],
      chat: emptyChat(),
      customUseCases: [],
      engineId: 'mock',
      dailyLog: {},
      wins: [],
      savedPrompts: [],
      reviews: {},
      reviewsDone: 0,
      pendingQuestion: undefined,

      setProfile: (p) => set({ profile: p }),
      setAssessment: (r) => set({ assessment: r }),
      completeLesson: (lessonId) =>
        set((s) => {
          if (s.completedLessons.includes(lessonId)) return s
          return {
            completedLessons: [...s.completedLessons, lessonId],
            // schedule the first delayed check
            reviews: { ...s.reviews, [lessonId]: { dueAt: Date.now() + REVIEW_INTERVALS_DAYS[0] * DAY_MS, stage: 0 } },
            dailyLog: bumpDay(s.dailyLog, 'lesson'),
          }
        }),
      pushMessage: (mode, msg) => set((s) => ({ chat: { ...s.chat, [mode]: [...s.chat[mode], msg] } })),
      updateMessage: (mode, id, patch) =>
        set((s) => ({
          chat: { ...s.chat, [mode]: s.chat[mode].map((m) => (m.id === id ? { ...m, ...patch } : m)) },
        })),
      clearChat: (mode) => set((s) => ({ chat: { ...s.chat, [mode]: [] } })),
      addCustomUseCase: (u) =>
        set((s) => ({ customUseCases: [u, ...s.customUseCases], dailyLog: bumpDay(s.dailyLog, 'usecase') })),
      setEngine: (e) => set({ engineId: e }),
      logRep: (kind) => set((s) => ({ dailyLog: bumpDay(s.dailyLog, kind) })),
      addWin: (w) => set((s) => ({ wins: [w, ...s.wins], dailyLog: bumpDay(s.dailyLog, 'win') })),
      updateWin: (id, patch) => set((s) => ({ wins: s.wins.map((w) => (w.id === id ? { ...w, ...patch } : w)) })),
      savePrompt: (p) => set((s) => ({ savedPrompts: [p, ...s.savedPrompts] })),
      completeReview: (lessonId) =>
        set((s) => {
          const cur = s.reviews[lessonId]
          const next = { ...s.reviews }
          if (cur && cur.stage + 1 < REVIEW_INTERVALS_DAYS.length) {
            next[lessonId] = { dueAt: Date.now() + REVIEW_INTERVALS_DAYS[cur.stage + 1] * DAY_MS, stage: cur.stage + 1 }
          } else {
            delete next[lessonId]
          }
          return { reviews: next, reviewsDone: s.reviewsDone + 1, dailyLog: bumpDay(s.dailyLog, 'review') }
        }),
      setPendingQuestion: (q) => set({ pendingQuestion: q }),
      resetDemo: () =>
        set({
          profile: undefined,
          assessment: undefined,
          completedLessons: [],
          chat: emptyChat(),
          customUseCases: [],
          engineId: 'mock',
          dailyLog: {},
          wins: [],
          savedPrompts: [],
          reviews: {},
          reviewsDone: 0,
          pendingQuestion: undefined,
        }),
    }),
    {
      name: 'boost-coach-v1',
      storage: createJSONStorage(safeStorage),
    },
  ),
)

function bumpDay(log: Record<string, DayLog>, kind: string): Record<string, DayLog> {
  const k = dayKey()
  const cur = log[k] ?? { reps: 0, kinds: [] }
  return { ...log, [k]: { reps: cur.reps + 1, kinds: cur.kinds.includes(kind) ? cur.kinds : [...cur.kinds, kind] } }
}

/* — Derived selectors — */

/* Live score: assessment base + 1.5 per lesson + 1 per logged win + 0.5 per
   spaced review passed, capped. The number the person watches must be able
   to move a little on every single rep. */
export function currentScore(
  s: Pick<AppState, 'assessment' | 'completedLessons' | 'wins' | 'reviewsDone'>,
): number {
  const base = s.assessment?.score ?? 0
  const gain = s.completedLessons.length * 1.5 + s.wins.length * 1 + s.reviewsDone * 0.5
  return clamp(Math.round(base + gain), 0, 100)
}

export function useScore(): number {
  return useApp((s) =>
    currentScore({
      assessment: s.assessment,
      completedLessons: s.completedLessons,
      wins: s.wins,
      reviewsDone: s.reviewsDone,
    }),
  )
}

export function useLevel() {
  const score = useScore()
  return levelForScore(score)
}

export function useProgressPct(): number {
  const done = useApp((s) => s.completedLessons.length)
  const total = Math.max(1, allLessonIds().length)
  return clamp(Math.round((done / total) * 100), 0, 100)
}

/* Coach quality: share of rated coach replies marked helpful, across all
   modes. Production aggregates this org-wide and feeds coach tuning. */
export function useCoachQuality(): { up: number; down: number; total: number; pct: number } {
  const chat = useApp((s) => s.chat)
  return useMemo(() => {
    let up = 0
    let down = 0
    for (const mode of Object.keys(chat) as (keyof typeof chat)[]) {
      for (const m of chat[mode]) {
        if (m.role !== 'coach' || !m.rating) continue
        if (m.rating === 'up') up += 1
        else down += 1
      }
    }
    const total = up + down
    return { up, down, total, pct: total ? Math.round((up / total) * 100) : 0 }
  }, [chat])
}

/* — The streak, rebuilt with mercy —
   A day counts when at least one rep was logged. Weekends never break it
   (this is a workplace product), and up to two missed weekdays per month
   are auto-frozen rather than fatal. Loss aversion with forgiveness. */
export interface StreakInfo {
  days: number
  activeToday: boolean
  daysThisWeek: number // Mon–Fri reps this week
  freezesLeft: number // of 2 per month
}

export function computeStreak(dailyLog: Record<string, DayLog>, now = new Date()): StreakInfo {
  const active = (d: Date) => (dailyLog[dayKey(d)]?.reps ?? 0) > 0
  const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6

  const monthKey = `${now.getFullYear()}-${now.getMonth()}`
  let freezesUsed = 0
  let days = 0
  const cursor = new Date(now)
  const activeToday = active(cursor)
  if (!activeToday) cursor.setDate(cursor.getDate() - 1) // an idle today doesn't break yesterday's streak

  for (let i = 0; i < 366; i++) {
    if (active(cursor)) {
      days += 1
    } else if (isWeekend(cursor)) {
      // weekends are free
    } else {
      const cursorMonth = `${cursor.getFullYear()}-${cursor.getMonth()}`
      if (cursorMonth === monthKey && freezesUsed < 2 && days > 0) {
        freezesUsed += 1 // freeze bridges a single missed weekday
      } else {
        break
      }
    }
    cursor.setDate(cursor.getDate() - 1)
  }

  // Mon–Fri of the current week
  const monday = new Date(now)
  const shift = (now.getDay() + 6) % 7
  monday.setDate(now.getDate() - shift)
  let daysThisWeek = 0
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    if (d > now) break
    if (active(d)) daysThisWeek += 1
  }

  return { days, activeToday, daysThisWeek, freezesLeft: Math.max(0, 2 - freezesUsed) }
}

export function useStreakInfo(): StreakInfo {
  const dailyLog = useApp((s) => s.dailyLog)
  return useMemo(() => computeStreak(dailyLog), [dailyLog])
}

/* Back-compat: the plain day count. */
export function useStreak(): number {
  return useStreakInfo().days
}

/* Reps + minutes saved rollups for Home/Progress/HQ tiles. */
export function useWinTotals(): { count: number; minutesPerWeek: number; confirmed: number } {
  const wins = useApp((s) => s.wins)
  return useMemo(
    () => ({
      count: wins.length,
      minutesPerWeek: wins.reduce((a, w) => a + w.minutesSaved, 0),
      confirmed: wins.filter((w) => w.managerStatus === 'confirmed').length,
    }),
    [wins],
  )
}

/* Lessons due for a spaced check right now. */
export function useDueReviews(): string[] {
  const reviews = useApp((s) => s.reviews)
  return useMemo(
    () =>
      Object.entries(reviews)
        .filter(([, r]) => r.dueAt <= Date.now())
        .map(([id]) => id),
    [reviews],
  )
}
