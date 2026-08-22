import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, Lock, PlayCircle } from 'lucide-react'
import { Card, Eyebrow, LevelBadge, ProgressBar } from '@/components/ui'
import { PROGRAMS, allLessonIds } from '@/data/programs'
import { LEVELS } from '@/data/levels'
import { useApp, useProgressPct } from '@/lib/store'
import type { Lesson, LevelId, Module, Program } from '@/types'

/* ————— Skills Library —————
   Three programs, sequential unlocking inside each. Rows are the whole UI:
   status icon, title, minutes. Everything else stays out of the way. */

type RowStatus = 'done' | 'locked' | 'next' | 'open'

function levelName(id: LevelId): string {
  return LEVELS.find((l) => l.id === id)?.name ?? id
}

/* Within a program: a lesson is unlocked iff it is the program's first lesson
   or the previous lesson (modules flattened, in order) is completed. The first
   unlocked-but-unfinished lesson is "next up". */
function statusesForProgram(program: Program, completed: string[]): Map<string, RowStatus> {
  const flat = program.modules.flatMap((m) => m.lessons)
  const map = new Map<string, RowStatus>()
  let nextAssigned = false
  flat.forEach((lesson, i) => {
    const done = completed.includes(lesson.id)
    const unlocked = i === 0 || completed.includes(flat[i - 1].id)
    if (done) {
      map.set(lesson.id, 'done')
    } else if (!unlocked) {
      map.set(lesson.id, 'locked')
    } else if (!nextAssigned) {
      map.set(lesson.id, 'next')
      nextAssigned = true
    } else {
      map.set(lesson.id, 'open')
    }
  })
  return map
}

function StatusIcon({ status }: { status: RowStatus }) {
  if (status === 'done') return <CheckCircle2 className="h-[17px] w-[17px] shrink-0 text-good" />
  if (status === 'locked') return <Lock className="h-[17px] w-[17px] shrink-0 text-ink3" />
  if (status === 'next') return <PlayCircle className="h-[17px] w-[17px] shrink-0 text-accentink" />
  return <Circle className="h-[17px] w-[17px] shrink-0 text-ink3" />
}

function LessonRow({ lesson, status }: { lesson: Lesson; status: RowStatus }) {
  const inner = (
    <>
      <StatusIcon status={status} />
      <span className="min-w-0 flex-1 text-[13.5px] font-medium leading-snug text-ink">{lesson.title}</span>
      <span className="tnum shrink-0 text-[12px] text-ink3">{lesson.minutes} min</span>
    </>
  )
  if (status === 'locked') {
    return (
      <div
        className="-mx-2 flex cursor-not-allowed items-center gap-3 px-2 py-2.5 opacity-50"
        title="Finish the previous lesson first"
      >
        {inner}
      </div>
    )
  }
  return (
    <Link
      to={`/app/skills/${lesson.id}`}
      className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-paper"
    >
      {inner}
    </Link>
  )
}

function ModuleCard({ module, statuses }: { module: Module; statuses: Map<string, RowStatus> }) {
  const total = module.lessons.length
  const done = module.lessons.filter((l) => statuses.get(l.id) === 'done').length
  return (
    <Card className="flex flex-col p-5">
      <div className="text-[15px] font-bold leading-snug text-ink">{module.title}</div>
      <p className="mt-1 text-[13px] leading-relaxed text-ink2">{module.summary}</p>
      <div className="mt-3 flex-1 divide-y divide-line2">
        {module.lessons.map((lesson) => (
          <LessonRow key={lesson.id} lesson={lesson} status={statuses.get(lesson.id) ?? 'locked'} />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2.5">
        <ProgressBar value={(done / Math.max(1, total)) * 100} tone={done === total ? 'good' : 'ink'} className="flex-1" />
        <span className="tnum shrink-0 text-[11.5px] font-medium text-ink3">
          {done}/{total}
        </span>
      </div>
    </Card>
  )
}

function ProgramSection({ program, completed }: { program: Program; completed: string[] }) {
  const statuses = statusesForProgram(program, completed)
  return (
    <section className="mb-10 space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <LevelBadge levelName={levelName(program.level)} />
          <h2 className="display text-[20px] leading-tight text-ink">{program.title}</h2>
        </div>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink2">{program.summary}</p>
        <p className="mt-1 text-[13px] text-ink3">After this: {program.outcome}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {program.modules.map((m) => (
          <ModuleCard key={m.id} module={m} statuses={statuses} />
        ))}
      </div>
    </section>
  )
}

export default function SkillsPage() {
  const completedLessons = useApp((s) => s.completedLessons)
  const pct = useProgressPct()
  const all = allLessonIds()
  const total = all.length
  const done = all.filter((id) => completedLessons.includes(id)).length

  return (
    <div className="mx-auto w-full max-w-6xl animate-fadeup px-5 py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow accent>Skills Library</Eyebrow>
          <h1 className="display mt-2 text-[26px] leading-tight text-ink lg:text-[32px]">
            Train like it&apos;s a sport
          </h1>
          <p className="mt-2 text-[15px] text-ink2">Short lessons, real reps. Finish one to unlock the next.</p>
        </div>
        <Card className="w-full shrink-0 px-4 py-3 lg:w-72">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[12px] font-medium text-ink3">Library progress</span>
            <span className="tnum text-[12.5px] font-semibold text-ink">
              {done} of {total} lessons
            </span>
          </div>
          <ProgressBar value={pct} className="mt-2.5" />
        </Card>
      </div>

      <div className="mt-10">
        {PROGRAMS.map((program) => (
          <ProgramSection key={program.id} program={program} completed={completedLessons} />
        ))}
      </div>
    </div>
  )
}
