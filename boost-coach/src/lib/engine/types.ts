import type { CoachCard, CoachMessage, CoachMode, Profile } from '@/types'

/* The seam between the product and any AI provider.
   The UI only ever talks to a CoachEngine. The testing build ships
   MockCoachEngine; production implements LiveCoachEngine over a real API. */

export interface CoachContext {
  mode: CoachMode
  profile?: Profile
  score?: number
  levelId?: string
  levelName?: string
}

export type EngineChunk =
  | { type: 'text'; delta: string }
  | { type: 'card'; card: CoachCard }
  | { type: 'suggestions'; items: string[] }
  | { type: 'done' }

export interface CoachEngine {
  readonly id: 'mock' | 'claude' | 'openai'
  respond(history: CoachMessage[], ctx: CoachContext): AsyncGenerator<EngineChunk>
}
