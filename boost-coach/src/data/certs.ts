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
    requirement: 'Score 46+ and 6 lessons completed',
    blurb: 'AI is part of your daily work and your results hold up.',
    earned: ({ score, completedLessons }) => score >= 46 && completedLessons.length >= 6,
  },
  {
    id: 'architect',
    name: 'Certified AI Architect',
    requirement: 'Score 71+ and 12 lessons completed',
    blurb: 'You design workflows and agents, not just prompts.',
    earned: ({ score, completedLessons }) => score >= 71 && completedLessons.length >= 12,
  },
  {
    id: 'multiplier',
    name: 'Team Multiplier',
    requirement: 'Score 89+ and 16 lessons completed',
    blurb: 'Your use cases run on other people\'s desks. The team levels up because of you.',
    earned: ({ score, completedLessons }) => score >= 89 && completedLessons.length >= 16,
  },
]
