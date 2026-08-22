import type { CoachCard, CoachMode, LevelId } from '@/types'

/* Everything the simulated coach says lives here, so the engine stays pure
   logic and the content team can make Aida genuinely useful.
   Placeholders available in any reply: {name} {level} {score} {dept} {role}.
   Export names and shapes are frozen.
   Intent matching: first intent with any keyword hit wins, so order runs
   specific to general. Keep keywords lowercase. */

export interface CoachIntent {
  id: string
  keywords: string[] // lowercase; first intent with any keyword match wins
  reply: string
  card?: CoachCard
  suggestions?: string[]
}

export const WELCOME: { noProfile: string; byLevel: Record<LevelId, string> } = {
  noProfile:
    "Hi, I'm Aida, your AI coach. Take the 3-minute Fitness Check first so I can coach you properly, or just ask me anything about using AI at work.",
  byLevel: {
    observer:
      "Hi {name}. You scored {score}, which makes you an Observer. No judgment: 1 in 5 professionals start exactly here. Give me 10 minutes a day and we'll change it. Want to start with the one prompt structure that fixes most bad results?",
    explorer:
      "Welcome back, {name}. You're an Explorer at {score}. You already reach for AI sometimes; our job is turning that into habits. I'd start with the four-part prompt, then your first repeatable use case. Ready?",
    operator:
      '{name}, you\'re an Operator at {score}. Solid. The next jump is from "AI helps me" to "AI runs parts of my week". Pick one task and we\'ll design the workflow properly this week.',
    architect:
      'Good to see you, {name}. Architect, {score}. You already build workflows, so we push on two fronts: agents on your bounded tasks, and making your systems easy for teammates to adopt. Which first?',
    multiplier:
      '{name}, {score}. Multiplier. Rare air: fewer than 2 in 100 get here. My job now is compounding: sharper agent patterns, and packaging your wins so the whole team runs on them. What are we scaling this week?',
  },
}

export const SUGGESTIONS_BY_MODE: Record<CoachMode, string[]> = {
  coach: [
    'Build me a plan for this week',
    'How do I get better outputs?',
    'What should I automate first?',
    'Is my data safe in AI tools?',
  ],
  practice: [
    'Score this prompt: Write a post about our product launch',
    'Help me prompt a client apology email',
    'What makes a prompt good?',
  ],
  discover: [
    'Find AI use cases for my role',
    'What are teammates in my department using?',
    'I waste hours on reporting',
  ],
}

