import type { AssessmentQuestion, AssessmentResult, SkillId } from '@/types'

/* The AI Fitness Check: 8 questions, ~3 minutes.
   Each option carries 0–4 points; per-skill scores and the overall score
   are computed in scoreAssessment below. */

export const ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'q1',
    skill: 'prompting',
    prompt: 'How often did you use an AI tool for actual work in the last 7 days?',
    options: [
      { label: 'Not once', points: 0 },
      { label: 'Once or twice', points: 1 },
      { label: 'Most working days', points: 3 },
      { label: 'Several times a day', points: 4 },
    ],
  },
  {
    id: 'q2',
    skill: 'prompting',
    prompt: 'You need a first draft of a difficult client email. What does your prompt look like?',
    options: [
      { label: '"Write an email about the delay"', points: 1 },
      { label: 'I would write it myself, AI makes it sound fake', points: 0 },
      { label: 'Situation, audience, what I want to happen, tone, length', points: 3 },
      { label: 'All of that, plus a real example email of mine to match', points: 4 },
    ],
  },
  {
    id: 'q3',
    skill: 'judgment',
    prompt: 'AI gives you a market-size figure for a client deck. What do you do?',
    options: [
      { label: 'Use it, it sounds right', points: 0 },
      { label: 'Ask the AI if it is sure', points: 1 },
      { label: 'Ask for the source, then check the source exists', points: 3 },
      { label: 'Verify against a primary source before it goes anywhere', points: 4 },
    ],
  },
  {
    id: 'q4',
    skill: 'judgment',
    prompt: 'Which of these would you paste into a public AI chatbot?',
    help: 'Assume no company-approved enterprise tool.',
    options: [
      { label: 'Whatever gets the job done', points: 0 },
      { label: 'Anything except passwords', points: 1 },
      { label: 'Nothing identifying customers or staff, ever', points: 3 },
      { label: 'Only public info, and I know our AI policy by heart', points: 4 },
    ],
  },
  {
    id: 'q5',
    skill: 'workflows',
    prompt: 'Do you have a task where AI is now your standard way of doing it?',
    options: [
      { label: 'No', points: 0 },
      { label: 'One, roughly', points: 2 },
      { label: 'A few, with prompts I reuse', points: 3 },
      { label: 'Yes, documented so teammates can run them too', points: 4 },
    ],
  },
  {
    id: 'q6',
    skill: 'workflows',
    prompt: 'A weekly report takes you 90 minutes. How would you attack it with AI?',
    options: [
      { label: 'I would not, reports need a human', points: 0 },
      { label: 'Paste the data in and ask for a summary', points: 2 },
      { label: 'Break it into steps and give AI the repeatable ones', points: 3 },
      { label: 'Template + saved prompt + AI drafts, I review and send', points: 4 },
    ],
  },
  {
    id: 'q7',
    skill: 'agents',
    prompt: 'How comfortable are you letting an AI agent do a multi-step task, like researching 10 vendors into a comparison table?',
    options: [
      { label: 'I did not know AI could do that', points: 0 },
      { label: 'Heard of it, never tried', points: 1 },
      { label: 'Tried it a few times with mixed results', points: 3 },
      { label: 'I run agent tasks weekly and know how to check their work', points: 4 },
    ],
  },
  {
    id: 'q8',
    skill: 'multiplying',
    prompt: 'A teammate asks how you got something done so fast with AI. What happens next?',
    options: [
      { label: 'That has not happened', points: 0 },
      { label: 'I show them on my screen once', points: 2 },
      { label: 'I send them my prompt to reuse', points: 3 },
      { label: 'I write it up and share it with the whole team', points: 4 },
    ],
  },
]

export function scoreAssessment(answers: Record<string, number>): AssessmentResult {
  const bySkillRaw: Record<SkillId, { pts: number; max: number }> = {
    prompting: { pts: 0, max: 0 },
    judgment: { pts: 0, max: 0 },
    workflows: { pts: 0, max: 0 },
    agents: { pts: 0, max: 0 },
    multiplying: { pts: 0, max: 0 },
  }
  let pts = 0
  let max = 0
  for (const q of ASSESSMENT) {
    const chosen = answers[q.id]
    const p = chosen != null ? q.options[chosen]?.points ?? 0 : 0
    const qMax = Math.max(...q.options.map((o) => o.points))
    pts += p
    max += qMax
    bySkillRaw[q.skill].pts += p
    bySkillRaw[q.skill].max += qMax
  }
  const score = Math.round((pts / Math.max(1, max)) * 100)
  const bySkill = Object.fromEntries(
    (Object.keys(bySkillRaw) as SkillId[]).map((k) => [
      k,
      Math.round((bySkillRaw[k].pts / Math.max(1, bySkillRaw[k].max)) * 100),
    ]),
  ) as Record<SkillId, number>
  return { score, bySkill, answers, at: Date.now() }
}
