import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Check, GraduationCap, Gauge, Lightbulb, RotateCcw, Send, ThumbsDown, ThumbsUp, Zap } from 'lucide-react'
import { Badge, Button, Card, Chip, CoachDot } from '@/components/ui'
import { useApp, useLevel, useScore } from '@/lib/store'
import { getEngine, type CoachContext } from '@/lib/engine'
import { SUGGESTIONS_BY_MODE } from '@/data/coach-scripts'
import { TESTING_NOTICE } from '@/data/site'
import { cn, uid } from '@/lib/util'
import type { CoachCard, CoachMessage, CoachMode } from '@/types'

/* ————— Coach chat surface —————
   Aida lives here. Three modes over one engine stream; per-mode history
   persists in the store. The UI only ever consumes EngineChunk events. */

const MODE_ORDER: CoachMode[] = ['coach', 'practice', 'discover']

const MODE_META: Record<CoachMode, { label: string; hint: string; placeholder: string }> = {
  coach: {
    label: 'Coaching',
    hint: 'Ask about real work. Aida coaches on the task in front of you.',
    placeholder: 'Ask Aida about the work on your desk',
  },
  practice: {
    label: 'Practice',
    hint: "Paste any prompt, I'll score it and rewrite it stronger.",
    placeholder: 'Paste a prompt you used this week',
  },
  discover: {
    label: 'Discover',
    hint: 'Three quick questions, then use cases matched to your week.',
    placeholder: 'Type your answer',
  },
}

const ENGINE_ERROR_TEXT =
  "I can't reach the live engine in this testing build. Switch the engine back to the simulated coach in Settings and we'll pick up right here."

/* Practice replies carry "Overall: NN/100" and "A stronger version:" followed
   by the rewrite. Both parsers fail soft: no match, no crash, score 0. */
function extractOverallScore(reply: string): number {
  const m = reply.match(/Overall:\s*(\d+)\s*\/\s*100/i)
  return m ? Number(m[1]) : 0
}

function extractStrongerVersion(reply: string): string | undefined {
  const lines = reply.split('\n')
  const start = lines.findIndex((l) => l.trim().toLowerCase().startsWith('a stronger version:'))
  if (start < 0) return undefined
  const collected: string[] = []
  for (let i = start + 1; i < lines.length; i++) {
    if (!lines[i].trim()) break
    collected.push(lines[i])
  }
  const joined = collected.join('\n').trim()
  return joined || undefined
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1" aria-label="Aida is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink3"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </span>
  )
}

function CardView({ card }: { card: CoachCard }) {
  const Icon = card.kind === 'lesson' ? GraduationCap : card.kind === 'usecase' ? Lightbulb : Gauge
  const to =
    card.kind === 'lesson' && card.refId
      ? `/app/skills/${card.refId}`
      : card.kind === 'usecase'
        ? '/app/usecases'
        : undefined
  return (
    <Card className="flex max-w-[85%] items-center gap-3 p-3">
      <span className="shrink-0 rounded-lg bg-accentsoft p-2 text-accentink">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-semibold text-ink">{card.title}</span>
        {card.note ? <span className="block truncate text-[12px] text-ink3">{card.note}</span> : null}
      </span>
      {to ? (
        <Link to={to} className="shrink-0" aria-label={`Open ${card.title}`}>
          <Button variant="outline" size="sm" tabIndex={-1}>
            Open
          </Button>
        </Link>
      ) : null}
    </Card>
  )
}

function RateButtons({ msg, onRate }: { msg: CoachMessage; onRate: (r: 'up' | 'down') => void }) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Rate this reply">
      <button
        type="button"
        aria-label="Helpful"
        aria-pressed={msg.rating === 'up'}
        onClick={() => onRate('up')}
        className={cn(
          'rounded-md p-1.5 transition-colors',
          msg.rating === 'up' ? 'bg-accentsoft text-accentink' : 'text-ink3 hover:bg-line2 hover:text-ink2',
        )}
      >
        <ThumbsUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Not helpful"
        aria-pressed={msg.rating === 'down'}
        onClick={() => onRate('down')}
        className={cn(
          'rounded-md p-1.5 transition-colors',
          msg.rating === 'down' ? 'bg-line2 text-ink' : 'text-ink3 hover:bg-line2 hover:text-ink2',
        )}
      >
        <ThumbsDown className="h-3.5 w-3.5" />
      </button>
      {msg.rating === 'down' ? <span className="pl-1 text-[11.5px] text-ink3">Noted. Aida trains on this.</span> : null}
    </div>
  )
}