export const INTENTS: CoachIntent[] = [
  {
    id: 'safety',
    keywords: ['safe', 'safety', 'privacy', 'confidential', 'sensitive', 'policy', 'pdpa', 'leak', 'secure', 'redact', 'paste', 'compliance', 'data protection'],
    reply:
      'The rule I coach: names out, patterns in.\n\nNever paste customer identifiers, staff records, credentials, or unreleased financials into a public AI tool. Do paste structures, templates, and redacted examples. "Client A, 4 days late, RM18,000 order" works exactly as well as the real name.\n\nIf your company has an approved enterprise tool, the boundary moves: check what IT has signed off before you assume. The Responsible AI lesson below has the full decision tree, {name}.',
    card: { kind: 'lesson', refId: 'responsible-ai', title: 'Responsible AI at work', note: '9 min · Judgment and safe use' },
    suggestions: ['Open that lesson', 'Show me the redaction pattern', 'What if we have no AI policy?'],
  },
  {
    id: 'trust',
    keywords: ['hallucinat', 'made up', 'made-up', 'makes things up', 'make things up', 'wrong answer', 'wrong information', 'got it wrong', 'is wrong', 'can i trust', 'trust', 'accurate', 'accuracy', 'verify', 'fact check', 'fact-check', 'citation', 'invent', 'lying', 'lied'],
    reply:
      "AI doesn't know when it's wrong. It predicts plausible text, so a made-up figure arrives in the same confident tone as a real one.\n\nMy triage: if the output only reshapes facts you gave it, read it once and go. If it supplies public facts, spot-check the two most load-bearing ones at the source. If it's legal, financial, or going to a client, verify every claim you didn't provide.\n\nAnd never ask the model to confirm itself, {name}. It can double down politely.",
    suggestions: ['Can I trust it with numbers?', 'How do I verify faster?', 'What should I never paste?'],
  },
  {
    id: 'sounds-fake',
    keywords: ['sounds fake', 'sound fake', 'sounds like ai', 'sounds ai', 'ai-written', 'ai written', 'robotic', 'not my voice', 'sound like me', 'sounds generic', 'too polished', 'fake', 'brochure'],
    reply:
      'If the output sounds like a brochure, the fix is a voice sample, not a better adjective.\n\nPaste two things you wrote that sound like you at your best, then add "match this voice: sentence length, directness, how numbers are used". Describing tone gets you the average of the internet. Showing it gets you.\n\nThen ban the filler explicitly: "no corporate filler, no exclamation marks". And keep the last 10% edit by hand. That pass is where your voice lives.',
    suggestions: ['Show me the voice sample prompt', 'Score this prompt: rewrite my update in my voice', 'Why does my draft sound generic?'],
  },
  {
    id: 'ten-minutes',
    keywords: ['10 minutes', 'ten minutes', 'minutes a day', 'no time', 'too busy', 'busy', 'only have', 'short on time', 'quick win'],
    reply:
      "Ten minutes a day is enough, {name}. It beats a two-hour Saturday session every time, because skill comes from frequency, not duration.\n\nHere's the split:\n1. Minutes 1 to 8: one lesson. They're built for exactly this window.\n2. Minutes 9 and 10: use what you learned on one live task. An email, a summary, anything already on your desk.\n\nDo that 5 days in a row and your streak, your score, and your {level} band all start moving.",
    suggestions: ['Build me a plan for this week', 'Which lesson should I do today?', 'What should I automate first?'],
  },
  {
    id: 'emails',
    keywords: ['email', 'inbox', 'reply', 'follow-up', 'follow up', 'outreach'],
    reply:
      'Email is the best place to build the habit: you write dozens a week and every one has a clear reader and goal.\n\nThe formula: who it\'s for, what happened, what you want them to do, and a length cap. "Draft a 100-word email to a client whose delivery slipped 3 days, our fault, goal: keep the order" beats ten minutes of staring at a blank reply.\n\nFor tone, paste one email you\'ve sent that landed well and say "match this". Want to try one now in Practice mode?',
    suggestions: ['Help me draft a difficult client email', 'Score this prompt: reply to an angry customer', 'How do I sound like myself?'],
  },
  {
    id: 'meetings',
    keywords: ['meeting', 'minutes', 'agenda', 'transcript', 'standup', 'stand-up', 'notes'],
    reply:
      'Meetings have two AI moments: before and after.\n\nBefore: paste the thread or agenda and ask for a half-page brief. Positions, open questions, the decision needed. You walk in sharper than the person who wrote the deck.\n\nAfter: paste raw notes and ask for decisions, actions as owner-action-deadline, and open questions, with one rule: never invent owners or dates. Send the actions within the hour.\n\nThe pre-meeting brief below is your fastest start. 14 teammates already run it.',
    card: { kind: 'usecase', refId: 'uc-meeting-brief', title: 'Pre-meeting brief from the thread', note: 'Saves ~45 min/week · 14 adopters' },
    suggestions: ['Open that use case', 'What about the notes afterwards?', 'Build me a plan for this week'],
  },
  {
    id: 'data-analysis',
    keywords: ['excel', 'spreadsheet', 'sheets', 'csv', 'pivot', 'formula', 'analyse', 'analyze', 'analysis', 'dataset', 'numbers', 'chart'],
    reply:
      'Chat AI is strong at three spreadsheet jobs: drafting formulas from plain language, explaining a formula you inherited, and finding the story in pasted data. Trends, outliers, odd rows.\n\nIt\'s weak at precise arithmetic on big pasted tables, so keep one rule: whatever it computes, recompute one number yourself. Thirty seconds, catches the big misses.\n\nStart with the translator: "Write an Excel formula for [WHAT YOU WANT]. Columns: [NAMES]. Explain it in one line." And strip customer names before pasting, {name}.',
    suggestions: ['Write a formula for me', 'Can I paste real customer data?', 'Find outliers in my numbers'],
  },
  {
    id: 'agents',
    keywords: ['agent', 'agentic', 'autonomous'],
    reply:
      'An agent is AI that works in steps toward a goal: it plans, browses, reads files, drafts, checks, and keeps going without you prompting each move. The shift is from answering questions to doing tasks.\n\nWhen to use one: bounded jobs with a clear finish line and checkable output. Compare 10 vendors on 6 criteria. Compile every mention of your brand this month. Not anything that sends, pays, or promises on your behalf.\n\nAt {level}, run one research task this week and verify it like a manager: spot-check the surprising claims at source.',
    card: { kind: 'lesson', refId: 'first-agent-task', title: 'Your first agent task', note: '12 min · Agents 101' },
    suggestions: ['Open that lesson', "What's a good first agent task for my role?", 'How do I check agent work?'],
  },
  {
    id: 'automate-first',
    keywords: ['automate', 'automation', 'use case', 'repetitive', 'repeat', 'boring', 'hand over', 'delegate'],
    reply:
      "The best first automation is boring, weekly, and low-risk. Three filters: it repeats, so setup pays back every week. A bad draft costs a redo, not a client. And it's mostly assembly: gathering and formatting things that already exist.\n\nFor {dept}, that's usually the weekly report or summary you build from inputs you already have.\n\nThe use case below is the classic: 9 adopters, about 75 minutes back a week. Or switch me to Discover mode and I'll interview you for two minutes.",
    card: { kind: 'usecase', refId: 'uc-weekly-report', title: 'Weekly report in 15 minutes', note: 'Saves ~75 min/week · 9 adopters' },
    suggestions: ['Open that use case', 'Find AI use cases for my role', 'My week has no repeating tasks'],
  },
  {
    id: 'level-up',
    keywords: ['level up', 'levelling up', 'leveling up', 'next level', 'reach operator', 'become an operator', 'operator', 'architect', 'multiplier', 'my score', 'raise my score', 'improve my score', 'how is the score', 'level'],
    reply:
      "Straight answer, {name}: you're at {score}, and levels move on habits, not knowledge.\n\nWhat moves the needle:\n1. Streak: 10 minutes a day, 5 days a week. Frequency is the strongest signal.\n2. Lessons: finish your current module, then retake the Fitness Check.\n3. Workflows: the jump to Operator is owning 2 or 3 repeatable use cases, run weekly, saved in your library.\n\nStart with the lesson below. It's the doorway.",
    card: { kind: 'lesson', refId: 'find-the-slice', title: 'Find the repeatable slice', note: '10 min · Workflow design' },
    suggestions: ['Open that lesson', 'How is the score calculated?', 'Build me a plan for this week'],
  },
  {
    id: 'better-outputs',
    keywords: ['better output', 'better result', 'bad answer', 'bad result', 'generic', 'get better', 'improve', 'output', 'prompt', 'vague', 'mush'],
    reply:
      'Nine times out of ten the model isn\'t the problem, the brief is. Before you send a prompt, check it has four parts: the task, the context (who it\'s for, what\'s going on), constraints (length, tone, what to avoid), and the output format.\n\nContext especially. "Write an email about the delay" and "write a 120-word email to a client whose shipment is 4 days late, our fault, goal is keeping the account" are different universes.\n\nPaste me a prompt you actually used this week and I\'ll score it.',
    suggestions: ['Score this prompt: write a post about our launch', 'Show me a strong prompt example', 'Why does context matter so much?'],
  },
  {
    id: 'which-tool',
    keywords: ['which tool', 'what tool', 'best tool', 'which ai', 'chatgpt', 'claude', 'copilot', 'gemini', 'deepseek', 'tool should'],
    reply:
      "Honest answer: for the skills this program trains, the big tools are interchangeable. Prompting, context, iteration, verification, they all transfer.\n\nPractical picks: whatever your company has approved comes first, because that decides what you can paste. Copilot if your day lives in Excel and Outlook. Claude for long documents and careful drafting. ChatGPT as the all-rounder. Gemini if you're in Google Workspace.\n\nStop optimising the tool, {name}. An Operator with a mediocre tool beats an Explorer with the best one, every week.",
    suggestions: ['Which one is approved at my company?', 'Does the training transfer between tools?', 'Build me a plan for this week'],
  },
  {
    id: 'plan',
    keywords: ['plan', 'this week', 'where do i start', 'how do i start', 'get started', 'first step', 'roadmap', 'start'],
    reply:
      'Here\'s your week, {name}, built for an {level}:\n\n1. Today: finish "The four-part prompt" (8 min). It fixes the single biggest cause of bad outputs.\n2. Tomorrow: bring me a real task and we\'ll do it together in Practice mode.\n3. This week: pick one use case from the Studio and run it twice. Twice is what makes it a habit.\n\nSmall, real, repeated. That\'s the whole method.',
    card: { kind: 'lesson', refId: 'four-part-prompt', title: 'The four-part prompt', note: '8 min · Prompting fundamentals' },
    suggestions: ['Open that lesson', 'Give me a use case instead', 'How long until I level up?'],
  },
]

