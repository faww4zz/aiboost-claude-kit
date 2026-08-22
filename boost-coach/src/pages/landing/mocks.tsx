import { Badge, Card, CoachDot } from "@/components/ui"
import { DistBar, ScoreDial, SERIES } from "@/components/charts"
import { USECASES } from "@/data/usecases"
import { CheckCircle2, Circle } from "lucide-react"

/* Composed JSX product mocks for the marketing page. Small, calm, and built
   from the real UI kit so they read as the actual product. */

/* — Hero: overlapping stack of three product cards — */
export function HeroMock() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none lg:pl-6">
      <div className="pointer-events-none absolute -top-12 right-2 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" aria-hidden />

      <Card
        className="relative w-[232px] max-w-full -rotate-2 p-5 text-ink shadow-pop animate-fadeup"
        style={{ animationDelay: "220ms" }}
      >
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink3">AI Fitness Score</div>
        <ScoreDial score={62} label="Operator" size={172} className="mx-auto mt-2" />
        <div className="mt-3 flex justify-center">
          <Badge tone="good">+6 this month</Badge>
        </div>
      </Card>

      <Card
        className="relative z-10 -mt-6 ml-auto w-[330px] max-w-full rotate-[1.5deg] p-4 text-ink shadow-pop animate-fadeup lg:-mt-16"
        style={{ animationDelay: "340ms" }}
      >
        <div className="flex items-center gap-2">
          <CoachDot size="sm" />
          <div className="text-[13px] font-bold">Aida</div>
          <span className="ml-auto text-[11px] font-medium text-ink3">Coach mode</span>
        </div>
        <div className="mt-3 space-y-2.5">
          <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-line2/80 px-3.5 py-2.5 text-[13px] leading-relaxed">
            Your report prompt lost its constraints. Cap it at 300 words, ask for a table, then run it again.
          </div>
          <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] leading-relaxed text-paperdark">
            Done. Came back clean, sending as is.
          </div>
        </div>
      </Card>

      <Card
        className="relative z-20 -mt-6 ml-4 w-[258px] max-w-full -rotate-1 p-4 text-ink shadow-pop animate-fadeup lg:-mt-10 lg:ml-6"
        style={{ animationDelay: "460ms" }}
      >
        <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink3">Today&rsquo;s plan</div>
        <div className="mt-3 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-good" />
            <span className="text-[13px] text-ink3 line-through">Prompt drill: add constraints</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Circle className="h-4 w-4 shrink-0 text-ink3" />
            <span className="text-[13px] font-medium">Lesson: Delegating to AI</span>
            <span className="ml-auto text-[11.5px] tnum text-ink3">12 min</span>
          </div>
        </div>
      </Card>
    </div>
  )
}

/* — Product tab: the coach chat — */
export function CoachMock() {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2">
        <CoachDot size="sm" />
        <div className="text-[13px] font-bold">Aida</div>
        <div className="ml-auto flex gap-1.5">
          <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-paperdark">Coach</span>
          <span className="rounded-full bg-line2 px-2.5 py-1 text-[11px] font-semibold text-ink2">Practice</span>
          <span className="rounded-full bg-line2 px-2.5 py-1 text-[11px] font-semibold text-ink2">Discover</span>
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-line2/80 px-3.5 py-2.5 text-[13px] leading-relaxed">
          You said month-end close eats two days. Let&rsquo;s start with the variance commentary. Paste last month&rsquo;s summary.
        </div>
        <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] leading-relaxed text-paperdark">
          Pasted. Fair warning, it&rsquo;s messy.
        </div>
        <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-line2/80 px-3.5 py-2.5 text-[13px] leading-relaxed">
          Messy is fine, that&rsquo;s what constraints are for. Try this prompt and compare it to your usual draft.
        </div>
      </div>
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        <span className="rounded-full px-3 py-1.5 text-[11.5px] font-medium text-ink2 hairline">Score my prompt</span>
        <span className="rounded-full px-3 py-1.5 text-[11.5px] font-medium text-ink2 hairline">Show a use case</span>
      </div>
    </Card>
  )
}

/* — Product tab: use case studio rows — */
export function StudioMock() {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="text-[13px] font-bold">Use case library</div>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-paperdark">All</span>
          <span className="hidden rounded-full bg-line2 px-2.5 py-1 text-[11px] font-semibold text-ink2 sm:inline">Operations</span>
          <span className="rounded-full bg-line2 px-2.5 py-1 text-[11px] font-semibold text-ink2">HR</span>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {USECASES.slice(0, 2).map((u) => (
          <div key={u.id} className="rounded-xl bg-paper p-3.5 hairline">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-semibold">{u.title}</div>
                <div className="mt-0.5 text-[11.5px] text-ink3">
                  {u.dept} · {u.tool} · shared by {u.sharedBy}
                </div>
              </div>
              <Badge tone="good" className="shrink-0 tnum">
                {u.minutesSavedPerWeek} min/wk
              </Badge>
            </div>
            <div className="mt-2 text-[11.5px] text-ink3">
              <span className="tnum">{u.adopters}</span> teammates run this play
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* — Product tab: Boost HQ distribution + stat row — */
const ORG_SEGMENTS = [
  { label: "Observer", value: 4, color: SERIES[0] },
  { label: "Explorer", value: 13, color: SERIES[1] },
  { label: "Operator", value: 19, color: SERIES[2] },
  { label: "Architect", value: 7, color: SERIES[3] },
  { label: "Multiplier", value: 2, color: SERIES[4] },
]

export function HqMock() {
  return (
    <Card className="p-5">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-[13px] font-bold">AI fitness by level</div>
        <div className="text-[11.5px] text-ink3">45 people · Q3</div>
      </div>
      <DistBar segments={ORG_SEGMENTS} className="mt-4" />
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <div>
          <div className="text-[18px] font-semibold tnum">58</div>
          <div className="text-[11.5px] text-ink3">Avg score</div>
        </div>
        <div>
          <div className="text-[18px] font-semibold tnum">82%</div>
          <div className="text-[11.5px] text-ink3">Weekly active</div>
        </div>
        <div>
          <div className="text-[18px] font-semibold tnum">23</div>
          <div className="text-[11.5px] text-ink3">Plays shared</div>
        </div>
      </div>
    </Card>
  )
}