function CoachRow({
  msg,
  streamingThis,
  errored,
  onRate,
  celebrate,
  saved,
  onSave,
}: {
  msg: CoachMessage
  streamingThis: boolean
  errored: boolean
  onRate: (r: 'up' | 'down') => void
  celebrate?: boolean // practice: tiny shine line above the finished rubric reply
  saved?: boolean
  onSave?: () => void // practice: save the scored prompt; undefined hides the button
}) {
  const finished = Boolean(msg.text) && !streamingThis && !errored
  // Card-only follow-up messages (Discover sends a second card) align under
  // the previous bubble instead of repeating the coach mark.
  if (!msg.text && msg.card && !streamingThis) {
    return (
      <div className="animate-fadeup pl-10">
        <CardView card={msg.card} />
      </div>
    )
  }
  return (
    <div className="flex animate-fadeup gap-3">
      <CoachDot size="sm" className="mt-0.5" />
      <div className="min-w-0 flex-1 space-y-2">
        {celebrate && finished ? (
          <div className="animate-fadein text-[12px] font-semibold text-good">You practiced. That's the habit.</div>
        ) : null}
        <div
          className={cn(
            'hairline w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-md bg-card px-4 py-3 text-[14.5px] leading-relaxed text-ink',
            streamingThis && msg.text && 'caret',
          )}
        >
          {msg.text ? msg.text : streamingThis ? <TypingDots /> : null}
        </div>
        {msg.card ? <CardView card={msg.card} /> : null}
        {errored ? <Badge tone="warn">Live engine not connected</Badge> : null}
        {finished ? (
          <div className="flex flex-wrap items-center gap-2">
            {onSave ? (
              saved ? (
                <Button variant="outline" size="sm" disabled className="gap-1.5 text-good disabled:opacity-100">
                  <Check className="h-3.5 w-3.5" />
                  Saved
                </Button>
              ) : (
                <Button variant="outline" size="sm" className="gap-1.5" onClick={onSave}>
                  <Bookmark className="h-3.5 w-3.5" />
                  Save to My Prompts
                </Button>
              )
            ) : null}
            <RateButtons msg={msg} onRate={onRate} />
          </div>
        ) : null}
      </div>
    </div>
  )
}

function UserRow({ msg }: { msg: CoachMessage }) {
  return (
    <div className="flex animate-fadeup justify-end">
      <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-ink px-4 py-3 text-[14.5px] leading-relaxed text-paperdark">
        {msg.text}
      </div>
    </div>
  )
}