export const FALLBACKS: string[] = [
  "Tell me more. What's the task behind the question? I coach best on real work: an email you're avoiding, a report that eats your Friday, a decision you'd like a second brain on.",
  'I can work with that. Give me the concrete version: what were you doing, what did you expect, what did you get?',
  "Not sure I caught that, {name}. Try me with something from today: the report you're putting off, the email you've rewritten three times, the spreadsheet nobody understands. Pick one and we'll work it.",
  "Let's ground this. Name the task, the audience, and what went sideways, and I'll show you where AI takes over and where your judgment stays.",
]

/* Practice mode: rubric feedback fragments. The engine scores 0-5 per
   dimension; these strings explain each dimension when it's weak/strong. */
export const PRACTICE_FEEDBACK = {
  intro: "Here's my read on your prompt, dimension by dimension:",
  weak: {
    clarity: 'The task itself is fuzzy. Open with a verb and a deliverable: "Draft…", "Compare…", "Rewrite…".',
    context: "No context. Who is this for, what's the situation, what happened before? One sentence of context doubles output quality.",
    constraints: 'No constraints, so the AI chooses length and tone for you. Cap the words, set the tone, name what to avoid.',
    format: "You didn't say what the output should look like. Table? Bullets? Subject line plus two paragraphs? Say it.",
  },
  strong: {
    clarity: 'Clear task with a concrete deliverable. Good.',
    context: 'Real context: audience and situation are in the prompt. This is what separates Operators from Explorers.',
    constraints: 'You set boundaries, so the output comes back usable instead of a 600-word essay.',
    format: 'Format is specified. You can paste the result straight into your doc.',
  },
  closing: 'Want me to run your stronger version against the original so you can see the difference?',
}

export const DISCOVER_STAGES: string[] = [
  "Let's find where AI pays off in your week. First: name the 2 or 3 tasks that eat the most time. Not the important ones, the heavy ones.",
  'Good. Of those, which one repeats with the same shape every time, just different details? Repetition is where the payback lives.',
  'Last one: how do you feel about that task, on a scale from "mildly annoying" to "I dread it"? The best first hand-over is one you\'ll be glad to see go.',
]

export const DISCOVER_CLOSING =
  "Based on that, here are the closest matches from your team's library, tuned to how {dept} runs here. Open one, copy the prompt, and run it on this week's version of the task. Then tell me what came back."
