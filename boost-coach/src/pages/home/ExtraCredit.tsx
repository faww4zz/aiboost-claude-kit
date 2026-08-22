import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight, Circle } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { dayKey, useApp, useDueReviews } from '@/lib/store'
import { allLessonIds, findLesson } from '@/data/programs'

/* Optional extras that reset every day. A row is checked only when TODAY's
   dailyLog carries that rep kind, so nothing stays done forever and nothing
   nags. The lesson demotes to "if you have the minutes"; due spaced checks
   surface here with a rusty badge; the win log is always one row away. */

interface CreditRow {
  key: string
  to: string
  done: boolean
  title: string
  meta: string
  rusty?: boolean
}

export default function ExtraCredit() {
  const completedLessons = useApp((s) => s.completedLessons)
  const todayLog = useApp((s) => s.dailyLog[dayKey()])
  const dueReviews = useDueReviews()
  const kinds = todayLog?.kinds ?? []

  const rows: CreditRow[] = []

  /* (a) Next unfinished lesson, time-permission framing */
  const nextLessonId = allLessonIds().find((id) => !completedLessons.includes(id))
  const nextUp = nextLessonId ? findLesson(nextLessonId) : undefined
  if (nextUp) {
    const moduleTitle =
      nextUp.program.modules.find((m) => m.id === nextUp.moduleId)?.title ?? nextUp.program.title
    rows.push({
      key: 'lesson',
      to: `/app/skills/${nextUp.lesson.id}`,
      done: kinds.includes('lesson'),
      title: nextUp.lesson.title,
      meta: `If you have ${nextUp.lesson.minutes} minutes · ${moduleTitle}`,
    })
  }

  /* (b) Due spaced check, first one up */
  const dueLesson = dueReviews.length > 0 ? findLesson(dueReviews[0]) : undefined
  if (dueLesson) {
    rows.push({
      key: 'review',
      to: `/app/skills/${dueLesson.lesson.id}`,
      done: kinds.includes('review'),
      title: `Quick check: ${dueLesson.lesson.title}`,
      meta: '2 questions · keeps the skill fresh',
      rusty: true,
    })
  }

  /* (c) Log a win from real work */
  rows.push({
    key: 'win',
    to: '/app/usecases',
    done: kinds.includes('win'),
    title: 'Log a win from real work',
    meta: 'Use Case Studio · 20 seconds',
  })

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[15px] font-bold text-ink">Extra credit</h2>
        <span className="text-[12.5px] font-medium text-ink3">Resets daily</span>
      </div>
      <div className="mt-2 space-y-1">
        {rows.map((row) => (
          <Link
            key={row.key}
            to={row.to}
            className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
          >
            {row.done ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-good" />
            ) : (
              <Circle className="h-5 w-5 shrink-0 text-ink3" />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={
                    row.done
                      ? 'truncate text-[14px] font-semibold text-ink3'
                      : 'truncate text-[14px] font-semibold text-ink'
                  }
                >
                  {row.title}
                </span>
                {row.rusty && !row.done && (
                  <Badge tone="warn" className="shrink-0">
                    Rusty
                  </Badge>
                )}
              </div>
              <div className="mt-0.5 truncate text-[12.5px] text-ink3">{row.meta}</div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-ink3" />
          </Link>
        ))}
      </div>
    </Card>
  )
}
