import type { Skill } from '@/types'

export const SKILLS: Skill[] = [
  {
    id: 'prompting',
    name: 'Prompting',
    blurb: 'Writing instructions that get the output you wanted, first try more often than not.',
  },
  {
    id: 'judgment',
    name: 'Judgment',
    blurb: 'Knowing when to trust AI output, when to verify, and what never to paste in.',
  },
  {
    id: 'workflows',
    name: 'Workflows',
    blurb: 'Turning one-off wins into repeatable, documented workflows your week runs on.',
  },
  {
    id: 'agents',
    name: 'Agents',
    blurb: 'Handing whole tasks to AI that plans, uses tools, and reports back.',
  },
  {
    id: 'multiplying',
    name: 'Multiplying',
    blurb: 'Sharing what works so your wins become the team standard.',
  },
]
