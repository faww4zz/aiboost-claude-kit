# The improved prompt

The original ask, restated as the brief we actually executed.

> **Original:** "Reverse engineer sectionai.com's AI coach and whatever product they sell other than the service, cause I have a training company but I want to create the same product as part of my service. Then recreate it. Use dynamic workflows, orchestrate a team of devs. API keys come later. Testing version, but make it look like the final version."

## The executable brief

**Role.** You are the product lead and engineering orchestrator for AI Boost Center (AIBC), a Malaysian AI training company. Your job: study Section (sectionai.com), extract their product model, and ship a working recreation branded for AIBC.

**Step 1 — Competitive teardown.** Map every product Section sells beyond live training services:

1. Section Coach (formerly ProfAI): a personalized AI coach for every employee. Adapts to role, industry, and skill level. Coaches from first prompt to building agents. Hands-on practice, not passive video.
2. Use Case Coach: recommends high-value AI use cases per role, guides people through building their own, and lets teams share what works.
3. AI Proficiency Benchmark: an assessment that scores each person's AI fitness, places them on a level, and drives a personalized plan. Their research: only 5.5% of the workforce reaches Practitioner or Expert.
4. AI Academy: a course catalog (on-demand + live), professor-led, with certificates. Pricing ladder: Free → $41/mo → $82/mo → $750/seat for teams under 100 → custom for 100+.
5. Section HQ: the admin side. Track usage, measure AI fitness across the org, real-time insights, adoption roadmap.

**Step 2 — Recreate, don't copy.** Build "Boost Coach" as an original product in the same category: AIBC's name, voice, palette, level framework, lesson content, and pricing. No Section branding, copy, or course material. Feature parity is the target; expression is original.

**Step 3 — Build it with an orchestrated dev team.** One orchestrator (this session) scaffolds the foundation: design system, domain types, mock coach engine, chart primitives, routing. Then a dynamic workflow fans out parallel dev agents, each owning one surface (landing, onboarding + assessment, coach chat, skills, use cases, progress, team HQ, settings) plus one content agent writing real lesson and use-case material. Then integrate, build, screenshot every route, and polish until it reads as a finished product.

**Step 4 — Testing version, final look.** No real API calls. The coach runs on a scripted mock engine behind a provider interface (`CoachEngine`), so wiring a real key later is a one-file change. Settings ships an Integrations page showing exactly where keys will go. Everything else — design, copy, data density, motion — should look like the product AIBC would actually sell.

**Deliverables.**
- `boost-coach/` app pushed to `claude/section-ai-coach-recreation-iuvbvn`
- PRD (`docs/PRD.md`) covering teardown, product spec, and architecture
- A clickable demo the founder can open on any device
