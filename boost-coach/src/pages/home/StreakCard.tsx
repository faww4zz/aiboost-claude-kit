import { Flame } from 'lucide-react'
import { Card } from '@/components/ui'
import { dayKey, useApp, useStreakInfo } from '@/lib/store'
import { cn } from '@/lib/util'

/* Real streak, positively framed. Weekday dots for this week, freezes and
   free weekends stated plainly. No loss threats anywhere. */

export default function StreakCard() {
  const { days, activeToday, daysThisWeek, freezesLeft } = useStreakInfo()
  const dailyLog = useApp((s) => s.dailyLog)

  const now = new Date()
  const monday = new Date(now)
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
  const todayKey = dayKey(now)
  const dots = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    const key = dayKey(d)
    return {
      key,
      active: (dailyLog[key]?.reps ?? 0) > 0,
      isToday: key === todayKey,
    }
  })

  return (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        <div className="shrink-0 rounded-xl bg-accentsoft p-3 text-accentink">
          <Flame className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[19px] font-semibold leading-6 tracking-tight text-ink">
            {days > 0 ? (
              <>
                <span className="tnum">{days}</span> day streak
              </>
            ) : (
              'Your streak starts today'
            )}
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden>
              {dots.map((dot) => (
                <span
                  key={dot.key}
                  className={cn(
                    'h-2 w-2 rounded-full',
                    dot.active ? 'bg-accent' : dot.isToday && !activeToday ? 'animate-pulse bg-accentsoft ring-1 ring-accent' : 'bg-line2',
                  )}
                />
              ))}
            </div>
            <span className="text-[12.5px] text-ink2">
              <span className="tnum">{daysThisWeek}</span> of 5 days this week
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11.5px] text-ink3">
        <span className="tnum">{freezesLeft}</span> {freezesLeft === 1 ? 'freeze' : 'freezes'} left · weekends free
      </p>
    </Card>
  )
}
