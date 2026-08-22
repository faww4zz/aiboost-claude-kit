import type { CoachEngine, CoachContext, EngineChunk } from './types'
import type { CoachMessage } from '@/types'

/* Production engine. Not wired in the testing build.

   To go live later:
   1. Add your key in Settings → Integrations (stored in the local store for
      dev; production should proxy through a backend, never ship keys to the
      browser).
   2. Implement respond() below: stream from your provider
      (e.g. Anthropic Messages API with stream: true), mapping text deltas to
      { type: 'text', delta } chunks.
   3. Build the system prompt from ctx: mode, profile, score, level, plus the
      relevant coach persona and your AI policy.
   The UI needs no changes: it already consumes the EngineChunk stream. */

export class LiveCoachEngine implements CoachEngine {
  readonly id: 'claude' | 'openai'

  constructor(provider: 'claude' | 'openai') {
    this.id = provider
  }

  // eslint-disable-next-line require-yield
  async *respond(_history: CoachMessage[], _ctx: CoachContext): AsyncGenerator<EngineChunk> {
    throw new Error(
      'Live engine is not connected in the testing build. Add an API key in Settings → Integrations and implement LiveCoachEngine.respond().',
    )
  }
}
