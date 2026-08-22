import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, BookX, CheckCircle2, Sparkles } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Eyebrow, ProgressBar } from '@/components/ui'
import { allLessonIds, findLesson } from '@/data/programs'
import { LEVELS } from '@/data/levels'
import { REVIEW_INTERVALS_DAYS, useApp } from '@/lib/store'
import { cn } from '@/lib/util'
import type { Lesson, LessonStep, Program, QuizQuestion } from '@/types'

/* ————— Lesson player —————
   One phase per screen: steps, then the exercise, then quiz checks, then done.
   State is local to the player and resets per lesson via the key prop.
   Spaced check mode (?review=1 on a completed lesson) runs the quiz alone and
   settles the scheduled review instead of re-completing the lesson. */

type Phase =
  | { kind: 'step'; step: LessonStep }
  | { kind: 'exercise' }
  | { kind: 'quiz'; question: QuizQuestion; index: number }
  | { kind: 'done' }

function StepScreen({ step, onNext }: { step: LessonStep; onNext: () => void }) {
  const paragraphs = step.body.split('\n\n')
  return (
    <div>
      <h2 className="display text-[19px] leading-snug text-ink">{step.heading}</h2>
      <div className="mt-3 space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className={cn('text-[14.5px] leading-relaxed', i === 0 ? 'text-ink' : 'text-ink2')}>
            {p}
          </p>
        ))}
      </div>
      {step.tip ? (
        <div className="mt-4 flex gap-2.5 rounded-xl border border-accent/20 bg-accentsoft/50 p-3.5 text-[13.5px] leading-relaxed text-ink2">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accentink" />
          <span>{step.tip}</span>
        </div>
      ) : null}
      {step.example ? (
        <div className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-dark p-4 font-mono text-[13px] leading-relaxed text-paperdark">
          <div className="mb-2 text-[11px] uppercase tracking-wide text-muteddark">{step.example.label}</div>
          {step.example.content}
        </div>
      ) : null}
      <div className="mt-6 flex justify-end">
        <Button onClick={onNext}>Continue</Button>
      </div>
    </div>
  )
}

function ExerciseScreen({
  exercise,
  value,
  onChange,
  onNext,
}: {
  exercise: Lesson['exercise']
  value: string
  onChange: (v: string) => void
  onNext: () => void
}) {
  const ready = value.trim().length >= 10
  return (
    <div>
      <Eyebrow>Try it</Eyebrow>
      <p className="mt-2 text-[15px] leading-relaxed text-ink">{exercise.instruction}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder={exercise.placeholder}
        className="hairline mt-4 min-h-[120px] w-full resize-y rounded-xl border-0 bg-paper px-3.5 py-3 font-ui text-[14px] leading-relaxed text-ink placeholder:text-ink3"
      />
      <p className="mt-2 text-[12px] text-ink3">The typing is the rep. 10 characters minimum, or skip.</p>
      <div className="mt-4 flex items-center gap-2">
        <Button onClick={onNext} disabled={!ready}>
          Done, continue
        </Button>
        <Button variant="ghost" onClick={onNext}>
          Skip
        </Button>
      </div>
    </div>
  )
}

function QuizScreen({
  question,
  index,
  total,
  chosen,
  onChoose,
  onNext,
}: {
  question: QuizQuestion
  index: number
  total: number
  chosen: number | null
  onChoose: (i: number) => void
  onNext: () => void
}) {
  const answered = chosen !== null
  const right = chosen === question.correct
  return (
    <div>
      <Eyebrow>
        Check {index + 1} of {total}
      </Eyebrow>
      <p className="mt-2 text-[16px] font-semibold leading-snug text-ink">{question.prompt}</p>
      <div className="mt-4 space-y-2.5">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correct
          const isChosen = i === chosen
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => onChoose(i)}
              className={cn(
                'block w-full rounded-xl p-3.5 text-left text-[14px] leading-snug text-ink transition-all',
                !answered && 'hairline bg-card hover:bg-paper',
                answered && isCorrect && 'bg-[#e9f7e9] ring-2 ring-good',
                answered && isChosen && !isCorrect && 'bg-[#fdecec] ring-2 ring-bad',
                answered && !isChosen && !isCorrect && 'hairline bg-card opacity-55',
              )}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {answered ? (
        <div className="mt-4 animate-fadein rounded-xl bg-paper p-3.5 text-[13.5px] leading-relaxed text-ink2">
          <span className="font-semibold text-ink">{right ? 'Right. ' : 'Not quite. '}</span>
          {question.explain}
        </div>
      ) : null}
      {answered ? (
        <div className="mt-5 flex justify-end">
          <Button onClick={onNext}>Continue</Button>
        </div>
      ) : null}
    </div>
  )
}

