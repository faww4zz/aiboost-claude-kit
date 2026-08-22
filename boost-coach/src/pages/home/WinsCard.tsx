import { useNavigate } from 'react-router-dom'
import { Trophy } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { useWinTotals } from '@/lib/store'
import { fmtMinutes } from '@/lib/util'

/* The wins ledger, one glance: how many, how much time back. Zero state
   invites the first log instead of showing an empty number. */

export default function WinsCard() {
  const navigate = useNavigate()
  const { count, minutesPerWeek } = useWinTotals()

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0 rounded-xl bg-[#e6f4e6] p-3 text-[#006300]">
            <Trophy className="h-5 w-5" />
          </div>
          {count > 0 ? (
            <div className="min-w-0">
              <div className="text-[14px] font-semibold text-ink">
                <span className="tnum">{count}</span> {count === 1 ? 'win' : 'wins'} ·{' '}
                <span className="tnum">{fmtMinutes(minutesPerWeek)}</span>/week back
              </div>
              <div className="mt-0.5 text-[12.5px] text-ink3">Real work, logged by you.</div>
            </div>
          ) : (
            <p className="min-w-0 text-[13px] leading-snug text-ink2">
              Used AI on real work this week? That counts. Log it.
            </p>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="shrink-0"
          onClick={() => navigate('/app/usecases')}
        >
          Log one
        </Button>
      </div>
    </Card>
  )
}
