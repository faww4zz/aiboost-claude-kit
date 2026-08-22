import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Copy, ExternalLink, Lock, TriangleAlert, UserRound } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Eyebrow, Logo, TestingPill } from '@/components/ui'
import { useApp, type EngineId } from '@/lib/store'
import { BRAND, TESTING_NOTICE } from '@/data/site'
import { AUTOMATIONS, triggerLabel } from '@/config/automations'
import { DEPTS, type Dept, type Profile } from '@/types'
import { cn } from '@/lib/util'

/* Settings: profile edits, the engine seam, data controls, and about. */

const INPUT =
  'h-10 w-full rounded-xl bg-card hairline px-3 text-sm text-ink placeholder:text-ink3 disabled:cursor-not-allowed disabled:bg-line2 disabled:text-ink3'

const ENGINES: { id: EngineId; title: string; sub: string }[] = [
  { id: 'mock', title: 'Simulated coach', sub: 'Scripted Aida. No API calls. Active in the testing build.' },
  { id: 'claude', title: 'Claude API', sub: 'Anthropic Messages API, streaming' },
  { id: 'openai', title: 'OpenAI API', sub: 'Responses API, streaming' },
]

function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h2 className="display text-[18px] leading-snug text-ink">{title}</h2>
      <p className="mt-1 text-[13px] text-ink2">{sub}</p>
    </div>
  )
}

function AboutRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-ink3">{label}</span>
      <span className="text-right font-medium text-ink">{value}</span>
    </div>
  )
}

/* Section 1: profile */

function ProfileForm({ profile }: { profile: Profile }) {
  const setProfile = useApp((s) => s.setProfile)
  const [name, setName] = useState(profile.name)
  const [role, setRole] = useState(profile.role)
  const [dept, setDept] = useState<Dept>(profile.dept)
  const [saved, setSaved] = useState(false)
  const timer = useRef<number>()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const save = () => {
    setProfile({ ...profile, name: name.trim(), role: role.trim(), dept })
    setSaved(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="mt-5">
      <div>
        <label htmlFor="profile-name" className="mb-1.5 block text-[12.5px] font-medium text-ink2">
          Name
        </label>
        <input id="profile-name" className={INPUT} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="profile-role" className="mb-1.5 block text-[12.5px] font-medium text-ink2">
            Role
          </label>
          <input id="profile-role" className={INPUT} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Job title" />
        </div>
        <div>
          <label htmlFor="profile-dept" className="mb-1.5 block text-[12.5px] font-medium text-ink2">
            Department
          </label>
          <select id="profile-dept" className={INPUT} value={dept} onChange={(e) => setDept(e.target.value as Dept)}>
            {DEPTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <Button onClick={save} disabled={!name.trim() || !role.trim()}>
          {saved ? (
            <>
              <Check className="h-4 w-4" />
              Saved
            </>
          ) : (
            'Save changes'
          )}
        </Button>
      </div>
    </div>
  )
}

/* Section 2: the engine seam */

function EngineSection() {
  const engineId = useApp((s) => s.engineId)
  const setEngine = useApp((s) => s.setEngine)

  return (
    <Card className="p-6">
      <SectionHead title="Coach engine" sub="Pick what powers Aida. This build ships with the simulated engine." />

      <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Coach engine">
        {ENGINES.map((e) => {
          const sel = engineId === e.id
          return (
            <button
              key={e.id}
              type="button"
              role="radio"
              aria-checked={sel}
              onClick={() => setEngine(e.id)}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl p-4 text-left transition-all',
                sel ? 'bg-accentsoft ring-2 ring-accent' : 'hairline bg-card hover:bg-paper',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 bg-card',
                  sel ? 'border-accent' : 'border-line',
                )}
              >
                {sel ? <span className="h-2 w-2 rounded-full bg-accent" /> : null}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                  {e.title}
                  {e.id === 'mock' ? <Badge tone="good">Recommended for demo</Badge> : null}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-ink2">{e.sub}</span>
              </span>
            </button>
          )
        })}
      </div>

      {engineId !== 'mock' ? (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#fdf3e0] p-3.5 text-[13px] leading-relaxed text-[#8a5a00]">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Live engines aren't wired in this build. Aida will tell you so in chat. Switch back to Simulated to keep the
            demo talking.
          </p>
        </div>
      ) : null}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-ink3" />
            <label htmlFor="key-anthropic" className="text-[12.5px] font-medium text-ink2">
              Anthropic key
            </label>
            <Badge tone="neutral">Production only</Badge>
          </div>
          <input id="key-anthropic" type="password" disabled placeholder="sk-..." className={INPUT} />
        </div>
        <div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-ink3" />
            <label htmlFor="key-openai" className="text-[12.5px] font-medium text-ink2">
              OpenAI key
            </label>
            <Badge tone="neutral">Production only</Badge>
          </div>
          <input id="key-openai" type="password" disabled placeholder="sk-..." className={INPUT} />
        </div>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-ink3">
        {TESTING_NOTICE} Keys will be stored server-side in production, never in the browser.
      </p>
    </Card>
  )
}

