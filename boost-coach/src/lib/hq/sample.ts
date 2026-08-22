import type { HqDataSource, OrgSnapshot } from './types'
import { ORG, TEAM, WEEKLY_ACTIVE, ORG_DIST_TREND, deptAverages } from '@/data/team'

/* Testing-build HQ source: the PetronOne sample cohort, served through the
   same interface production will use. */

export class SampleHqDataSource implements HqDataSource {
  readonly id = 'sample' as const

  async getOrgSnapshot(_orgId: string): Promise<OrgSnapshot> {
    return {
      org: { id: 'demo-org', name: ORG.name, seats: ORG.seats, cohort: ORG.cohort },
      avgScore: Math.round(TEAM.reduce((a, m) => a + m.score, 0) / TEAM.length),
      weeklyActivePct: WEEKLY_ACTIVE[WEEKLY_ACTIVE.length - 1].activePct,
      lessonsCompleted: TEAM.reduce((a, m) => a + m.lessonsDone, 0),
      useCasesShared: TEAM.reduce((a, m) => a + m.useCasesShared, 0),
      weeklyActive: WEEKLY_ACTIVE,
      distTrend: ORG_DIST_TREND.map(({ month, ...dist }) => ({ month, dist })),
      deptAverages: deptAverages(),
      members: TEAM,
    }
  }
}
