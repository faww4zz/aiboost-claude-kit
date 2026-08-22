import type { CoachEngine, CoachContext, EngineChunk } from './types'
import type { CoachMessage, PracticeRubric } from '@/types'
import {
  WELCOME,
  INTENTS,
  FALLBACKS,
  SUGGESTIONS_BY_MODE,
  PRACTICE_FEEDBACK,
  DISCOVER_STAGES,
  DISCOVER_CLOSING,
} from '@/data/coach-scripts'
import { USECASES } from '@/data/usecases'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function fill(template: string, ctx: CoachContext): string {
  return template
    .replaceAll('{name}', ctx.profile?.name?.split(' ')[0] ?? 'there')
    .replaceAll('{level}', ctx.levelName ?? 'Explorer')
    .replaceAll('{score}', String(ctx.score ?? '—'))
    .replaceAll('{dept}', ctx.profile?.dept ?? 'your team')
    .replaceAll('{role}', ctx.profile?.role ?? 'your role')
}

/* Heuristic prompt scoring for Practice mode. Deterministic, explainable,
   and honest about being a heuristic: production replaces this with a
   model-graded rubric via LiveCoachEngine. */
export function scorePrompt(prompt: string): PracticeRubric {
  const p = prompt.toLowerCase()
  const words = prompt.trim().split(/\s+/).filter(Boolean)

  const startsWithVerb = /^(write|draft|create|summarize|summarise|compare|rewrite|analyze|analyse|list|generate|translate|explain|review|extract|plan|outline|make)\b/.test(p.trim())
  const clarity = Math.min(5, (startsWithVerb ? 2 : 0) + (words.length >= 8 ? 2 : words.length >= 4 ? 1 : 0) + (/\b(deliver|output|result|produce)\b/.test(p) ? 1 : 0))

  const hasAudience = /\b(for|to|audience|client|customer|boss|team|manager|linkedin|reader)\b/.test(p)
  const hasSituation = /\b(because|situation|context|background|we |our |after|since|delay|launch|issue)\b/.test(p)
  const context = Math.min(5, (hasAudience ? 2 : 0) + (hasSituation ? 2 : 0) + (words.length > 25 ? 1 : 0))

  const hasLength = /\b(\d+\s*(words?|sentences?|paragraphs?|bullets?|points?|lines?)|short|brief|concise|max)\b/.test(p)
  const hasTone = /\b(tone|formal|casual|direct|friendly|professional|no jargon|plain)\b/.test(p)
  const hasAvoid = /\b(avoid|don't|do not|without|never|exclude)\b/.test(p)
  const constraints = Math.min(5, (hasLength ? 2 : 0) + (hasTone ? 2 : 0) + (hasAvoid ? 1 : 0))

  const hasFormat = /\b(table|bullet|list|json|markdown|subject line|sections?|headings?|format|template|columns?)\b/.test(p)
  const format = Math.min(5, (hasFormat ? 4 : 0) + (/\b(then|first|finally|structure)\b/.test(p) ? 1 : 0))

  const overall = Math.round(((clarity + context + constraints + format) / 20) * 100)

  const notes: string[] = []
  notes.push(clarity >= 3 ? PRACTICE_FEEDBACK.strong.clarity : PRACTICE_FEEDBACK.weak.clarity)
  notes.push(context >= 3 ? PRACTICE_FEEDBACK.strong.context : PRACTICE_FEEDBACK.weak.context)
  notes.push(constraints >= 3 ? PRACTICE_FEEDBACK.strong.constraints : PRACTICE_FEEDBACK.weak.constraints)
  notes.push(format >= 3 ? PRACTICE_FEEDBACK.strong.format : PRACTICE_FEEDBACK.weak.format)

  const stronger = buildStrongerPrompt(prompt, { hasAudience, hasLength, hasTone, hasFormat })

  return { clarity, context, constraints, format, overall, notes, strongerPrompt: stronger }
}

function buildStrongerPrompt(
  original: string,
  f: { hasAudience: boolean; hasLength: boolean; hasTone: boolean; hasFormat: boolean },
): string {
  const core = original.trim().replace(/[.?!]*$/, '')
  const parts = [core]
  if (!f.hasAudience) parts.push('Audience: [WHO READS THIS]. Situation: [ONE SENTENCE OF CONTEXT]')
  if (!f.hasLength) parts.push('Length: max [N] words')
  if (!f.hasTone) parts.push('Tone: direct, no corporate filler')
  if (!f.hasFormat) parts.push('Format: [e.g. subject line + 2 short paragraphs]')
  return parts.join('.\n') + '.'
}

export class MockCoachEngine implements CoachEngine {
  readonly id = 'mock' as const

  async *respond(history: CoachMessage[], ctx: CoachContext): AsyncGenerator<EngineChunk> {
    const userMsgs = history.filter((m) => m.role === 'user')
    const last = userMsgs[userMsgs.length - 1]?.text ?? ''

    // thinking pause before first token
    await sleep(500 + Math.random() * 400)

    if (ctx.mode === 'practice') {
      yield* this.practice(last, ctx)
      return
    }
    if (ctx.mode === 'discover') {
      yield* this.discover(userMsgs.length, ctx)
      return
    }
    yield* this.coach(last, userMsgs.length, ctx)
  }

  private async *stream(text: string): AsyncGenerator<EngineChunk> {
    // stream in word groups for a natural cadence
    const tokens = text.split(/(\s+)/)
    let buf = ''
    for (const t of tokens) {
      buf += t
      if (buf.length >= 7) {
        yield { type: 'text', delta: buf }
        buf = ''
        await sleep(14 + Math.random() * 26)
      }
    }
    if (buf) yield { type: 'text', delta: buf }
  }

  private async *coach(last: string, userCount: number, ctx: CoachContext): AsyncGenerator<EngineChunk> {
    // first open: welcome
    if (userCount === 0) {
      const t = ctx.profile && ctx.levelId
        ? WELCOME.byLevel[ctx.levelId as keyof typeof WELCOME.byLevel] ?? WELCOME.noProfile
        : WELCOME.noProfile
      yield* this.stream(fill(t, ctx))
      yield { type: 'suggestions', items: SUGGESTIONS_BY_MODE.coach }
      yield { type: 'done' }
      return
    }

    const lower = last.toLowerCase()
    const intent = INTENTS.find((i) => i.keywords.some((k) => lower.includes(k)))
    if (intent) {
      yield* this.stream(fill(intent.reply, ctx))
      if (intent.card) yield { type: 'card', card: intent.card }
      yield { type: 'suggestions', items: intent.suggestions ?? SUGGESTIONS_BY_MODE.coach }
      yield { type: 'done' }
      return
    }

    const fallback = FALLBACKS[userCount % FALLBACKS.length]
    yield* this.stream(fill(fallback, ctx))
    yield { type: 'suggestions', items: SUGGESTIONS_BY_MODE.coach }
    yield { type: 'done' }
  }

  private async *practice(last: string, ctx: CoachContext): AsyncGenerator<EngineChunk> {
    if (!last.trim()) {
      yield* this.stream(fill('Paste any prompt you\'ve used this week and I\'ll score it on clarity, context, constraints, and format, then rewrite it stronger.', ctx))
      yield { type: 'suggestions', items: SUGGESTIONS_BY_MODE.practice }
      yield { type: 'done' }
      return
    }
    // Strip a leading "score this prompt:" instruction if present
    const target = last.replace(/^.*?(score|check|review)\s+(this\s+)?prompt:?\s*/i, '').trim() || last
    const r = scorePrompt(target)
    const bars = (n: number) => '●'.repeat(n) + '○'.repeat(5 - n)
    const text = [
      PRACTICE_FEEDBACK.intro,
      '',
      `Clarity ${bars(r.clarity)}  ${r.notes[0]}`,
      `Context ${bars(r.context)}  ${r.notes[1]}`,
      `Constraints ${bars(r.constraints)}  ${r.notes[2]}`,
      `Format ${bars(r.format)}  ${r.notes[3]}`,
      '',
      `Overall: ${r.overall}/100.`,
      '',
      'A stronger version:',
      r.strongerPrompt,
      '',
      PRACTICE_FEEDBACK.closing,
    ].join('\n')
    yield* this.stream(text)
    yield { type: 'card', card: { kind: 'score', title: `Prompt score: ${r.overall}/100`, note: 'Practice makes Operators' } }
    yield { type: 'suggestions', items: ['Score another prompt', 'Why did context score low?', 'Give me a template for my role'] }
    yield { type: 'done' }
  }

  private async *discover(userCount: number, ctx: CoachContext): AsyncGenerator<EngineChunk> {
    const stage = Math.min(userCount, DISCOVER_STAGES.length)
    if (stage < DISCOVER_STAGES.length) {
      yield* this.stream(fill(DISCOVER_STAGES[stage], ctx))
      yield { type: 'suggestions', items: stage === 0 ? SUGGESTIONS_BY_MODE.discover : [] }
      yield { type: 'done' }
      return
    }
    // closing: recommend two use cases matched to dept
    yield* this.stream(fill(DISCOVER_CLOSING, ctx))
    const dept = ctx.profile?.dept
    const matches = [
      ...USECASES.filter((u) => u.dept === dept),
      ...USECASES.filter((u) => u.dept === 'All'),
      ...USECASES,
    ]
    const seen = new Set<string>()
    const top = matches.filter((u) => (seen.has(u.id) ? false : (seen.add(u.id), true))).slice(0, 2)
    for (const u of top) {
      yield {
        type: 'card',
        card: { kind: 'usecase', refId: u.id, title: u.title, note: `Saves ~${u.minutesSavedPerWeek} min/week · ${u.tool}` },
      }
      await sleep(250)
    }
    yield { type: 'suggestions', items: ['Open the first one', 'Neither fits, keep looking', 'How do I build my own?'] }
    yield { type: 'done' }
  }
}
