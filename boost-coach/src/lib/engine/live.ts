import type { CoachEngine, CoachContext, EngineChunk } from './types'
import type { CoachMessage } from '@/types'

/* Production engine. Not wired in the testing build.

   The contract (see src/config/automations.ts, slug "coach-reply", and
   docs/PRODUCTION.md):

   1. The browser NEVER holds a provider key. respond() calls the backend
      worker's coach-reply automation (POST {API_BASE}/automations/coach-reply
      with { history, ctx }, response streamed as SSE or a Trigger.dev
      Realtime stream).
   2. The backend owns ANTHROPIC_API_KEY, builds the system prompt from
      ctx (mode, profile, score, level, org AI policy), calls the Anthropic
      Messages API with stream: true, and forwards deltas.
   3. Each stream event maps 1:1 onto EngineChunk exactly as MockCoachEngine
      emits them: text deltas, then cards/suggestions, then done. The UI
      needs no changes when this goes live.

   Implementing this file plus the backend automation is the entire
   mock-to-live switch. */

export class LiveCoachEngine implements CoachEngine {
  readonly id: 'claude' | 'openai'

  constructor(provider: 'claude' | 'openai') {
    this.id = provider
  }

  // eslint-disable-next-line require-yield
  async *respond(_history: CoachMessage[], _ctx: CoachContext): AsyncGenerator<EngineChunk> {
    throw new Error(
      'Live engine is not connected in the testing build. The coach-reply automation (see Settings → Coach engine) ships with the production backend; switch back to the simulated coach to keep the demo talking.',
    )
  }
}
