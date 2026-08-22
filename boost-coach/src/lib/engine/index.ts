import { MockCoachEngine } from './mock'
import { LiveCoachEngine } from './live'
import type { CoachEngine } from './types'

export type { CoachEngine, CoachContext, EngineChunk } from './types'
export { scorePrompt } from './mock'

const mock = new MockCoachEngine()

export function getEngine(engineId: 'mock' | 'claude' | 'openai'): CoachEngine {
  if (engineId === 'mock') return mock
  return new LiveCoachEngine(engineId)
}