export default function CoachPage() {
  const { chat, pushMessage, updateMessage, clearChat, engineId, profile, logRep, savePrompt, setPendingQuestion } =
    useApp()
  const score = useScore()
  const level = useLevel()

  const [mode, setMode] = useState<CoachMode>('coach')
  const [streaming, setStreaming] = useState(false)
  const [streamId, setStreamId] = useState<string | null>(null)
  const [errorIds, setErrorIds] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>(() =>
    useApp.getState().chat.coach.length > 0 ? SUGGESTIONS_BY_MODE.coach : [],
  )
  const [savedIds, setSavedIds] = useState<string[]>([]) // practice replies saved to My Prompts this visit
  const [repToast, setRepToast] = useState(0) // 0 hidden; otherwise a key so re-sends re-run the animation

  const listRef = useRef<HTMLDivElement>(null)
  const taRef = useRef<HTMLTextAreaElement>(null)
  const welcomed = useRef<Set<CoachMode>>(new Set())
  const streamingRef = useRef(false) // sync mirror of `streaming`: effects in the same commit can't see state yet
  const pendingFired = useRef(false) // StrictMode guard: the handed-off question sends exactly once
  const toastTimer = useRef<number | null>(null)

  const messages = chat[mode]

  async function streamInto(targetMode: CoachMode, history: CoachMessage[]) {
    // Welcome runs guard against double-fire: if a welcome already landed in
    // the store (StrictMode remount, back navigation), do nothing.
    if (history.length === 0 && useApp.getState().chat[targetMode].length > 0) return

    const reply: CoachMessage = { id: uid('m'), role: 'coach', text: '', at: Date.now() }
    pushMessage(targetMode, reply)
    streamingRef.current = true
    setStreaming(true)
    setStreamId(reply.id)
    setSuggestions([])

    const ctx: CoachContext = { mode: targetMode, profile, score, levelId: level.id, levelName: level.name }
    let acc = ''
    let cardAttached = false
    try {
      for await (const chunk of getEngine(engineId).respond(history, ctx)) {
        if (chunk.type === 'text') {
          acc += chunk.delta
          updateMessage(targetMode, reply.id, { text: acc })
        } else if (chunk.type === 'card') {
          if (!cardAttached) {
            cardAttached = true
            updateMessage(targetMode, reply.id, { card: chunk.card })
          } else {
            // Discover recommends two use cases: the second card gets its own message.
            pushMessage(targetMode, { id: uid('m'), role: 'coach', text: '', at: Date.now(), card: chunk.card })
          }
        } else if (chunk.type === 'suggestions') {
          setSuggestions(chunk.items)
        }
        // 'done' needs no handling
      }
    } catch {
      updateMessage(targetMode, reply.id, { text: ENGINE_ERROR_TEXT })
      setErrorIds((ids) => [...ids, reply.id])
    } finally {
      streamingRef.current = false
      setStreaming(false)
      setStreamId(null)
    }
  }

  /* Shine within seconds of the rep (Fogg): the toast lands the moment the
     message is pushed, not when the reply finishes. One toast at a time; a
     new send resets the clock instead of stacking. */
  function fireRepToast() {
    if (toastTimer.current != null) window.clearTimeout(toastTimer.current)
    setRepToast((k) => k + 1)
    toastTimer.current = window.setTimeout(() => {
      setRepToast(0)
      toastTimer.current = null
    }, 2500)
  }

  async function send(raw: string) {
    const text = raw.trim()
    if (!text || streaming || streamingRef.current) return
    const userMsg: CoachMessage = { id: uid('m'), role: 'user', text, at: Date.now() }
    pushMessage(mode, userMsg)
    if (mode === 'coach') logRep('coach')
    if (mode === 'practice') {
      logRep('practice')
      fireRepToast()
    }
    const history = useApp.getState().chat[mode] // includes the message just pushed
    await streamInto(mode, history)
  }

  /* Save the scored prompt: the user's original text plus Aida's parsed score
     and rewrite. This is the artifact the product used to throw away. */
  function handleSavePrompt(msg: CoachMessage) {
    if (savedIds.includes(msg.id)) return
    const history = useApp.getState().chat.practice
    const idx = history.findIndex((m) => m.id === msg.id)
    let lastUserPrompt = ''
    for (let i = idx - 1; i >= 0; i--) {
      if (history[i].role === 'user') {
        lastUserPrompt = history[i].text
        break
      }
    }
    if (!lastUserPrompt) return
    savePrompt({
      id: uid('p'),
      text: lastUserPrompt,
      score: extractOverallScore(msg.text),
      strongerText: extractStrongerVersion(msg.text),
      at: Date.now(),
    })
    setSavedIds((ids) => [...ids, msg.id])
  }

  function submit() {
    const text = input.trim()
    if (!text || streaming) return
    setInput('')
    if (taRef.current) taRef.current.style.height = 'auto'
    void send(text)
  }

  function switchMode(next: CoachMode) {
    if (streaming || next === mode) return
    setMode(next)
    const existing = useApp.getState().chat[next]
    // Empty chats get their suggestions from the welcome stream instead.
    setSuggestions(existing.length > 0 ? SUGGESTIONS_BY_MODE[next] : [])
  }

  function handleReset() {
    if (streaming) return
    if (!window.confirm('Clear this conversation? Aida starts fresh.')) return
    clearChat(mode)
    setSuggestions([])
    setErrorIds([])
    welcomed.current.add(mode)
    void streamInto(mode, [])
  }

  function resizeTextarea() {
    const el = taRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }

  // Aida opens every empty conversation herself.
  useEffect(() => {
    if (welcomed.current.has(mode)) return
    if (streaming) return
    if (useApp.getState().chat[mode].length > 0) return
    welcomed.current.add(mode)
    void streamInto(mode, [])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  /* One-tap promise: Home hands a question over via pendingQuestion; it
     auto-sends here so the user never retypes. Waits out any in-flight
     welcome stream (streamingRef is the sync truth within a commit), clears
     the handoff before sending, and fires exactly once per mount. */
  useEffect(() => {
    if (pendingFired.current) return
    if (mode !== 'coach') return
    if (streaming || streamingRef.current) return
    const q = useApp.getState().pendingQuestion?.trim()
    if (!q) return
    pendingFired.current = true
    setPendingQuestion(undefined)
    void send(q)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, streaming])

  // Never leave a toast timer running after unmount.
  useEffect(
    () => () => {
      if (toastTimer.current != null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  // Keep the newest message in view while history grows or streams.
  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, streaming, suggestions])

  return (
    <div className="-mb-20 flex h-[calc(100vh-56px)] flex-col lg:mb-0 lg:h-screen">
      {/* Header */}
      <header className="sticky top-14 z-10 border-b border-line bg-paper/95 py-3 backdrop-blur lg:top-0">
        <div className="mx-auto w-full max-w-3xl px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <CoachDot size="lg" />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-bold leading-tight text-ink">Aida</div>
              <div className="truncate text-[12px] text-ink3">Your AI coach · {TESTING_NOTICE.split('.')[0]}</div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 shrink-0 px-0"
              aria-label="Clear conversation"
              title="Clear conversation"
              onClick={handleReset}
              disabled={streaming}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <div className="flex gap-2">
              {MODE_ORDER.map((m) => (
                <Chip key={m} active={mode === m} onClick={() => switchMode(m)}>
                  {MODE_META[m].label}
                </Chip>
              ))}
            </div>
            <p className="text-[12px] text-ink3">{MODE_META[mode].hint}</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain" role="log" aria-label="Conversation with Aida">
        <div
          className={cn(
            'mx-auto w-full max-w-3xl px-4 py-6 lg:px-6',
            messages.length === 0 ? 'flex min-h-full flex-col items-center justify-center' : 'space-y-5',
          )}
        >
          {messages.length === 0 ? (
            <div className="animate-fadein text-center">
              <CoachDot size="lg" className="mx-auto" />
              <div className="display mt-3 text-xl text-ink">Aida</div>
              <p className="mt-1 text-[13.5px] text-ink2">Your coach is getting ready.</p>
            </div>
          ) : (
            messages.map((m, i) => {
              if (m.role === 'user') return <UserRow key={m.id} msg={m} />
              // A practice reply that answers a user prompt is a scored rubric:
              // it gets the shine line and the save affordance. Welcomes don't.
              const scoredReply = mode === 'practice' && messages.slice(0, i).some((x) => x.role === 'user')
              return (
                <CoachRow
                  key={m.id}
                  msg={m}
                  streamingThis={streaming && m.id === streamId}
                  errored={errorIds.includes(m.id)}
                  onRate={(r) => updateMessage(mode, m.id, { rating: m.rating === r ? undefined : r })}
                  celebrate={scoredReply}
                  saved={savedIds.includes(m.id)}
                  onSave={scoredReply ? () => handleSavePrompt(m) : undefined}
                />
              )
            })
          )}
        </div>
      </div>

      {/* Suggestions */}
      {!streaming && suggestions.length > 0 ? (
        <div className="mx-auto w-full max-w-3xl px-4 lg:px-6">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-2">
            {suggestions.map((s) => (
              <Chip key={s} onClick={() => void send(s)}>
                {s}
              </Chip>
            ))}
          </div>
        </div>
      ) : null}

      {/* Composer */}
      <div className="border-t border-line">
        <div className="mx-auto w-full max-w-3xl px-4 py-3 pb-16 lg:px-6 lg:pb-5">
          <div className="flex items-end gap-2">
            <textarea
              ref={taRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                resizeTextarea()
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  submit()
                }
              }}
              placeholder={MODE_META[mode].placeholder}
              aria-label="Message Aida"
              className="hairline max-h-[140px] w-full resize-none overflow-y-auto rounded-xl bg-card px-3.5 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink3"
            />
            <Button
              variant="accent"
              size="lg"
              className="w-12 shrink-0 px-0 disabled:opacity-100 disabled:bg-line2 disabled:text-ink3"
              aria-label="Send message"
              disabled={streaming || !input.trim()}
              onClick={submit}
            >
              <Send className="h-[18px] w-[18px]" />
            </Button>
          </div>
          <p className="pt-2.5 text-center text-[11px] leading-relaxed text-ink3">{TESTING_NOTICE}</p>
        </div>
      </div>

      {/* Instant rep toast: lands the second a practice prompt is sent. */}
      {repToast > 0 ? (
        <Card
          key={repToast}
          role="status"
          className="fixed bottom-36 right-4 z-40 flex animate-fadeup items-center gap-3 p-3 pr-4 shadow-pop lg:bottom-28 lg:right-8"
        >
          <span className="rounded-lg bg-accentsoft p-2 text-accentink">
            <Zap className="h-4 w-4" fill="currentColor" strokeWidth={0} />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold leading-tight text-ink">That's a rep</span>
            <span className="block text-[11.5px] text-ink3">+score ticking</span>
          </span>
        </Card>
      ) : null}
    </div>
  )
}
