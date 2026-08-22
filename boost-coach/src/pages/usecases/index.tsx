import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Plus, Search, SearchX, Trophy } from 'lucide-react'
import type { UseCase, Win } from '@/types'
import { Button, Card, Chip, EmptyState, Eyebrow, Stat } from '@/components/ui'
import { useApp } from '@/lib/store'
import { fmtMinutes } from '@/lib/util'
import { DEPT_FILTERS, USECASES } from '@/data/usecases'
import UseCaseCard from './UseCaseCard'
import UseCaseDetail from './UseCaseDetail'
import BuildWizard from './BuildWizard'
import WinModal from './WinModal'

type DeptFilter = (typeof DEPT_FILTERS)[number]

export default function UseCasesPage() {
  const profile = useApp((s) => s.profile)
  const customUseCases = useApp((s) => s.customUseCases)
  const addCustomUseCase = useApp((s) => s.addCustomUseCase)

  const [dept, setDept] = useState<DeptFilter>(profile?.dept ?? 'All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const [wizardOpen, setWizardOpen] = useState(false)
  const [winOpen, setWinOpen] = useState(false)
  const [winUc, setWinUc] = useState<UseCase | undefined>(undefined)
  const [toast, setToast] = useState<{ title: string; sub?: string } | null>(null)

  /* Custom cases first, then the curated library. */
  const all = useMemo<UseCase[]>(() => [...customUseCases, ...USECASES], [customUseCases])
  const customIds = useMemo(() => new Set(customUseCases.map((u) => u.id)), [customUseCases])

  const q = query.trim().toLowerCase()
  const filtered = all.filter((uc) => {
    const deptOk = dept === 'All' || uc.dept === dept || uc.dept === 'All'
    if (!deptOk) return false
    if (!q) return true
    return `${uc.title} ${uc.task} ${uc.description}`.toLowerCase().includes(q)
  })

  /* Minutes per week if you adopt the 3 biggest savers available to your dept. */
  const top3Minutes = useMemo(() => {
    const pool = profile ? all.filter((u) => u.dept === profile.dept || u.dept === 'All') : all
    return [...pool]
      .sort((a, b) => b.minutesSavedPerWeek - a.minutesSavedPerWeek)
      .slice(0, 3)
      .reduce((sum, u) => sum + u.minutesSavedPerWeek, 0)
  }, [all, profile])

  const sharedCount = useMemo(() => all.filter((u) => u.sharedBy).length, [all])

  const openCase = openId ? all.find((u) => u.id === openId) : undefined

  /* Escape closes the topmost layer: win modal, then wizard, then the detail panel. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (winOpen) setWinOpen(false)
      else if (wizardOpen) setWizardOpen(false)
      else if (openId) setOpenId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [winOpen, wizardOpen, openId])

  /* Lock page scroll behind overlays. */
  useEffect(() => {
    const locked = wizardOpen || winOpen || openCase != null
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [wizardOpen, winOpen, openCase])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  function handleWizardDone(uc: UseCase) {
    addCustomUseCase(uc)
    setWizardOpen(false)
    setQuery('')
    setDept(uc.dept as DeptFilter)
    setToast({ title: 'Added to your library', sub: uc.title })
  }

  function openWinLog(uc?: UseCase) {
    setWinUc(uc)
    setWinOpen(true)
  }

  function handleWinLogged(w: Win) {
    setWinOpen(false)
    setToast({ title: 'Win logged. +1 fitness.', sub: w.task })
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow accent>Use Case Studio</Eyebrow>
          <h1 className="display mt-2 text-[26px] leading-tight lg:text-[32px]">Steal what works</h1>
          <p className="mt-2 text-[15px] text-ink2">
            Proven ways teams here put AI on real tasks. Copy the prompt, run it, make it yours.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button variant="outline" onClick={() => openWinLog()}>
            <Trophy className="h-4 w-4" />
            Log a win
          </Button>
          <Button variant="accent" onClick={() => setWizardOpen(true)}>
            <Plus className="h-4 w-4" />
            Build your own
          </Button>
        </div>
      </div>

      {/* Stats strip */}
      <Card className="mt-6 grid grid-cols-3 divide-x divide-line2 p-5">
        <Stat
          className="pr-3 sm:pr-5"
          label="Use cases"
          value={all.length}
          sub={customUseCases.length ? `${customUseCases.length} built by you` : 'Across every department'}
        />
        <Stat
          className="px-3 sm:px-5"
          label="Adopt your dept's top 3"
          value={fmtMinutes(top3Minutes)}
          sub="What you'd save each week"
        />
        <Stat className="pl-3 sm:pl-5" label="Shared by teammates" value={sharedCount} sub="From the pilot cohort" />
      </Card>

      {/* Filters: dept chips + search */}
      <div className="sticky top-14 z-20 mt-3 bg-paper py-3 lg:top-0">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {DEPT_FILTERS.map((d) => (
              <Chip key={d} active={dept === d} onClick={() => setDept(d)}>
                {d}
              </Chip>
            ))}
          </div>
          <div className="relative w-full max-w-xs shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search use cases"
              aria-label="Search use cases"
              className="hairline h-9 w-full rounded-full bg-card pl-9 pr-4 text-[13.5px] text-ink placeholder:text-ink3 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-3 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((uc) => (
            <UseCaseCard key={uc.id} uc={uc} isCustom={customIds.has(uc.id)} onOpen={() => setOpenId(uc.id)} />
          ))}
        </div>
      ) : (
        <EmptyState
          className="mt-3"
          icon={<SearchX className="h-6 w-6" />}
          title="No use case matches"
          body="Try another word or department. Or build it yourself and be the teammate who shared it."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery('')
                setDept('All')
              }}
            >
              Reset filters
            </Button>
          }
        />
      )}

      {/* Detail slide-over */}
      {openCase ? (
        <UseCaseDetail
          key={openCase.id}
          uc={openCase}
          isCustom={customIds.has(openCase.id)}
          onLogWin={() => openWinLog(openCase)}
          onClose={() => setOpenId(null)}
        />
      ) : null}

      {/* Build-your-own wizard */}
      {wizardOpen ? (
        <BuildWizard defaultDept={profile?.dept} onDone={handleWizardDone} onClose={() => setWizardOpen(false)} />
      ) : null}

      {/* Win logger */}
      {winOpen ? <WinModal uc={winUc} onLogged={handleWinLogged} onClose={() => setWinOpen(false)} /> : null}

      {/* Saved confirmation */}
      {toast ? (
        <Card className="fixed bottom-20 right-4 z-50 flex animate-fadeup items-center gap-2.5 p-3 pr-4 shadow-pop lg:bottom-6 lg:right-6">
          <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-good" />
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-ink">{toast.title}</div>
            {toast.sub ? <div className="max-w-[240px] truncate text-[12px] text-ink3">{toast.sub}</div> : null}
          </div>
        </Card>
      ) : null}
    </div>
  )
}
