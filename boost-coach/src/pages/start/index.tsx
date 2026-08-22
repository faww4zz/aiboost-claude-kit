import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo, TestingPill } from '@/components/ui'
import type { Profile } from '@/types'
import ProfileStage from './ProfileStage'
import AssessmentStage from './AssessmentStage'
import ResultsStage from './ResultsStage'

/* /start: onboarding + AI Fitness Check.
   One page, three stages: profile → assessment → results.
   The store is only written at the very end (or via the sample-profile
   shortcut), because AppLayout bounces to /start when no profile exists. */

export type ProfileDraft = Omit<Profile, 'createdAt' | 'orgId'>

type Stage = 'profile' | 'assessment' | 'results'

export default function StartPage() {
  const [stage, setStage] = useState<Stage>('profile')
  const [draft, setDraft] = useState<ProfileDraft>({
    name: '',
    role: '',
    dept: 'Marketing',
    industry: 'Logistics',
    goals: [],
    tools: [],
  })
  const [answers, setAnswers] = useState<Record<string, number>>({})

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [stage])

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 lg:px-8">
          <Link to="/" aria-label="Back to the Boost Coach site" className="rounded-lg">
            <Logo />
          </Link>
          <TestingPill />
        </div>
      </header>

      <main className="flex-1">
        {stage === 'profile' && (
          <ProfileStage draft={draft} onChange={setDraft} onContinue={() => setStage('assessment')} />
        )}
        {stage === 'assessment' && (
          <AssessmentStage
            answers={answers}
            onAnswer={(id, idx) => setAnswers((a) => ({ ...a, [id]: idx }))}
            onBack={() => setStage('profile')}
            onFinish={() => setStage('results')}
          />
        )}
        {stage === 'results' && <ResultsStage draft={draft} answers={answers} />}
      </main>
    </div>
  )
}
