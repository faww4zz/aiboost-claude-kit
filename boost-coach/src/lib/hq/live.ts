import type { HqDataSource, OrgSnapshot } from './types'

/* Production HQ data source. Not wired in the testing build.

   To go live: implement getOrgSnapshot() over the backend's rollup store
   (GET {API_BASE}/orgs/{orgId}/snapshot), which the hq-nightly-rollup
   automation writes once per night and the weekly-admin-digest automation
   reads. All aggregation happens server-side, scoped by orgId; the browser
   only ever receives the finished snapshot. */

export class HqLiveDataSource implements HqDataSource {
  readonly id = 'live' as const

  async getOrgSnapshot(_orgId: string): Promise<OrgSnapshot> {
    throw new Error(
      'HQ live data source is not connected in the testing build. The hq-nightly-rollup automation ships with the production backend; the demo shows the sample cohort.',
    )
  }
}