function DoneScreen({
  correct,
  total,
  nextLessonId,
  review,
  reviewStage,
}: {
  correct: number
  total: number
  nextLessonId?: string
  review: boolean
  reviewStage: number
}) {
  const navigate = useNavigate()
  const gain = review ? 0.5 : 1.5

  /* Shine: the gain ticks in from 0 over ~600ms so the score visibly moves
     in the seconds right after the rep, not as a static label. */
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const steps = 12
    let step = 0
    const t = window.setInterval(() => {
      step += 1
      setShown(Math.min(gain, Math.round(((gain * step) / steps) * 10) / 10))
      if (step >= steps) window.clearInterval(t)
    }, 50)
    return () => window.clearInterval(t)
  }, [gain])

  const finalStage = reviewStage >= REVIEW_INTERVALS_DAYS.length - 1
  const nextCheckDays = REVIEW_INTERVALS_DAYS[Math.min(reviewStage + 1, REVIEW_INTERVALS_DAYS.length - 1)]

  return (
    <div className="flex flex-col items-center py-6 text-center">
      <CheckCircle2 className="h-12 w-12 text-good" />
      <h2 className="display mt-4 text-[24px] leading-tight text-ink">{review ? 'Still sharp' : 'Lesson complete'}</h2>
      <p className="tnum mt-2 text-[14px] text-ink2">
        {correct}/{total} on the check
      </p>
      <Badge tone="accent" className="tnum mt-3">
        +{shown.toFixed(1)} fitness
      </Badge>
      <p className="mt-2 text-[11.5px] text-ink3">Score moving: lessons are 1.5 pts, wins 1 pt, spaced checks 0.5</p>
      <p className="tnum mt-4 max-w-sm text-[13.5px] leading-relaxed text-ink2">
        {review
          ? finalStage
            ? "That one's locked in."
            : `Next check in ${nextCheckDays} days.`
          : `A quick check on this lesson comes back in ${REVIEW_INTERVALS_DAYS[0]} days. That's how it sticks.`}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {!review && nextLessonId ? (
          <Button onClick={() => navigate(`/app/skills/${nextLessonId}`)}>Next lesson</Button>
        ) : null}
        <Button variant="outline" onClick={() => navigate('/app/skills')}>
          Back to library
        </Button>
      </div>
    </div>
  )
}

