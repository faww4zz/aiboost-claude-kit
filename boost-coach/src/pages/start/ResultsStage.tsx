import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Eyebrow, LevelBadge, ProgressBar } from '@/components/ui'
import { Radar, ScoreDial } from '@/components/charts'
import { scoreAssessment } from '@/data/assessment'
import { BENCHMARK_DIST, LEVELS, levelForScore, nextLevel } from '@/data/levels'
import { SKILLS } from '@/data/skills'
import { useApp } from '@/lib/store'
import { BRAND } from '@/data/site'
import { DEMO_ORG_ID, type SkillId } from '@/types'
import type { ProfileDraft } from './index'

/* The score reveal. Nothing is written to the store until a CTA is clicked,
   and both CTAs write profile + assessment before navigating, because
   AppLayout redirects to /start when no profile exists. */

const FIRST_MOVES: Record<SkillId, string> = {
  prompting:
    'Take one email you dread and prompt it with all five parts: situation, audience, outcome, tone, length. Compare it to your usual one-liner.',
  judgment:
    'Pick one AI-generated fact you nearly used this week. Trace it to a primary source and note how long that took.',
  workflows:
    'Choose the task you repeat every week. Save the prompt that handles its first step, then reuse it three times.',
  agents:
    'Give an agent one contained job: turn five vendor websites into a comparison table. Then check every cell.',
  multiplying:
    'Send your best prompt to one teammate with two lines on when to use it. That is your first shared use case.',
}

export default function ResultsStage({
  draft,
  answers,
}: {
  draft: ProfileDraft
  answers: Record<string, number>
}) {
  const navigate = useNavigate()
  const setProfile = useApp((s) => s.setProfile)
  const setAssessment = useApp((s) => s.setAssessment)

  const result = useMemo(() => scoreAssessment(answers), [answers])
  const level = levelForScore(result.score)
  const next = nextLevel(level.id)
  const article = /^[aeiou]/i.test(level.name) ? 'an' : 'a'

  /* Share of the workforce sitting below this level. */
  const aheadPct = useMemo(() => {
    const idx = LEVELS.findIndex((l) => l.id === level.id)
    const below = LEVELS.slice(0, idx).reduce((sum, l) => sum + BENCHMARK_DIST[l.id], 0)
    return Math.round(below * 100)
  }, [level.id])

  /* Count the dial up over ~40 steps. */
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const steps = 40
    let n = 0
    const id = window.setInterval(() => {
      n += 1
      setShown(Math.round((result.score * n) / steps))
      if (n >= steps) window.clearInterval(id)
    }, 20)
    return () => window.clearInterval(id)
  }, [result.score])

  const focus = useMemo(
    () =>
      SKILLS.map((s) => ({ skill: s, value: result.bySkill[s.id] }))
        .sort((a, b) => a.value - b.value)
        .slice(0, 3),
    [result],
  )

  const go = (path: string) => {
    setProfile({ ...draft, orgId: DEMO_ORG_ID, createdAt: Date.now() })
    setAssessment(result)
    navigate(path)
  }

  return (
    <div className="mx-auto w-full max-w-3xl animate-fadeup px-5 py-10 lg:py-14">
      <div className="text-center">
        <Eyebrow accent>Your result</Eyebrow>
        <div className="mt-6 flex justify-center">
          <ScoreDial score={shown} label="AI Fitness Score" size={216} />
        </div>
        <div className="mt-5">
          <LevelBadge levelName={level.name} score={result.score} />
        </div>
        <h2 className="display mt-4 text-[28px] leading-tight lg:text-[34px]">
          You&rsquo;re {article} {level.name}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-ink2">
          {level.description}
        </p>
        {aheadPct > 0 ? (
          <p className="mt-3 text-sm font-medium text-ink">
            That puts you ahead of <span className="tnum">{aheadPct}%</span> of the workforce.
          </p>
        ) : (
          <p className="mt-3 text-sm font-medium text-ink">
            Most of the workforce starts right here. The first lessons move the score fastest.
          </p>
        )}
        {next ? (
          <p className="mt-1 text-[13px] text-ink3">
            Next level: {next.name} at <span className="tnum">{next.band[0]}</span>.
          </p>
        ) : null}
      </div>

      <Card className="mt-10 p-5 lg:p-6">
        <div className="text-[15px] font-semibold text-ink">Your skill profile</div>
        <p className="mt-1 text-[13px] text-ink2">Each of the five skills, scored 0 to 100 from your answers.</p>
        <div className="mt-5 grid items-center gap-6 sm:grid-cols-2">
          <Radar
            className="[&_svg]:overflow-visible"
            axes={SKILLS.map((s) => ({ label: s.name, value: result.bySkill[s.id] }))}
          />
          <div className="space-y-3.5">
            {SKILLS.map((s) => (
              <div key={s.id}>
                <div className="flex items-baseline justify-between text-[13px]">
                  <span className="font-medium text-ink">{s.name}</span>
                  <span className="font-semibold text-ink2 tnum">{result.bySkill[s.id]}</span>
                </div>
                <ProgressBar value={result.bySkill[s.id]} className="mt-1.5" />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="mt-5 p-5 lg:p-6">
        <div className="text-[15px] font-semibold text-ink">What we&rsquo;ll work on first</div>
        <p className="mt-1 text-[13px] text-ink2">Your three lowest skills, and the first move for each.</p>
        <ul className="mt-4 divide-y divide-line2">
          {focus.map(({ skill, value }, idx) => (
            <li key={skill.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
              <span className="display mt-0.5 w-6 shrink-0 text-[15px] text-ink3 tnum">
                0{idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-ink">{skill.name}</span>
                  <span className="text-[12px] font-medium text-ink3 tnum">{value}/100</span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink2">{FIRST_MOVES[skill.id]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button variant="accent" size="lg" className="w-full sm:w-auto" onClick={() => go('/app/coach')}>
          Meet your coach
        </Button>
        <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => go('/app')}>
          Go to my dashboard
        </Button>
      </div>
      <p className="mt-4 text-center text-[12.5px] text-ink3">
        {BRAND.coachName} already has your result.
      </p>
    </div>
  )
}
