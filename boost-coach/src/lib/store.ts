import { useMemo } from 'react'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AssessmentResult, CoachMessage, CoachMode, Profile, UseCase } from '@/types'
import { levelForScore } from '@/data/levels'
import { allLessonIds } from '@/data/programs'
import { clamp } from '@/lib/util'

export type EngineId = 'mock' | 'claude' | 'openai'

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

  setProfile: (p: Profile) => void
  setAssessment: (r: AssessmentResult) => void
  completeLesson: (lessonId: string) => void
  pushMessage: (mode: CoachMode, msg: CoachMessage) => void
  updateMessage: (mode: CoachMode, id: string, patch: Partial<CoachMessage>) => void
  clearChat: (mode: CoachMode) => void
  addCustomUseCase: (u: UseCase) => void
  setEngine: (e: EngineId) => void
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

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      profile: undefined,
      assessment: undefined,
      completedLessons: [],
      chat: emptyChat(),
      customUseCases: [],
      engineId: 'mock',

      setProfile: (p) => set({ profile: p }),
      setAssessment: (r) => set({ assessment: r }),
      completeLesson: (lessonId) =>
        set((s) =>
          s.completedLessons.includes(lessonId) ? s : { completedLessons: [...s.completedLessons, lessonId] },
        ),
      pushMessage: (mode, msg) => set((s) => ({ chat: { ...s.chat, [mode]: [...s.chat[mode], msg] } })),
      updateMessage: (mode, id, patch) =>
        set((s) => ({
          chat: { ...s.chat, [mode]: s.chat[mode].map((m) => (m.id === id ? { ...m, ...patch } : m)) },
        })),
      clearChat: (mode) => set((s) => ({ chat: { ...s.chat, [mode]: [] } })),
      addCustomUseCase: (u) => set((s) => ({ customUseCases: [u, ...s.customUseCases] })),
      setEngine: (e) => set({ engineId: e }),
      resetDemo: () =>
        set({
          profile: undefined,
          assessment: undefined,
          completedLessons: [],
          chat: emptyChat(),
          customUseCases: [],
          engineId: 'mock',
        }),
    }),
    {
      name: 'boost-coach-v1',
      storage: createJSONStorage(safeStorage),
    },
  ),
)

/* — Derived selectors (plain functions over the store state) — */

/* Live score = assessment score + 1.5 points per completed lesson, capped.
   Deterministic and visibly moves as you train. */
export function currentScore(s: Pick<AppState, 'assessment' | 'completedLessons'>): number {
  const base = s.assessment?.score ?? 0
  return clamp(Math.round(base + s.completedLessons.length * 1.5), 0, 100)
}

export function useScore(): number {
  return useApp((s) => currentScore({ assessment: s.assessment, completedLessons: s.completedLessons }))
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

/* Streak: deterministic demo streak seeded by profile creation, so the app
   feels lived-in without tracking real days in a testing build. */
export function useStreak(): number {
  const profile = useApp((s) => s.profile)
  const lessons = useApp((s) => s.completedLessons.length)
  if (!profile) return 0
  return clamp(3 + lessons, 1, 60)
}
