import type { Dept, LevelId, TeamMember } from '@/types'

/* The Boost HQ data seam, mirroring the CoachEngine pattern: the HQ page
   consumes this interface only. The testing build reads the static sample
   org from src/data/team.ts through SampleHqDataSource; production swaps in
   HqLiveDataSource fed by the hq-nightly-rollup automation. */

export interface OrgSnapshot {
  org: { id: string; name: string; seats: number; cohort: string }
  avgScore: number
  weeklyActivePct: number
  lessonsCompleted: number
  useCasesShared: number
  weeklyActive: { week: string; minutes: number; activePct: number }[]
  distTrend: { month: string; dist: Record<LevelId, number> }[]
  deptAverages: { dept: Dept; avg: number; members: number }[]
  members: TeamMember[]
}

export interface HqDataSource {
  readonly id: 'sample' | 'live'
  getOrgSnapshot(orgId: string): Promise<OrgSnapshot>
}