/* Section 3: the production automations registry, read straight from
   src/config/automations.ts so the demo shows exactly what the backend
   worker will run. */

function AutomationsSection() {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-3">
        <SectionHead
          title="Background automations"
          sub="What the production backend runs. In this build they're registered, not executing."
        />
        <Badge tone="neutral" className="shrink-0">
          {AUTOMATIONS.length} registered
        </Badge>
      </div>
      <ul className="mt-4 divide-y divide-line2">
        {AUTOMATIONS.map((a) => (
          <li key={a.slug} className="flex items-start justify-between gap-4 py-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13.5px] font-semibold text-ink">{a.title}</span>
                <code className="rounded bg-line2 px-1.5 py-0.5 text-[11px] text-ink2">{a.slug}</code>
              </div>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink2">{a.what}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <Badge tone={a.status === 'live' ? 'good' : 'neutral'}>{a.status === 'live' ? 'Live' : 'Planned'}</Badge>
              <span className="text-[11px] text-ink3 tnum">
                {a.runtime === 'api-route' ? 'API route' : 'Trigger.dev'} · {triggerLabel(a.trigger)}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12.5px] leading-relaxed text-ink3">
        In production, chat streams through direct API routes and scheduled work runs on a Trigger.dev worker, scoped
        per org. Full architecture in docs/PRODUCTION.md.
      </p>
    </Card>
  )
}

/* Section 4: data controls */

function DataSection() {
  const navigate = useNavigate()
  const resetDemo = useApp((s) => s.resetDemo)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number>()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyJson = async () => {
    const { profile, assessment, completedLessons, customUseCases } = useApp.getState()
    try {
      await navigator.clipboard.writeText(JSON.stringify({ profile, assessment, completedLessons, customUseCases }, null, 2))
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopyState('idle'), 1500)
  }

  const reset = () => {
    if (window.confirm('Reset the demo? This clears your profile, assessment, progress, and chats from this browser.')) {
      resetDemo()
      navigate('/start')
    }
  }

  return (
    <Card className="p-6">
      <SectionHead title="Data & privacy" sub="Everything lives in your browser's localStorage in this build." />
      <div className="mt-2 divide-y divide-line2">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-ink">Export progress</div>
            <div className="mt-0.5 text-[12.5px] text-ink3">Profile, assessment, lessons, and custom use cases.</div>
          </div>
          <Button variant="outline" size="sm" onClick={copyJson}>
            {copyState === 'copied' ? (
              <>
                <Check className="h-3.5 w-3.5 text-good" />
                Copied
              </>
            ) : copyState === 'failed' ? (
              "Couldn't copy"
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-ink3" />
                Copy my progress as JSON
              </>
            )}
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-ink">Start over</div>
            <div className="mt-0.5 text-[12.5px] text-ink3">Clears this browser and returns you to onboarding.</div>
          </div>
          <Button variant="outline" size="sm" className="text-bad" onClick={reset}>
            Reset the demo
          </Button>
        </div>
      </div>
    </Card>
  )
}

/* Page */

export default function SettingsPage() {
  const navigate = useNavigate()
  const profile = useApp((s) => s.profile)

  return (
    <div className="mx-auto w-full max-w-6xl animate-fadeup px-5 py-8 lg:px-8 lg:py-10">
      <div className="max-w-2xl">
        <Eyebrow accent>Your account</Eyebrow>
        <h1 className="display mt-2 text-[26px] leading-tight lg:text-[32px]">Settings</h1>
        <p className="mt-2 text-[14.5px] text-ink2">Profile, coach engine, and your data. All of it stays in this browser.</p>

        <div className="mt-6 space-y-5">
          <Card className="p-6">
            <SectionHead title="Profile" sub="Aida reads this before every session. Keep it current." />
            {profile ? (
              <ProfileForm profile={profile} />
            ) : (
              <EmptyState
                className="mt-5"
                icon={<UserRound className="h-5 w-5" />}
                title="No profile yet"
                body="Run the two-minute onboarding and Aida coaches with real context."
                action={
                  <Button size="sm" onClick={() => navigate('/start')}>
                    Set up your coach
                  </Button>
                }
              />
            )}
          </Card>

          <EngineSection />

          <AutomationsSection />

          <DataSection />

          <Card className="p-6">
            <div className="flex items-start justify-between gap-3">
              <SectionHead title="About" sub="Build info and where to reach us." />
              <TestingPill className="shrink-0" />
            </div>
            <div className="mt-5">
              <Logo />
            </div>
            <div className="mt-4 divide-y divide-line2 text-[13.5px]">
              <AboutRow label="Version" value="Testing build 0.1.0" />
              <AboutRow label="Built by" value={BRAND.company} />
              <AboutRow
                label="Website"
                value={
                  <a
                    href="https://aiboostcenter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-accentink"
                  >
                    aiboostcenter.com
                    <ExternalLink className="h-3.5 w-3.5 text-ink3" />
                  </a>
                }
              />
              <AboutRow
                label="Contact"
                value={
                  <a href={`mailto:${BRAND.email}`} className="font-semibold text-ink transition-colors hover:text-accentink">
                    {BRAND.email}
                  </a>
                }
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
