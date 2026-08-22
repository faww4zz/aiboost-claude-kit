import { useState, type ReactNode } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { DEPTS, type Dept, type UseCase } from '@/types'
import { Badge, Button, Card, Eyebrow } from '@/components/ui'
import { cn, fmtMinutes, uid } from '@/lib/util'
import { DIFF_LABEL, DifficultyDots, TOOLS } from './shared'

/* Four-step wizard: task, home, time saved, prompt. Ends in addCustomUseCase. */

const STEP_TITLES = [
  "What's the task?",
  'Where does it live?',
  'How much time does it save?',
  'Your prompt, ready to run',
] as const

/* First sentence of the description, trimmed to a card-sized task line. */
function shortTask(text: string): string {
  const firstLine = text.trim().split('\n')[0] ?? ''
  const firstSentence = firstLine.split('. ')[0] ?? firstLine
  const t = firstSentence.replace(/[.\s]+$/, '')
  if (t.length <= 90) return t
  return `${t.slice(0, 87).trimEnd()}...`
}

const inputCls =
  'hairline h-10 w-full rounded-xl bg-card px-3.5 text-sm text-ink placeholder:text-ink3 outline-none'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-semibold text-ink2">{label}</span>
      {children}
    </label>
  )
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: readonly string[]
  onChange: (v: string) => void
}) {
  return (
    <Field label={label}>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="hairline h-10 w-full cursor-pointer appearance-none rounded-xl bg-card px-3.5 pr-9 text-sm text-ink outline-none"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink3" />
      </span>
    </Field>
  )
}

export default function BuildWizard({
  defaultDept,
  onDone,
  onClose,
}: {
  defaultDept?: Dept
  onDone: (uc: UseCase) => void
  onClose: () => void
}) {
  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [taskText, setTaskText] = useState('')
  const [dept, setDept] = useState<Dept>(defaultDept ?? 'Operations')
  const [tool, setTool] = useState<string>(TOOLS[0])
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(1)
  const [minutes, setMinutes] = useState(60)
  const [prompt, setPrompt] = useState('')
  const [promptTouched, setPromptTouched] = useState(false)

  const buildPrompt = () =>
    `You help me with: ${shortTask(taskText) || title.trim()}.\nContext: I work in ${dept} at a Malaysian company.\nDo: [PASTE THE INPUT].\nOutput: [FORMAT YOU WANT].\nKeep it concrete and under [N] words.`

  const canNext = step !== 0 || (title.trim().length > 0 && taskText.trim().length > 0)

  function next() {
    if (!canNext) return
    if (step === 2 && !promptTouched) setPrompt(buildPrompt())
    setStep((s) => Math.min(3, s + 1))
  }

  function back() {
    setStep((s) => Math.max(0, s - 1))
  }

  function finish() {
    onDone({
      id: uid('uc'),
      title: title.trim(),
      dept,
      task: shortTask(taskText) || title.trim(),
      minutesSavedPerWeek: minutes,
      difficulty,
      tool,
      description: taskText.trim(),
      steps: [
        `Open ${tool === 'Any chat AI' ? 'your chat AI' : tool} and paste the saved prompt`,
        'Fill the placeholders with the real input',
        'Check the output against your source before it goes anywhere',
        'Save the version that worked for next time',
      ],
      promptTemplate: prompt.trim() || buildPrompt(),
    })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 animate-fadein bg-[rgba(22,19,16,0.35)]" onClick={onClose} aria-hidden />
      <Card
        role="dialog"
        aria-modal="true"
        aria-label="Build your own use case"
        className="relative z-10 max-h-[90vh] w-full max-w-lg animate-fadeup overflow-y-auto p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow accent>Build your own</Eyebrow>
            <h2 className="display mt-1.5 text-[22px] leading-tight text-ink">{STEP_TITLES[step]}</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === step ? 'w-6 bg-accent' : i < step ? 'w-1.5 bg-ink' : 'w-1.5 bg-line',
                )}
              />
            ))}
          </div>
          <span className="tnum text-[12px] text-ink3">Step {step + 1} of 4</span>
        </div>

        <div className="mt-5 space-y-4">
          {step === 0 && (
            <>
              <Field label="Give it a name">
                <input
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Board pack pre-read in 20 minutes"
                  className={inputCls}
                />
              </Field>
              <Field label="The task it speeds up">
                <textarea
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  rows={3}
                  placeholder="Describe the work in a line or two. What goes in, what comes out."
                  className="hairline w-full resize-y rounded-xl bg-card px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink3 outline-none"
                />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <SelectField label="Department" value={dept} options={DEPTS} onChange={(v) => setDept(v as Dept)} />
              <SelectField label="Tool" value={tool} options={TOOLS} onChange={setTool} />
              <div>
                <span className="mb-1.5 block text-[12.5px] font-semibold text-ink2">Difficulty</span>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-line2 p-1">
                  {([1, 2, 3] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={cn(
                        'rounded-lg py-2 text-[13px] font-semibold transition-colors',
                        difficulty === d ? 'bg-card text-ink shadow-card' : 'text-ink2 hover:text-ink',
                      )}
                    >
                      {DIFF_LABEL[d]}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="py-2 text-center">
              <div className="display tnum text-[44px] leading-none text-ink">{fmtMinutes(minutes)}</div>
              <div className="mt-1.5 text-[12.5px] text-ink3">saved per week, your honest estimate</div>
              <input
                type="range"
                min={15}
                max={240}
                step={15}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="accent-accent mt-6 w-full cursor-pointer"
                aria-label="Minutes saved per week"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-ink3">
                <span>15 min</span>
                <span>4h</span>
              </div>
            </div>
          )}

          {step === 3 && (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{dept}</Badge>
                <Badge tone="good" className="tnum">
                  {minutes} min/week
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink3">
                  <DifficultyDots level={difficulty} />
                  {DIFF_LABEL[difficulty]}
                </span>
                <span className="text-[12px] text-ink3">{tool}</span>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-ink2">The prompt. Edit anything.</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setPrompt(buildPrompt())
                      setPromptTouched(false)
                    }}
                  >
                    Rebuild from answers
                  </Button>
                </div>
                <textarea
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value)
                    setPromptTouched(true)
                  }}
                  rows={9}
                  aria-label="Prompt template"
                  className="hairline mt-1.5 w-full resize-y rounded-xl bg-paper px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-ink outline-none"
                />
                <p className="mt-1.5 text-[12px] text-ink3">Anything in [BRACKETS] gets replaced when you run it.</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="ghost" onClick={back} className={cn(step === 0 && 'invisible')}>
            Back
          </Button>
          {step < 3 ? (
            <Button onClick={next} disabled={!canNext}>
              Next
            </Button>
          ) : (
            <Button variant="accent" onClick={finish}>
              Add to library
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
