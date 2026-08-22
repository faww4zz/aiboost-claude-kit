# Boost Coach — production architecture

How the testing build becomes the product AIBC sells. Synthesized from three evaluated resources (the Shiney new-client-system template, Trigger.dev v4 primary docs, and the self-healing concept) mapped onto this codebase. The registry in `src/config/automations.ts` is the canonical job list; this document explains the shape around it.

## 1. The shape

Two deployables, one product:

```
boost-coach            the frontend (this repo's app, today Vite SPA)
boost-coach_backend    the worker: API routes + Trigger.dev tasks + DB access
```

Adopted from the client-system template: the frontend never holds provider secrets, everything scheduled or long-running lives in a named-slug automations registry, and both sides agree on mirrored schemas per automation. Rejected from the template: per-client repo scaffolding, per-client databases, and domain-allowlist auth. Boost Coach is one multi-tenant product; every record carries `orgId` (already on `Profile` since the testing build), one shared DB scoped by org, self-serve signup with org invites. Verified-domain auto-join is an Enterprise convenience later, not the auth model.

## 2. The runtime split

Two kinds of backend work, deliberately on different runtimes:

| Work | Runtime | Why |
|---|---|---|
| `coach-reply`, `assessment-scoring`, `practice-rubric` | Plain streaming API routes | Per-turn, latency-sensitive. A route calling the Anthropic SDK with `stream: true` maps 1:1 onto the existing `EngineChunk` async generator with almost no glue. No queue hop, no per-turn task billing. |
| `weekly-plan-build`, `hq-nightly-rollup`, `weekly-admin-digest`, `cert-issuance` | Trigger.dev v4 tasks | Scheduled or event-driven, retry-needing, observable in the Trigger.dev dashboard for free. Cron with timezone (`Asia/Kuala_Lumpur`), per-org concurrency caps. |

Do not route chat through a Trigger.dev task. It works (Realtime `metadata.stream` exists for exactly this shape, and `EngineChunk` is already a valid stream payload), but it adds browser → task → provider → pub/sub → hook choreography and per-invocation cost to every message. Keep that option in the back pocket for long-running agentic flows only.

## 3. The chat path (mock → live)

`src/lib/engine/types.ts` stays the single seam. Going live:

1. Backend route `POST /coach/reply` receives `{ history, ctx }`, builds the system prompt from ctx (mode, profile, score, level, org AI policy), calls Anthropic Messages API with `stream: true`, and forwards events as SSE lines shaped exactly like `EngineChunk`.
2. `LiveCoachEngine.respond()` (`src/lib/engine/live.ts`) reads the SSE stream and yields `EngineChunk`s. The UI does not change.
3. `ANTHROPIC_API_KEY` lives only in the backend env. The browser never sees a key; the removed `apiKeys` store field must not come back.

Practice mode swaps `scorePrompt()`'s heuristic for a model-graded rubric behind `POST /coach/practice-rubric`, returning the existing `PracticeRubric` shape.

## 4. Trigger.dev specifics

Task sketches (v4 APIs, verified against the project's public docs):

```ts
// boost-coach_backend/src/automations/hq-nightly-rollup/task.ts
import { schedules } from '@trigger.dev/sdk'

export const hqNightlyRollup = schedules.task({
  id: 'hq-nightly-rollup',
  cron: { pattern: '0 2 * * *', timezone: 'Asia/Kuala_Lumpur' },
  queue: { concurrencyLimit: 5 },
  run: async (payload) => {
    for (const org of await getActiveOrgs()) {
      await computeHqRollup(org.id, { since: payload.lastTimestamp, until: payload.timestamp })
    }
  },
})
```

```ts
// boost-coach_backend/src/automations/weekly-admin-digest/task.ts
export const weeklyAdminDigest = schedules.task({
  id: 'weekly-admin-digest',
  cron: { pattern: '0 8 * * 1', timezone: 'Asia/Kuala_Lumpur' },
  run: async (payload) => {
    for (const org of await getActiveOrgs()) {
      const html = await renderWeeklyDigest(org.id, payload.lastTimestamp, payload.timestamp)
      await sendEmail(await getOrgAdmins(org.id), 'Your weekly Boost Coach digest', html)
    }
  },
})
```

Boost HQ reads the rollup's pre-computed rows from the DB through `HqDataSource` (`src/lib/hq/`), never Trigger.dev run status directly. The `SampleHqDataSource` already proves the snapshot shape against the demo data.

Env and commands:

| Var | Purpose |
|---|---|
| `TRIGGER_SECRET_KEY` | Per-environment server key (`tr_dev_*` / `tr_prod_*`). Determines which environment `deploy` and triggers hit. Must match between frontend and backend if the frontend ever triggers tasks. |
| `TRIGGER_PROJECT_REF` | Project id, or set `project` in `trigger.config.ts`. |
| `ANTHROPIC_API_KEY` | Backend only. Never in the browser, never in Trigger.dev env-sync. |
| `MONGODB_URI` | One cluster, one DB, `orgId` on every collection. |

```
npx trigger.dev@latest dev      # local worker, hot reload, unbilled dev runs
npx trigger.dev@latest deploy   # ship tasks + schedules to the active env
```

If chunked task output to the browser is ever needed: a task registers `metadata.stream(key, asyncIterable)` and the frontend consumes it with `useRealtimeRunWithStreams` from `@trigger.dev/react-hooks`, using a server-minted scoped Public Access Token. `EngineChunk` is already a valid payload shape for this.

## 5. The feedback loop

The testing build ships reply ratings (thumbs on every coach message, `useCoachQuality`). Production turns that into the coach's improvement loop:

1. Ratings and (later) "Teach Aida" corrections write to the DB per org.
2. `hq-nightly-rollup` aggregates coach quality per org; the digest surfaces it to admins.
3. A reviewed export of low-rated exchanges feeds system-prompt and intent-library tuning. Human review sits between raw feedback and any prompt change.

## 6. Rollout order

1. Stand up `boost-coach_backend`: auth (org-scoped), MongoDB, `POST /coach/reply` streaming route. Implement `LiveCoachEngine`. Ship: real coach, everything else still local.
2. Move profile, assessment, progress, ratings, and custom use cases from localStorage to the DB (zustand becomes a cache of server state).
3. Add the Trigger.dev project: `hq-nightly-rollup` first, switch Boost HQ from `SampleHqDataSource` to `HqLiveDataSource`.
4. `weekly-admin-digest`, `weekly-plan-build`, `cert-issuance` (PDF + HRD Corp paperwork export).
5. Enterprise: SSO, verified-domain auto-join, org AI-policy injection into the coach system prompt.
