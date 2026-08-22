import { Card, Eyebrow } from '@/components/ui'
import { AI_THIS_MONTH } from '@/data/site'

/* The visible answer to "won't this go stale": what moved in AI this month
   and what AIBC re-tested because of it. */

export default function AiMonthCard() {
  return (
    <Card className="p-5">
      <Eyebrow accent>{AI_THIS_MONTH.month}</Eyebrow>
      <h2 className="mt-2 text-[15px] font-bold text-ink">What changed in AI this month</h2>
      <div className="mt-3 space-y-3">
        {AI_THIS_MONTH.items.map((item) => (
          <div key={item.title}>
            <div className="text-[13.5px] font-semibold leading-snug text-ink">{item.title}</div>
            <div className="mt-0.5 text-[12.5px] leading-relaxed text-ink2">{item.note}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-line pt-3 text-[11.5px] leading-relaxed text-ink3">
        Aida and the recipes are updated as models ship.
      </p>
    </Card>
  )
}
