# Boost Coach

The AI coaching platform by AI Boost Center. A working recreation of the Section AI product category (Section Coach / ProfAI, Use Case Coach, AI Proficiency Benchmark, Section HQ) with original AIBC branding, content, and design.

**Testing build.** The coach (Aida) runs on a scripted mock engine with simulated streaming. No API calls. The seam for real keys is `src/lib/engine/` plus Settings → Integrations.

## Run it

```bash
cd boost-coach
npm install
npm run dev
```

Open the printed URL. Take the Fitness Check, or use "Load a sample profile" on the start page to jump straight in.

## Builds

```bash
npm run build        # typecheck + production build → dist/
npm run build:demo   # single self-contained HTML file → dist-demo/index.html
```

## What's inside

- `/` marketing site, `/start` onboarding + AI Fitness Check (8 questions → score 0–100 → level)
- `/app` the platform: Home (today's plan), Coach (chat with Aida: coaching, prompt practice with rubric scoring, use-case discovery), Skills (3 programs of lessons with quizzes), Use Case Studio (library + build-your-own wizard), Progress (radar, trend, benchmark, certifications), Boost HQ (team adoption analytics on sample org data), Settings (profile, engine picker, the API-key seam)

## Where production wires in

`src/lib/engine/types.ts` defines `CoachEngine`. The UI only consumes that interface. Implement `LiveCoachEngine.respond()` (`src/lib/engine/live.ts`) over your provider's streaming API, proxy keys through a backend, and the whole product goes live without UI changes.

Docs: `docs/PRD.md` (teardown + spec), `docs/IMPROVED-PROMPT.md` (the brief).
