# Boost Coach — PRD

**Product:** Boost Coach, the AI coaching platform by AI Boost Center (AIBC).
**Status:** Testing build. Real UI, real content, mock AI engine. API keys wire in later.
**Date:** 22 Aug 2026

## 1. What Section sells (teardown)

Sourced from sectionai.com (homepage, /section-coach, /pricing, /membership), their press releases, and their AI Proficiency Report coverage.

| Section product | What it does | Our recreation |
|---|---|---|
| Section Coach (ex-ProfAI) | Personalized AI coach per employee. Adapts to role, industry, level. "From prompting to building agents." Hands-on practice. | **Coach** (persona: Aida) |
| Use Case Coach | Recommends role-specific AI use cases, guides custom builds, team sharing. Solves the "use case desert". | **Use Case Studio** |
| AI Proficiency Benchmark | Assessment → score → level → personalized plan. Only 5.5% of workforce is Practitioner+. | **AI Fitness Check** (score 0–100, 5 levels) |
| AI Academy | Course catalog, professor-led, certificates, live + on-demand. | **Skills Library** (programs → modules → lessons) |
| Section HQ | Admin: track usage, measure fitness, insights, roadmap. | **Boost HQ** |
| Certifications | Shareable certificates, team compliance. | **Certifications** (HRD Corp claimable angle) |

Their positioning we're matching in spirit: "You bought AI. That was the easy part." / "AI investment without adoption is just spend." / target of 80% of workforce using AI daily.

Their pricing ladder (for reference): Basic free → On Demand $41/mo → Unlimited $82/mo → Small teams $750/seat (<100) → Enterprise custom. Ours (RM): Starter free → Pro RM119/mo → Teams RM2,900/seat/yr → Enterprise custom, HRD Corp claimable.

## 2. The product

One web app, two faces:

- **Marketing site** (`/`): the pitch. Hero, product story, how Coach works, proficiency framework, pricing, FAQ.
- **The platform** (`/app/*` after onboarding): where employees actually train.

### 2.1 AI Fitness framework (ours)

Score 0–100 from the Fitness Check. Five levels:

| Level | Band | Meaning |
|---|---|---|
| Observer | 0–20 | Watches from the side. Hasn't made AI part of any task. |
| Explorer | 21–45 | Tries AI for one-off tasks. No repeatable habits. |
| Operator | 46–70 | Daily user. Reliable prompts, a few owned workflows. |
| Architect | 71–88 | Builds multi-step workflows and agents. Redesigns work. |
| Multiplier | 89–100 | Raises the whole team's level. Ships use cases others adopt. |

Benchmark stat we surface (mock, modeled on Section's research): most workforces sit ~74% Explorer, ~21% Observer, ~5% Operator and above.

### 2.2 Surfaces

1. **Landing** — dark ink hero, product tabs (Coach / Studio / HQ), fitness framework, testimonials (fictional but plausible MY companies), pricing, FAQ, CTA into onboarding.
2. **Onboarding + Fitness Check** (`/start`) — name, role, industry, goals → 8-question assessment (usage habits, prompting, workflows, judgment scenarios) → animated score reveal → level + personalized plan → enter app.
3. **Home** (`/app`) — "Today" view: greeting, fitness score card, streak, today's coaching plan (3 items), continue-lesson card, this week's use case suggestion.
4. **Coach** (`/app/coach`) — chat with Aida. Modes: Coaching (default), Practice (submit a prompt, get rubric feedback with scores), Discover (use-case interview). Simulated streaming, suggested replies, lesson/use-case cards inline in chat.
5. **Skills** (`/app/skills`) — 3 programs (AI Foundations / AI Operator / AI Architect), each with modules; lesson player: content steps → try-it exercise → 3-question check → completion updates progress. Locked states drive the "path" feeling.
6. **Use Case Studio** (`/app/usecases`) — library filtered by department; use-case detail (impact, time saved, difficulty, prompt template, steps); "Build your own" 4-step wizard; team-shared gallery.
7. **Progress** (`/app/progress`) — score trend line, skill radar (5 skills), weekly activity, benchmark comparison, certifications rail.
8. **Boost HQ** (`/app/hq`) — admin view: adoption KPIs, fitness distribution, weekly active coaching, department table, leaderboard, shared use-case adoption.
9. **Settings** (`/app/settings`) — profile, notifications (mock), **Integrations**: engine picker (Simulated / Claude API / OpenAI API), disabled key fields with "testing build" notice, exactly where production keys will go.

### 2.3 Mock AI engine (the seam)

```
src/lib/engine/
  types.ts   — CoachEngine interface: respond(messages, ctx) → AsyncGenerator<chunk>
  mock.ts    — MockCoachEngine: intent routing + scripted flows + simulated latency/streaming
  live.ts    — LiveCoachEngine: stub. Throws with instructions. One file to implement later.
  index.ts   — getEngine() reads settings; defaults to mock.
```

Rule: UI components never know which engine runs. Swapping to a real API later touches `live.ts` + settings only.

### 2.4 Persistence

Zustand + localStorage (safe wrappers). Profile, assessment result, lesson progress, chat history, built use cases survive refresh. "Reset demo" in settings clears it.

## 3. Design system

- **Voice:** short, declarative, specific. Sentence case headings. No em dashes. No "unlock/leverage/seamless" fluff. Reads like a sharp operator wrote it.
- **Type:** Fraunces (display serif) + Inter (UI) via Google Fonts.
- **Palette:** warm paper `#FAF7F2`, card white `#FFFFFF`, ink `#161310`, muted ink `#57534B`, hairline `#E7E1D6`, accent vermilion `#D9481C` (used sparingly: active states, highlights, the coach), dark ink sections `#161310` with paper text.
- **Charts:** validated categorical palette (blue `#2a78d6`, orange `#eb6834`, aqua `#1baf7a`, …) from the dataviz reference; text always in ink tokens; thin marks; no dual axes; legends for 2+ series.
- **Feel:** editorial-premium (Section-adjacent category language) but warmer: paper + serif + vermilion is AIBC's own look.

## 4. Architecture

- Vite + React 18 + TypeScript, Tailwind 3, HashRouter (works on any static host and in the single-file demo), zustand, lucide-react icons. No chart library: hand-rolled SVG primitives.
- `boost-coach/` inside `aiboost-claude-kit` repo. `npm i && npm run dev`.
- Single-file demo build via `vite-plugin-singlefile` for the shareable artifact.

## 5. Build orchestration

- **Phase 0 (orchestrator):** research, PRD, scaffold: tokens, types, seed-data shapes, engine, store, UI + chart primitives, router with placeholder pages, green build.
- **Phase 1 (workflow, 9 parallel agents):** content agent enriches `src/data/*` (lessons, use cases, coach scripts, team mock data, assessment items); 8 page agents each own one `src/pages/*` folder. Frozen contracts: nobody edits shared files.
- **Phase 2 (orchestrator + fixers):** typecheck, build, screenshot every route with Chromium, polish pass, push.

## 6. Later (production version)

- Wire `live.ts` to Claude API (streaming, system prompt per mode, use-case context injection).
- Coach feedback loop: in-app reply ratings (shipped in the testing build) plus a "Teach Aida" correction flow become a reviewed dataset that tunes the live coach's system prompt and intent library. The coach learns from its misses.
- Real auth + org accounts; HQ reads real telemetry.
- Chrome side-panel companion (Section Coach ships one; same engine, small surface).
- Cert PDF generation, HRD Corp claim paperwork export.
