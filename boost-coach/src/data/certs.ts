import type { Certification } from '@/types'

/* Certifications: earned() runs against live state, so certs light up as
   the person trains. Requirements reference the same score bands as levels. */

export const CERTS: Certification[] = [
  {
    id: 'aware',
    name: 'AI Aware',
    requirement: 'Fitness score 21 or higher',
    blurb: 'You know what AI can do at work and you\'ve started using it.',
    earned: ({ score }) => score >= 21,
  },
  {
    id: 'operator',
    name: 'Certified AI Operator',
    requirement: 'Score 46+, 6 lessons, and 1 logged win on real work',
    blurb: 'AI is part of your daily work and your results hold up.',
    earned: ({ score, completedLessons, wins }) => score >= 46 && completedLessons.length >= 6 && wins >= 1,
  },
  {
    id: 'architect',
    name: 'Certified AI Architect',
    requirement: 'Score 71+, 12 lessons, and 3 logged wins',
    blurb: 'You design workflows and agents, not just prompts.',
    earned: ({ score, completedLessons, wins }) => score >= 71 && completedLessons.length >= 12 && wins >= 3,
  },
  {
    id: 'multiplier',
    name: 'Team Multiplier',
    requirement: 'Score 89+, 16 lessons, and 5 logged wins',
    blurb: 'Your use cases run on other people\'s desks. The team levels up because of you.',
    earned: ({ score, completedLessons, wins }) => score >= 89 && completedLessons.length >= 16 && wins >= 5,
  },
]