function LessonPlayer({
  program,
  moduleTitle,
  lesson,
  review,
}: {
  program: Program
  moduleTitle: string
  lesson: Lesson
  review: boolean
}) {
  const completeLesson = useApp((s) => s.completeLesson)
  const completeReview = useApp((s) => s.completeReview)

  /* Review mode only applies to a lesson already completed, and both facts are
     captured once at mount: completing or reviewing mid-session must never
     reshape the player under the user. */
  const [reviewMode] = useState(() => review && useApp.getState().completedLessons.includes(lesson.id))
  const [reviewStage] = useState(() => useApp.getState().reviews[lesson.id]?.stage ?? 0)

  const phases = useMemo<Phase[]>(() => {
    const quiz = lesson.quiz.map((question, index) => ({ kind: 'quiz' as const, question, index }))
    if (reviewMode) return [...quiz, { kind: 'done' as const }]
    return [
      ...lesson.steps.map((step) => ({ kind: 'step' as const, step })),
      { kind: 'exercise' as const },
      ...quiz,
      { kind: 'done' as const },
    ]
  }, [lesson, reviewMode])

  const [phaseIndex, setPhaseIndex] = useState(0)
  const [exerciseText, setExerciseText] = useState('')
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson.quiz.map(() => null))

  const phase = phases[phaseIndex]
  const quizTotal = lesson.quiz.length
  const correct = answers.filter((a, i) => a === lesson.quiz[i].correct).length
  const next = () => setPhaseIndex((i) => Math.min(i + 1, phases.length - 1))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [phaseIndex])

  /* Award exactly once per mount, on entering the done phase: the spaced
     check settles the scheduled review, a normal run completes the lesson
     (the store dedupes replays of those). */
  const awardedRef = useRef(false)
  useEffect(() => {
    if (phase.kind === 'done' && !awardedRef.current) {
      awardedRef.current = true
      if (reviewMode) completeReview(lesson.id)
      else completeLesson(lesson.id)
    }
  }, [phase, completeLesson, completeReview, lesson.id, reviewMode])

  const nextLessonId = useMemo(() => {
    const ids = allLessonIds()
    const i = ids.indexOf(lesson.id)
    return i >= 0 && i < ids.length - 1 ? ids[i + 1] : undefined
  }, [lesson.id])

  const levelName = LEVELS.find((l) => l.id === program.level)?.name ?? program.level

  return (
    <div className="mx-auto w-full max-w-2xl animate-fadein px-5 py-8">
      <Link
        to="/app/skills"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink2 transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Skills Library
      </Link>

      {reviewMode ? (
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Eyebrow>Rusty check</Eyebrow>
          <Badge tone="warn" className="tnum">
            Check {reviewStage + 1} of {REVIEW_INTERVALS_DAYS.length}
          </Badge>
        </div>
      ) : (
        <div className="mt-5 text-[12px] text-ink3">
          {program.title} / {moduleTitle}
        </div>
      )}
      <h1 className="display mt-1 text-[26px] leading-tight text-ink">{lesson.title}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {reviewMode ? (
          <Badge className="tnum">
            {quizTotal} quick {quizTotal === 1 ? 'question' : 'questions'}, no rereading
          </Badge>
        ) : (
          <>
            <Badge className="tnum">{lesson.minutes} min</Badge>
            <Badge tone="accent">{levelName}</Badge>
          </>
        )}
      </div>

      <Card className="mt-6 p-6">
        <div className="flex items-center gap-3">
          <ProgressBar tone="accent" value={((phaseIndex + 1) / phases.length) * 100} className="flex-1" />
          <span className="tnum shrink-0 text-[11px] font-medium text-ink3">
            {phaseIndex + 1}/{phases.length}
          </span>
        </div>
        <div key={phaseIndex} className="mt-5 animate-fadeup">
          {phase.kind === 'step' ? <StepScreen step={phase.step} onNext={next} /> : null}
          {phase.kind === 'exercise' ? (
            <ExerciseScreen exercise={lesson.exercise} value={exerciseText} onChange={setExerciseText} onNext={next} />
          ) : null}
          {phase.kind === 'quiz' ? (
            <QuizScreen
              question={phase.question}
              index={phase.index}
              total={quizTotal}
              chosen={answers[phase.index] ?? null}
              onChoose={(opt) =>
                setAnswers((prev) => prev.map((a, i) => (i === phase.index ? opt : a)))
              }
              onNext={next}
            />
          ) : null}
          {phase.kind === 'done' ? (
            <DoneScreen
              correct={correct}
              total={quizTotal}
              nextLessonId={nextLessonId}
              review={reviewMode}
              reviewStage={reviewStage}
            />
          ) : null}
        </div>
      </Card>
    </div>
  )
}

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const location = useLocation()
  const found = lessonId ? findLesson(lessonId) : undefined

  /* HashRouter: /app/skills/{id}?review=1 puts the query inside the hash, and
     useLocation().search still surfaces it. Route state works as well. */
  const wantsReview =
    new URLSearchParams(location.search).get('review') === '1' ||
    Boolean((location.state as { review?: boolean } | null)?.review)

  if (!found) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-8">
        <EmptyState
          icon={<BookX className="h-6 w-6" />}
          title="Lesson not found"
          body="That link does not match anything in the library. Pick a lesson from the Skills Library instead."
          action={
            <Link
              to="/app/skills"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accentink transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Skills Library
            </Link>
          }
        />
      </div>
    )
  }

  const moduleTitle = found.program.modules.find((m) => m.id === found.moduleId)?.title ?? ''
  return (
    <LessonPlayer
      key={`${found.lesson.id}${wantsReview ? ':review' : ''}`}
      program={found.program}
      moduleTitle={moduleTitle}
      lesson={found.lesson}
      review={wantsReview}
    />
  )
}
