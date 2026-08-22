import type { Program } from '@/types'

/* Skills Library: 3 programs, 3 modules each, 20 lessons.
   Export name and shape are frozen. */

export const PROGRAMS: Program[] = [
  {
    id: 'foundations',
    title: 'AI Foundations',
    level: 'explorer',
    summary: 'Prompting that works, judgment you can defend, and your first real use case.',
    outcome: 'You use AI most working days and trust your own results.',
    modules: [
      {
        id: 'prompting-fundamentals',
        title: 'Prompting fundamentals',
        summary: 'The four-part prompt, the iteration loop, and examples that set the voice.',
        lessons: [
          {
            id: 'four-part-prompt',
            title: 'The four-part prompt',
            minutes: 8,
            summary: 'Task, context, constraints, format. Miss one and you get mush.',
            steps: [
              {
                heading: 'Why "write me an email" fails',
                body: 'A vague prompt forces the AI to guess your situation, your reader, and your goal. It guesses averagely, because it was trained on averages.\n\nSpecific beats clever. There is no magic phrase and no secret persona trick that outperforms a clear brief. The fix is structure.',
                tip: 'If a colleague could not do the task from your prompt, the AI cannot either.',
              },
              {
                heading: 'The four parts',
                body: 'Task: what you want done, starting with a verb. Context: the situation and the audience. Constraints: length, tone, what to avoid. Format: what the output should look like.\n\nMost people write the task and stop. The other three parts are where the quality comes from.',
                example: {
                  label: 'A prompt with all four parts',
                  content: 'Draft a 120-word email to a client whose shipment is 4 days late (our fault, port congestion). Goal: keep the account, offer a 5% credit. Tone: direct, no corporate filler. Format: subject line + 2 short paragraphs.',
                },
              },
              {
                heading: 'Context does the heavy lifting',
                body: '"Write an email about the delay" and "write an email to a client whose shipment is 4 days late, our fault, and we want to keep the account" produce different universes of output.\n\nOne sentence of situation plus one of audience is usually enough. You are briefing a fast colleague who knows nothing about your week.',
              },
              {
                heading: 'Assemble it in 30 seconds',
                body: 'Before you hit enter, scan the prompt: verb? situation? reader? length? format? Five checks, one second each.\n\nThis becomes automatic within a week. Operators do not think about the four parts any more than drivers think about mirrors. But they check them every time.',
                example: {
                  label: 'Weak, then strong',
                  content: 'Weak: "Write something about our Q3 results for staff."\n\nStrong: "Draft a 150-word staff update on Q3 results. Context: revenue up 8%, one depot closed in Johor, no layoffs. Tone: straight, no spin. Format: 3 short paragraphs, no bullet points."',
                },
              },
            ],
            exercise: {
              instruction: 'Rewrite this prompt with all four parts: "Summarise this report." Invent a plausible report and reader.',
              placeholder: 'Type your improved prompt…',
            },
            quiz: [
              {
                prompt: 'Which part is missing: "Write a 100-word LinkedIn post about our new warehouse, casual tone"?',
                options: ['Task', 'Context', 'Constraints', 'Format'],
                correct: 1,
                explain: 'Who is the audience and why does the warehouse matter? That situation is context.',
              },
              {
                prompt: 'Your draft came back at 400 words when you needed 100. Which part did you skip?',
                options: ['Task', 'Context', 'Constraints', 'Format'],
                correct: 2,
                explain: 'Length is a constraint. Leave it out and the model picks a length for you, usually a long one.',
              },
              {
                prompt: 'Which opening does the most work in a prompt?',
                options: [
                  '"Please could you help me with something"',
                  '"Draft a 150-word update for warehouse staff on…"',
                  "\"You are the world's best copywriter\"",
                  '"Hi! Quick question"',
                ],
                correct: 1,
                explain: 'A verb plus a deliverable tells the model what done looks like. Flattery and warm-ups do nothing.',
              },
            ],
          },
          {
            id: 'iterate-not-retype',
            title: "Iterate, don't retype",
            minutes: 7,
            summary: 'The first answer is a draft, not a verdict. Follow-ups do the polishing.',
            steps: [
              {
                heading: "Reply, don't restart",
                body: 'Most people read a weak first answer and close the tab. That is like firing a new hire on day one, before lunch.\n\nThe model keeps the whole conversation in view. A five-word follow-up carries everything you have already said, so refining costs seconds. Retyping from scratch costs minutes and throws the context away.',
              },
              {
                heading: 'Three follow-ups fix most drafts',
                body: 'Tighten: "Cut this to 100 words, keep the offer." Shift: "Same content, rewrite it for the CFO." Multiply: "Give me 3 versions with different opening lines."\n\nEach takes under ten seconds to type. Chain them: tighten, then shift, then pick the best of three.',
                example: {
                  label: 'A real iteration chain',
                  content: '1. First prompt: draft the client update.\n2. "Cut it to 120 words, keep the apology and the new date."\n3. "Less formal. We have worked with them for 6 years."\n4. "Give me 2 subject line options."',
                },
              },
              {
                heading: 'Make it critique itself first',
                body: 'Before you start editing by hand, ask the model what is weak. It is a decent critic of its own work, and the critique is free.\n\nThen have it rewrite only what it flagged. You stay the editor, it stays the drafter.',
                example: {
                  label: 'The critique prompt',
                  content: 'List the 3 weakest sentences in your draft and why. Then rewrite only those 3 and keep the rest exactly as is.',
                },
              },
            ],
            exercise: {
              instruction: 'Recall an output this week that was almost right. Write the one follow-up that would have fixed it.',
              placeholder: 'My follow-up: …',
            },
            quiz: [
              {
                prompt: 'The draft is good but too formal for a WhatsApp group. Best move?',
                options: [
                  'Start a new chat with a longer prompt',
                  'Reply: "Make it casual for WhatsApp, max 3 lines"',
                  'Fix it by hand, faster than explaining',
                  'Ask for 10 versions and pick one',
                ],
                correct: 1,
                explain: 'One targeted follow-up keeps everything you liked and changes only the register. Ten seconds.',
              },
              {
                prompt: 'Why iterate in the same chat instead of starting fresh?',
                options: [
                  'Fresh chats give lower-quality answers',
                  'The model still has your context, so follow-ups can be short',
                  'It saves your usage quota',
                  'New chats are against most policies',
                ],
                correct: 1,
                explain: 'Context carries. "Shorter" only works because the model remembers what it wrote.',
              },
            ],
          },
          {
            id: 'show-an-example',
            title: 'Show it an example',
            minutes: 6,
            summary: 'One pasted example beats three paragraphs of description. Voice is caught, not explained.',
            steps: [
              {
                heading: 'Adjectives are weak instructions',
                body: '"Professional but friendly" describes half the emails ever written. The model averages them and you get beige.\n\nAn example is worth a thousand adjectives. Paste one thing you wrote that sounds like you on a good day, and say "match this voice".',
              },
              {
                heading: 'The sample-plus-task pattern',
                body: 'Two samples beat one, because the model triangulates what is consistent between them. That consistent part is your voice.\n\nAdd "match the structure and voice, not the content" so last week\'s facts do not leak into this week\'s draft.',
                example: {
                  label: 'Voice matching',
                  content: "Here are 2 updates I wrote that landed well:\n[PASTE UPDATE 1]\n[PASTE UPDATE 2]\n\nMatch this voice: sentence length, directness, how numbers are used. Now draft this week's update from these notes: [PASTE NOTES]. Match the structure and voice, not the content.",
                },
              },
              {
                heading: 'Templates are examples too',
                body: 'Your team\'s report format, your proposal skeleton, the minutes layout your boss likes: paste them once and say "use exactly this structure".\n\nFrom then on, output arrives pre-formatted. You stop reformatting and start reviewing.',
                tip: 'Keep one "voice file" note with your 2 or 3 best samples. Paste it at the start of any writing session.',
              },
            ],
            exercise: {
              instruction: 'Find one email you wrote that sounds like you at your best. Write the prompt that uses it as a voice sample for your next update.',
              placeholder: 'Here is an email that sounds like me: …',
            },
            quiz: [
              {
                prompt: 'Fastest way to make output match your house style?',
                options: [
                  'Describe the style in 5 adjectives',
                  'Paste 2 real examples and say "match this"',
                  'Write a one-page style guide first',
                  'Regenerate until one sounds right',
                ],
                correct: 1,
                explain: 'Examples transfer style in one shot. Adjectives average; regeneration gambles.',
              },
              {
                prompt: 'What does "match the voice, not the content" prevent?',
                options: [
                  'The model writing too casually',
                  "Last week's facts leaking into this week's draft",
                  'The output being too short',
                  'Plagiarism claims',
                ],
                correct: 1,
                explain: "Without it, models happily reuse the sample's details. You want its shape, not its facts.",
              },
            ],
          },
        ],
      },
      {
        id: 'judgment-safe-use',
        title: 'Judgment and safe use',
        summary: 'When to trust output, how to verify fast, and what never leaves the building.',
        lessons: [
          {
            id: 'spot-hallucinations',
            title: 'When AI makes things up',
            minutes: 8,
            summary: 'Models predict plausible text, not verified truth. Learn the risk zones and the 60-second triage.',
            steps: [
              {
                heading: 'Fluent wrongness',
                body: 'A model completes text with whatever is most plausible. When it knows the answer, plausible and true overlap. When it does not, it produces something that merely sounds true.\n\nThere is no warning tone. A made-up statistic arrives in the same confident voice as a real one. Your defence is knowing where to look, not hoping to notice.',
              },
              {
                heading: 'The high-risk zones',
                body: 'Highest risk: specific numbers, names, dates, quotes, citations, laws and regulations, anything recent, anything niche. These are facts the model supplied.\n\nLowest risk: rewriting your own text, structuring your own notes, brainstorming options. Here the facts are yours; the model only reshapes them.\n\nThe rule: risk follows facts the model added, not facts you gave it.',
              },
              {
                heading: 'The 60-second triage',
                body: 'Green: the output reshapes what you provided. Read once, use.\n\nAmber: it contains public facts you did not supply. Spot-check the 2 most load-bearing ones at the source.\n\nRed: legal, financial, or medical claims, or anything going outside the company. Verify every supplied fact, or do not use it.',
                example: {
                  label: 'A prompt that helps you check',
                  content: 'List every factual claim in your last answer that I did not give you, with a one-line note on how confident you are and how I could verify each.',
                },
              },
            ],
            exercise: {
              instruction: 'Paste any AI answer you received this week and list the claims you would have to verify before sending it to a client.',
              placeholder: 'Claim 1: … source to check: …',
            },
            quiz: [
              {
                prompt: 'Which output needs the least verification?',
                options: [
                  'A summary of your own meeting notes',
                  'Market size figures for a pitch deck',
                  'A quoted regulation with section numbers',
                  'A list of competitor prices',
                ],
                correct: 0,
                explain: 'Your notes are your facts; the model only restructured them. The other three are supplied facts, all amber or red.',
              },
              {
                prompt: 'The model states a PDPA penalty figure for your compliance deck. You:',
                options: ['Use it, it sounded specific', 'Check the Act or an official source first', 'Ask the model if it is sure', 'Round it down to be safe'],
                correct: 1,
                explain: 'Asking the model to confirm is not verification. It can double down as fluently as it invents.',
              },
              {
                prompt: 'What makes hallucinations genuinely dangerous?',
                options: [
                  'They are usually obvious',
                  'They read exactly as confident as correct output',
                  'They only happen with long prompts',
                  'They only affect free tools',
                ],
                correct: 1,
                explain: 'Fluency is constant, accuracy is not. That mismatch is the whole trap.',
              },
            ],
          },
          {
            id: 'responsible-ai',
            title: 'Responsible AI at work',
            minutes: 9,
            summary: 'Names out, patterns in. The never-paste list, the redaction habit, and owning what you send.',
            steps: [
              {
                heading: 'The never-paste list',
                body: 'Into a public AI tool, never paste: customer names or contact details, staff records or IC numbers, passwords and API keys, unreleased financials, or anything under NDA.\n\nIn Malaysia, personal data handling sits under the PDPA, and your employment contract almost certainly covers confidential information. "The AI wrote it" is not a defence you want to test.',
              },
              {
                heading: "Redact, don't abstain",
                body: 'The wrong lesson is "so I cannot use AI for real work". The right lesson is redaction.\n\n"Client A, 4 days late, RM18,000 order, second incident this quarter" gives the model everything it needs. The pattern carries the meaning; the name carries only the risk.',
                tip: 'Keep placeholders consistent: Client A stays Client A through the whole chat, so you can find-and-replace afterwards.',
              },
              {
                heading: 'Know which tool is which',
                body: 'Free public chatbots, enterprise tools with data agreements, and tools your company has formally approved are three different risk levels.\n\nFind out what IT has signed off before you assume. If no policy exists, ask who owns the question. Being the person who asked is a good look; being the person in the incident report is not.',
              },
              {
                heading: 'You sign what you send',
                body: 'AI drafts, you approve. The moment you hit send, the words are yours, including the made-up ones.\n\nSo the habit is simple: never forward output you have not read, and read it as a sceptical editor, not a relieved author.',
              },
            ],
            exercise: {
              instruction: 'Write your own 3-line rule card: what you will never paste, how you redact, and which tool you use for what.',
              placeholder: '1. Never paste: …\n2. I redact by: …\n3. Tools: …',
            },
            quiz: [
              {
                prompt: 'Safe to paste into a public chatbot?',
                options: [
                  'A customer list with emails, for segmenting',
                  'Your report template with figures replaced by X',
                  "A staff member's IC number, for a letter",
                  'Draft results before the announcement',
                ],
                correct: 1,
                explain: 'The template is structure, not data. The other three are identifiers, personal data, and market-sensitive information.',
              },
              {
                prompt: 'Fastest compliant way to get AI help on a sensitive client email?',
                options: [
                  'Skip AI for anything sensitive',
                  'Replace names and identifiers with placeholders, then draft',
                  'Paste it, then delete the chat afterwards',
                  'Use a personal account so work is not involved',
                ],
                correct: 1,
                explain: 'Deleting a chat does not undo a disclosure, and personal accounts make it worse. Redaction keeps both speed and safety.',
              },
              {
                prompt: 'Who is accountable for an AI-drafted report you send out?',
                options: ['The tool vendor', 'You', 'Whoever wrote the prompt template', 'Nobody, if it is disclosed'],
                correct: 1,
                explain: 'Your name is on it. AI is a drafter, and drafters do not carry accountability. Senders do.',
              },
            ],
          },
        ],
      },
      {
        id: 'first-use-case',
        title: 'Your first use case',
        summary: 'Pick one weekly task, hand over the assembly, and make it stick.',
        lessons: [
          {
            id: 'pick-your-first-win',
            title: 'Pick your first win',
            minutes: 7,
            summary: 'Weekly, low-risk, assembly-heavy. Score your recurring tasks and pick one.',
            steps: [
              {
                heading: 'The three filters',
                body: 'Weekly: the task repeats, so your setup effort pays back every single week.\n\nLow-risk: a bad draft costs you a redo, not a client or a compliance issue.\n\nAssembly-heavy: the inputs already exist and the work is mostly gathering, structuring, and formatting. That is the work AI does best.',
              },
              {
                heading: 'Score your week',
                body: 'List your 5 most repetitive tasks. Score each from 1 to 5 on the three filters. Highest total wins.\n\nOr make the model do it. The scoring itself is a fine first prompt.',
                example: {
                  label: 'The scoring prompt',
                  content: 'My recurring tasks: [LIST 5 TASKS].\nScore each 1 to 5 on: happens at least weekly, low risk if the draft is bad, mostly assembling inputs that already exist.\nShow a table, rank them, and tell me which to automate first and why.',
                },
              },
              {
                heading: 'Do not start with the pain',
                body: 'Your most painful task is usually painful because it is judgment-heavy and high-stakes. Bad first target.\n\nStart with the boring one you could do half-asleep. Boring means well-understood, and well-understood means easy to check.',
              },
            ],
            exercise: {
              instruction: 'List your 5 recurring tasks and run the scoring prompt. Write down the winner and its score.',
              placeholder: 'Task 1: … 12/15\nTask 2: …',
            },
            quiz: [
              {
                prompt: 'Which is the best first use case?',
                options: [
                  'The quarterly strategy memo for the board',
                  'The weekly status report built from your own notes',
                  'A one-off apology for a major outage',
                  'Annual salary review letters',
                ],
                correct: 1,
                explain: 'Weekly, low-stakes, and assembled from inputs you already have. The other three are rare, risky, or both.',
              },
              {
                prompt: 'Why not start with your most painful task?',
                options: [
                  'Pain usually means judgment-heavy and high-stakes',
                  'AI cannot help with painful tasks',
                  'Painful tasks take too long to prompt',
                  'You should, actually',
                ],
                correct: 0,
                explain: 'The dread is telling you the stakes are high. Learn on low stakes, then climb.',
              },
            ],
          },
          {
            id: 'run-it-twice',
            title: 'Run it twice, then save it',
            minutes: 6,
            summary: 'One good run is luck. Two runs and a saved prompt is a use case.',
            steps: [
              {
                heading: 'The second run is the test',
                body: 'On run one you fiddle, adjust, and coax. That proves nothing except persistence.\n\nRun two, next week, is the real test: paste new inputs into the same prompt and see what comes back. If it needs heavy edits again, fix the prompt, not the output. You are debugging a tool, not polishing a document.',
              },
              {
                heading: 'Save it where you will find it',
                body: 'Name the prompt by its trigger, not its content: "Monday 9am: weekly report", "After every client call: follow-up".\n\nRecord three things with it: the exact prompt, what you paste in, and what you check before sending. That last line matters most.',
              },
              {
                heading: 'Count the minutes',
                body: 'Time yourself once before and once after. "45 minutes down to 12" is the sentence that convinces your boss, recruits your teammates, and keeps you going in week three.\n\nWhen the use case survives a month, share it to the team library with the honest number attached.',
              },
            ],
            exercise: {
              instruction: 'Write the trigger line for your first use case: when it runs, what you paste, what you check.',
              placeholder: 'Trigger: every Monday 9am\nPaste: …\nCheck: …',
            },
            quiz: [
              {
                prompt: 'Run two needed heavy edits again. What do you fix?',
                options: ['The output, then move on', 'The prompt, so run three works without you', 'Nothing, some tasks resist AI', 'The model, switch tools'],
                correct: 1,
                explain: 'Editing output fixes one week. Editing the prompt fixes every week after.',
              },
              {
                prompt: 'Why track minutes saved?',
                options: [
                  'It looks good in performance reviews',
                  'A concrete number builds the habit and recruits others',
                  'HR requires it for claims',
                  'It does not matter much',
                ],
                correct: 1,
                explain: 'Numbers travel. "It helps" persuades nobody; "33 minutes back every Monday" does.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'operator',
    title: 'AI Operator',
    level: 'operator',
    summary: 'Turn wins into workflows: documents, data, meetings, and repeatable systems.',
    outcome: 'You run your week on documented AI workflows.',
    modules: [
      {
        id: 'workflow-design',
        title: 'Workflow design',
        summary: 'Find the repeatable slice of any task and hand it over properly.',
        lessons: [
          {
            id: 'find-the-slice',
            title: 'Find the repeatable slice',
            minutes: 10,
            summary: 'Most tasks are 30% judgment and 70% assembly. AI takes the assembly.',
            steps: [
              {
                heading: 'Split judgment from assembly',
                body: 'Almost no task is automatable as a whole, and almost every task contains a slice that is.\n\nList the steps of one weekly task. Mark each J (judgment: deciding, weighing, reading the room) or A (assembly: gathering, formatting, first-drafting, converting). The A steps are your workflow candidates. The J steps stay yours.',
              },
              {
                heading: 'A worked example',
                body: 'Monthly client review: pull the numbers from the system (A), spot what changed and why it matters (J), draft the commentary (A, from your judgment notes), decide what to flag and what to sit on (J), format the deck (A).\n\nThree of five steps are assembly. That is the 70%, and it is where your evenings go.',
              },
              {
                heading: 'Hand over the A steps only',
                body: 'Write one prompt per assembly step, feeding it your judgment as input: "Here is what changed and why: [YOUR NOTES]. Draft the commentary in our format."\n\nThe workflow is the prompts plus a checklist of your J steps. AI assembles, you decide. Keep that boundary and quality holds.',
                tip: 'If output quality swings wildly between runs, a judgment step has crept into the prompt. Pull it back out.',
              },
            ],
            exercise: {
              instruction: 'Pick one weekly task and list its steps. Mark each J or A, and underline the first A step you will hand over.',
              placeholder: 'Step 1: … (A)\nStep 2: … (J)',
            },
            quiz: [
              {
                prompt: 'Which step of "monthly board report" is assembly, not judgment?',
                options: ['Deciding the narrative', 'Formatting KPI tables from the data export', 'Choosing what to omit', 'Handling a sensitive miss'],
                correct: 1,
                explain: 'Formatting from a data export is pure assembly. The other three need you.',
              },
              {
                prompt: 'Your report workflow gives inconsistent quality each week. Most likely cause?',
                options: ['The model got worse', 'A judgment call is hiding inside the prompt', 'The prompt is too short', 'You need an agent instead'],
                correct: 1,
                explain: 'Assembly is stable, judgment is contextual. When quality swings, you have delegated a decision that needs you.',
              },
            ],
          },
          {
            id: 'write-the-runbook',
            title: 'Write the one-page runbook',
            minutes: 8,
            summary: 'A workflow you cannot hand to a colleague is a trick, not a system.',
            steps: [
              {
                heading: 'Four lines: trigger, inputs, prompt, check',
                body: 'Trigger: when this runs. Inputs: what you paste or attach. Prompt: the exact text, with placeholders. Check: what you verify before the output leaves you.\n\nIf you cannot write the check line, you do not have a workflow yet. You have a hope.',
              },
              {
                heading: 'A filled example',
                body: 'Notice the check line is specific. "Review it" is not a check; "every figure against the export" is.\n\nWrite the runbook straight after a successful run two, while the details are fresh.',
                example: {
                  label: 'Runbook: weekly ops report',
                  content: 'Trigger: Friday 3pm, before the 4pm cut-off.\nInputs: fleet numbers export, my bullet notes from the week.\nPrompt: saved as "Weekly report v3" (template + notes).\nCheck: every figure against the export, all "CHECK:" flags resolved, names spelled right.',
                },
              },
              {
                heading: 'Version your prompts',
                body: 'When you improve a prompt, save it as v2 and keep one line on what changed: "v3: added the 10% variance flag rule".\n\nSix months in, your library is an asset: it covers your leave, trains your replacement, and follows you into your next role.',
              },
            ],
            exercise: {
              instruction: 'Write the four-line runbook for one workflow you already run, including a specific check line.',
              placeholder: 'Trigger: …\nInputs: …\nPrompt: …\nCheck: …',
            },
            quiz: [
              {
                prompt: '"Paste notes, run prompt, send." What is missing?',
                options: ['A longer prompt', 'The check step before sending', 'A better model', 'Nothing, that is the workflow'],
                correct: 1,
                explain: 'No check line means unread output leaves under your name. One bad Friday undoes ten good ones.',
              },
              {
                prompt: 'The main reason runbooks beat memory?',
                options: ['A teammate can run it when you are on leave', 'They are required for ISO audits', 'They make prompts shorter', 'Memory is fine for experts'],
                correct: 0,
                explain: 'A documented workflow survives you being away, promoted, or busy. That is what makes it a system.',
              },
            ],
          },
        ],
      },
      {
        id: 'documents-data',
        title: 'Documents and data',
        summary: 'Meetings, reports, and spreadsheets: the three paper mills of office life.',
        lessons: [
          {
            id: 'meetings-to-actions',
            title: 'Meeting notes to actions',
            minutes: 8,
            summary: 'A transcript is raw material. The deliverable is decisions, owners, and deadlines.',
            steps: [
              {
                heading: 'Capture ugly, process clean',
                body: 'Stop writing neat notes in the meeting. Capture everything messy: fragments, half-sentences, a transcript if the tool provides one.\n\nStructure is now a post-meeting job that takes 90 seconds. Your attention belongs in the room, where the judgment happens.',
              },
              {
                heading: 'The minutes prompt',
                body: 'The last sentence of this prompt is the safety rail. Owners and deadlines are exactly the fields a model will helpfully guess, and exactly the fields where a guess causes damage.\n\nUnassigned items are the real output. Those are the ones that die silently.',
                example: {
                  label: 'Notes to actions',
                  content: 'Here are my raw meeting notes: [PASTE NOTES].\nProduce:\n1. Decisions made, one line each.\n2. Actions as a table: owner | action | deadline.\n3. Open questions.\nIf an action has no owner or date in my notes, put it under "Unassigned" so I can chase it. Do not invent owners or dates.',
                },
              },
              {
                heading: 'Send within the hour',
                body: 'Actions sent while the meeting is fresh get honoured. Actions sent on Thursday get renegotiated.\n\nFollow-up prompt: "Draft a 4-line message to the group with the actions table, and one line asking the unassigned items to find owners by tomorrow."',
              },
            ],
            exercise: {
              instruction: 'Run the minutes prompt on your most recent real meeting notes. Note what landed in Unassigned.',
              placeholder: 'Paste your raw notes here…',
            },
            quiz: [
              {
                prompt: 'Why forbid the model from inventing owners and dates?',
                options: [
                  'It makes the table cleaner',
                  'Those fields are where a confident guess does real damage',
                  'Models cannot read names',
                  'It speeds up the response',
                ],
                correct: 1,
                explain: 'A fabricated deadline gets actioned or missed. Hallucination risk concentrates where fields look official.',
              },
              {
                prompt: 'When should the actions go out?',
                options: ['Within the hour, while agreement is fresh', 'End of week, batched with others', 'Only if someone asks', 'After the next meeting'],
                correct: 0,
                explain: 'Speed converts a discussion into commitments. Wait three days and the meeting happens again.',
              },
            ],
          },
          {
            id: 'reports-that-assemble',
            title: 'Reports that assemble themselves',
            minutes: 10,
            summary: 'Fix the template, feed the inputs, review the flags. Reporting drops to review time.',
            steps: [
              {
                heading: 'Fix the template once',
                body: 'A stable structure is what makes a report automatable. If your format changes every month, fix that first, with your reader, and freeze it.\n\nThe template is also where your judgment lives: the sections you chose, the order, the thresholds worth flagging. Encode it once.',
              },
              {
                heading: 'Feed it everything raw',
                body: "Last month's report is the voice sample. The rules line is the difference between a draft you can trust and a draft you must forensically audit.\n\n\"Do not fill the gap\" matters: models hate an empty section and will invent one for you.",
                example: {
                  label: 'The report prompt',
                  content: "You draft my monthly [REPORT NAME].\nStructure, use exactly: [PASTE TEMPLATE].\nStyle sample: [PASTE LAST MONTH'S REPORT].\nThis month's inputs: [PASTE NUMBERS AND NOTES].\nRules: keep every figure exactly as given. Flag any metric that moved more than 10% as \"CHECK:\". If an input is missing for a section, write \"MISSING:\", do not fill the gap. Max 400 words.",
                },
              },
              {
                heading: 'Review the flags, not the prose',
                body: 'Your review time goes to the CHECK and MISSING flags, plus the one question templates cannot answer: is the story right?\n\nThat is a 10-minute review instead of a 45-minute write. The judgment work is identical; only the typing is gone.',
              },
            ],
            exercise: {
              instruction: 'Build the report prompt for your own recurring report: template, style sample, rules.',
              placeholder: 'You draft my …',
            },
            quiz: [
              {
                prompt: "Why paste last month's report into the prompt?",
                options: ['To let the model reuse old numbers', 'As a style and voice sample', 'To make the prompt longer', 'To avoid writing a template'],
                correct: 1,
                explain: 'It shows register and phrasing. Pair it with "keep every figure exactly as given" so only style transfers, never data.',
              },
              {
                prompt: 'What does "keep every figure exactly as given" prevent?',
                options: ['Short outputs', 'Silent number drift in a document people act on', 'Format changes', 'Slow responses'],
                correct: 1,
                explain: 'A reworded sentence is a style choice. A reworded number is an incident.',
              },
              {
                prompt: 'Where should your review time go?',
                options: [
                  'Reading every sentence twice',
                  'The flags, the figures, and whether the story is right',
                  'Fixing formatting',
                  'Rewriting it in your own words',
                ],
                correct: 1,
                explain: 'The flags mark where risk concentrates. The story check is the judgment only you can do.',
              },
            ],
          },
          {
            id: 'spreadsheet-questions',
            title: 'Ask your spreadsheet questions',
            minutes: 12,
            summary: 'Formulas from plain language, plain language from formulas, and the one-hand-check rule.',
            steps: [
              {
                heading: 'What chat AI does well with data',
                body: 'Strong: drafting formulas from a description, explaining a formula you inherited, planning a pivot, spotting trends and outliers in pasted data, suggesting what to investigate.\n\nWeak: precise arithmetic over long pasted tables. A chat model reads numbers as text, so treat any total it computes in-chat as a hypothesis. Tools with a real analysis mode that runs code are a different story, which is why finance teams like Copilot inside Excel.',
              },
              {
                heading: 'The formula translator, both directions',
                body: 'The reverse direction is the sleeper hit. Every team has a haunted spreadsheet built by someone who resigned in 2023.\n\nAsk what breaks it too: merged cells, blank rows, text in number columns. Now you maintain it instead of fearing it.',
                example: {
                  label: 'Two prompts you will reuse forever',
                  content: 'Forward: Write an Excel formula for: [WHAT YOU WANT, e.g. total August revenue per customer]. Columns: A customer, B date, C amount. Explain it in one line so I can maintain it.\n\nReverse: Explain step by step what this formula does, and what breaks it: [PASTE FORMULA].',
                },
              },
              {
                heading: 'The one-hand-check rule',
                body: 'Whatever the analysis claims, recompute one number yourself: foot one total, trace one percentage. Thirty seconds.\n\nIf your hand check disagrees, treat the whole output as suspect, not one bad cell. And per the responsible AI rules: strip customer names before pasting data anywhere.',
              },
            ],
            exercise: {
              instruction: 'Take the scariest formula in a spreadsheet you use and run the reverse prompt on it.',
              placeholder: 'Explain step by step what this formula does: =…',
            },
            quiz: [
              {
                prompt: 'The safest use of pasting a data table into a chat model?',
                options: [
                  'Getting exact totals for the audit file',
                  'Spotting trends and outliers to investigate yourself',
                  'Computing commission payouts',
                  'Replacing the monthly reconciliation',
                ],
                correct: 1,
                explain: 'Direction-finding is low-stakes and checkable. Exact arithmetic in-chat is the known weak spot.',
              },
              {
                prompt: 'You inherit a formula you do not understand. First move?',
                options: ['Delete it and rebuild', 'Run the reverse prompt: explain it and what breaks it', 'Ask around the office', 'Leave it alone forever'],
                correct: 1,
                explain: 'Two minutes to understand beats a rebuild that misses the edge case the formula quietly handled.',
              },
            ],
          },
        ],
      },
      {
        id: 'personal-system',
        title: 'Your personal system',
        summary: 'A prompt library, a weekly review, and habits that compound.',
        lessons: [
          {
            id: 'prompt-library',
            title: 'Build your prompt library',
            minutes: 9,
            summary: 'Stop rewriting your best prompts. One place, named by trigger, with placeholders.',
            steps: [
              {
                heading: 'One place, named by trigger',
                body: 'Where does not matter: a notes app, a doc, the Use Case Studio. One place matters.\n\nName each entry by when it fires, not what it contains: "Monday: weekly report", "After client call: follow-up", "Month-end: variance commentary". You will search by moment, so file by moment.',
              },
              {
                heading: 'Template the variables',
                body: 'Take your best prompt and replace everything that changes week to week with [PLACEHOLDERS]. What remains is the reusable machine.\n\nA good library entry reads like a form: paste, fill 3 brackets, run.',
                example: {
                  label: 'A library entry',
                  content: 'Name: After client call: follow-up\nPrompt: Write my follow-up email from these call notes: [NOTES]. Structure: thanks with one specific detail, 3 bullets on what we agreed, next step with [DATE]. Max 120 words, direct and warm.\nCheck before sending: names, the date, nothing promised that we did not agree.',
                },
              },
              {
                heading: 'Promote your best entries to the team',
                body: 'A prompt that survives a month of weekly runs is ready for the Studio. Share it under your name with honest minutes-saved numbers.\n\nAdoption is the new authorship. The meeting brief in this library has 14 adopters, and everyone knows whose it is.',
              },
            ],
            exercise: {
              instruction: 'Create your first 3 library entries from prompts you already reuse. Name each by its trigger.',
              placeholder: '1. Monday: …\n2. After …: …\n3. Month-end: …',
            },
            quiz: [
              {
                prompt: 'Best name for a library entry?',
                options: ['"Prompt 7 final v2"', '"Monday: weekly report"', '"Good report prompt"', '"Untitled"'],
                correct: 1,
                explain: 'You will look for it on Monday morning, not under P. Triggers are how habits index.',
              },
              {
                prompt: 'What turns a prompt into a template?',
                options: ['Making it longer', 'Placeholders for everything that changes per run', 'Formal language', 'Adding more examples'],
                correct: 1,
                explain: 'The placeholders mark the variables. Everything else is the machine, and machines are what you reuse.',
              },
            ],
          },
          {
            id: 'friday-review',
            title: 'The 15-minute Friday review',
            minutes: 6,
            summary: 'Weekly reflection is what separates a habit from a phase.',
            steps: [
              {
                heading: 'Three questions',
                body: 'One: what did AI actually save me this week, in honest minutes? Two: where did it waste my time, and was that the tool or my brief? Three: what did I do manually that felt automatable?\n\nWrite the answers down. Four weeks of answers is a map of your next quarter.',
              },
              {
                heading: 'Upgrade exactly one thing',
                body: 'Pick one: sharpen one prompt, add one runbook line, or hand over one new slice. One upgrade a week is 50 a year, which is a different career.\n\nResist doing five. Five upgrades one week means zero the next three.',
              },
              {
                heading: 'Put it in the calendar',
                body: 'Friday, 4:45pm, 15 minutes, recurring. If it is not booked, it is not a system, it is a mood.\n\nThe review is also where you queue Monday\'s first 10 minutes, which is how streaks survive weekends.',
              },
            ],
            exercise: {
              instruction: 'Run the three questions on this week and write your one upgrade for next week.',
              placeholder: 'Saved: … min\nWasted: …\nAutomatable: …\nUpgrade: …',
            },
            quiz: [
              {
                prompt: 'The point of the Friday review?',
                options: ['Admin for its own sake', 'Finding the next slice and fixing what regressed', 'Reporting to your manager', 'Filling your calendar'],
                correct: 1,
                explain: 'It is a feedback loop on your system. Without it, wins quietly rot and new slices stay invisible.',
              },
              {
                prompt: 'How many upgrades per week?',
                options: ['As many as possible', 'One, done every single week', 'Five, batched monthly', 'Only when something breaks'],
                correct: 1,
                explain: 'Consistency compounds; bursts do not. One a week survives busy seasons.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'architect',
    title: 'AI Architect',
    level: 'architect',
    summary: 'Agents, multi-step automation, and leading adoption on your team.',
    outcome: 'You build agent workflows and other people adopt them.',
    modules: [
      {
        id: 'agents-101',
        title: 'Agents 101',
        summary: 'What agents can do today, and how to brief and check them.',
        lessons: [
          {
            id: 'first-agent-task',
            title: 'Your first agent task',
            minutes: 12,
            summary: 'Delegate research, not judgment. Verify like a manager, not a reader.',
            steps: [
              {
                heading: 'From answering to working',
                body: 'A chat model answers. An agent works: it plans steps, browses, reads files, drafts, checks, and keeps going toward a goal without you prompting every move.\n\nThat autonomy is the power and the risk. You are no longer reviewing an answer; you are reviewing a junior colleague\'s afternoon of work.',
              },
              {
                heading: 'Pick a bounded task',
                body: 'Good first agent tasks have a clear finish line, checkable output, and low blast radius: compare 10 vendors on 6 criteria, compile every mention of your brand this month, build the checklist from these 4 SOP documents.\n\nBad first tasks are open-ended or high-stakes: "improve our pricing", "reply to my emails". No finish line, no easy check, real damage possible.',
              },
              {
                heading: 'Brief it like a contractor',
                body: 'Deliverable, criteria, allowed sources, the "not found" rule, and format. The "do not infer" line is the single highest-value sentence in agent briefing.\n\nVague briefs do not fail loudly. They come back looking finished.',
                example: {
                  label: 'An agent brief that works',
                  content: 'Compare these 8 freight forwarders for KL to Penang trunking: [LIST].\nCriteria: pricing structure, coverage, tracking API, insurance terms, onboarding time, references.\nSources: their official sites plus 2 industry directories. List every URL you used.\nIf a criterion cannot be verified, write "not found". Do not infer.\nDeliver: comparison table, then a 5-line recommendation.',
                },
              },
              {
                heading: 'Verify like a manager',
                body: 'Managers do not redo the work; they probe it. Spot-check the surprising cells at their source. Scan the URL list for quality. Ask: "What were you least sure about?"\n\nBudget 10 minutes of verification per hour of agent work. That ratio is the deal.',
              },
            ],
            exercise: {
              instruction: 'Write the full brief you would give an agent for one bounded research task in your role: criteria, sources, format, and the not-found rule.',
              placeholder: 'Compare… criteria… sources… deliver as…',
            },
            quiz: [
              {
                prompt: 'An agent returns a vendor table with one price that looks too low. You:',
                options: ['Ship it, the rest looks right', 'Spot-check that row at the source', 'Rerun the whole task', 'Ask the agent if it is sure'],
                correct: 1,
                explain: 'Verify like a manager: spot-check the suspicious claim at its source.',
              },
              {
                prompt: 'Which is the best first agent task?',
                options: [
                  'Compare 10 vendors against 6 fixed criteria',
                  'Decide our 2027 pricing strategy',
                  'Clear my inbox by replying for me',
                  'Monitor the market indefinitely',
                ],
                correct: 0,
                explain: 'Finish line, checkable output, no external actions. The others are unbounded, high-stakes, or both.',
              },
              {
                prompt: 'Which brief line most reduces made-up content?',
                options: [
                  '"Be accurate and thorough"',
                  '"If it cannot be verified, write not found. Do not infer."',
                  '"You are a world-class analyst"',
                  '"Take as long as you need"',
                ],
                correct: 1,
                explain: 'It gives the agent a legal move when it does not know. Without one, the polite option is to fabricate.',
              },
            ],
          },
          {
            id: 'agent-guardrails',
            title: 'Guardrails and checkpoints',
            minutes: 10,
            summary: 'Autonomy is a dial, not a switch. Set it by the cost of a wrong step.',
            steps: [
              {
                heading: 'Ask the blast radius question',
                body: 'Before delegating, ask: what is the worst single step this agent could take? Reading, summarising, drafting: a wasted hour. Sending, posting, purchasing, deleting: real-world damage.\n\nKeep every outward-facing action behind your explicit approval. Agents draft the email; you send it.',
              },
              {
                heading: 'Plan first, then checkpoints',
                body: 'For anything beyond 30 minutes of agent work, require the plan before execution: "Show me your step plan and wait for my go."\n\nThen check in at the first deliverable. A direction error caught at minute 10 costs 10 minutes. The same error at hour 3 costs the afternoon and your trust.',
              },
              {
                heading: 'End with the uncertainty report',
                body: 'Close every brief with: "List what you were unsure about and what you would verify first."\n\nAn agent that reports doubt is safer than one that sounds finished. Over time, its uncertainty list also teaches you where your briefs are thin.',
              },
            ],
            exercise: {
              instruction: 'Take your agent brief from the last lesson. Add a blast-radius limit, a plan-first line, and the uncertainty report.',
              placeholder: 'Before executing, show me…',
            },
            quiz: [
              {
                prompt: 'Which action stays behind human approval?',
                options: ['Reading the vendor sites', 'Drafting the comparison table', 'Sending the recommendation to the vendor', 'Listing sources used'],
                correct: 2,
                explain: 'Outward-facing actions are the blast radius. Everything before send is reversible.',
              },
              {
                prompt: 'Why demand the plan before execution?',
                options: ['It makes the agent faster', 'Direction errors get caught while they are still cheap', 'Most tools require it', 'Plans are more accurate than results'],
                correct: 1,
                explain: 'The plan is a 2-minute read that can save a 3-hour wrong turn. Cheap insurance.',
              },
            ],
          },
        ],
      },
      {
        id: 'multi-step-automation',
        title: 'Multi-step automation',
        summary: 'Chain single wins into pipelines, and design for the day a step fails.',
        lessons: [
          {
            id: 'chain-the-steps',
            title: 'Chain the steps',
            minutes: 12,
            summary: 'A pipeline is prompts in a row with fixed handoffs. Build backwards from the deliverable.',
            steps: [
              {
                heading: 'Map backwards from the deliverable',
                body: 'Take a recurring deliverable and walk it backwards. Client review deck: draft commentary, which needs extracted numbers and quotes, which need the transcript and the export.\n\nEach arrow is a handoff. Write the chain as steps: capture, extract, draft, review, send. Most office pipelines are 3 to 5 steps, and you already run them by hand.',
              },
              {
                heading: 'Fix the handoff formats hard',
                body: 'Each step\'s output is the next step\'s input, so loose formats compound: a wobbly step 1 makes step 3 hallucinate structure.\n\nSpecify handoffs like contracts: exact column names, fixed headings, "one row per action". Boring formats make reliable pipelines.',
                example: {
                  label: 'A two-step chain',
                  content: 'Step 1 (extract): From this transcript, output only a table: metric | value | change vs last month | client quote. No prose.\n\nStep 2 (draft): Using exactly this table: [PASTE STEP 1 OUTPUT], write the commentary section in our template. Do not add numbers that are not in the table.',
                },
              },
              {
                heading: 'Place the human gate where the risk is',
                body: 'One review gate, minimum, before anything leaves the building. Internal steps can run without you.\n\nThe gate is a diff review, not a rewrite: check flags, spot-check numbers, read the story once. If the gate takes longer than doing the step manually, tighten the upstream formats.',
              },
            ],
            exercise: {
              instruction: 'Map one 3-step pipeline from your role: each step\'s input, output format, and check.',
              placeholder: 'Step 1: in… out… check…',
            },
            quiz: [
              {
                prompt: 'Why fix handoff formats so strictly?',
                options: ['It looks professional', 'Downstream steps compound any drift from upstream', 'Models prefer tables', 'It shortens the prompts'],
                correct: 1,
                explain: 'Pipelines multiply small errors. A fixed contract at each handoff is what keeps step 4 sane.',
              },
              {
                prompt: 'Where does the mandatory human gate go?',
                options: ['After every single step', 'Before anything is sent outside', 'Only at the start', 'Nowhere, gates defeat the point'],
                correct: 1,
                explain: 'Internal drafts are reversible; sent things are not. Put your judgment at the last reversible moment.',
              },
            ],
          },
          {
            id: 'design-for-failure',
            title: 'Design for the bad day',
            minutes: 10,
            summary: 'Every automation fails eventually. Cheap detection beats perfect prevention.',
            steps: [
              {
                heading: 'Know the four failure modes',
                body: 'Inputs changed shape: the export gained a column. Drift: outputs slowly got wordier or looser. Fabrication: one value got invented under pressure. Source moved: the page or file the workflow relied on is gone.\n\nEvery pipeline has all four waiting. The question is whether you find out from a tripwire or from your boss.',
              },
              {
                heading: 'Install tripwires',
                body: 'Tripwires are cheap checks between steps: row counts match the export, totals foot, every template section present, zero unresolved "CHECK:" flags.\n\nAdd one instruction to every step: "If any rule cannot be satisfied, stop and say why instead of producing output." A pipeline that stops loudly is trustworthy. One that ships garbage confidently is a liability.',
              },
              {
                heading: 'Keep the manual fallback warm',
                body: 'Keep the old manual runbook one click away, and rehearse it once a quarter.\n\nAn automation you can bypass in 5 minutes is one you can trust under deadline. One you cannot bypass owns you, and it will pick results night to prove it.',
              },
            ],
            exercise: {
              instruction: 'Write 3 tripwires for the pipeline you mapped in the last lesson.',
              placeholder: 'Tripwire 1: row count equals…',
            },
            quiz: [
              {
                prompt: 'The export format changed silently. Best defence?',
                options: ['A structure tripwire that halts the pipeline', 'A politely worded prompt', 'Rerunning until it looks right', 'Checking everything manually every time'],
                correct: 0,
                explain: 'You want the failure to announce itself. Manual checking every run means you never really automated.',
              },
              {
                prompt: 'Why keep the manual fallback?',
                options: ['Nostalgia', 'So you can bypass the automation in minutes under deadline', 'Auditors demand it', 'The manual way is more accurate'],
                correct: 1,
                explain: 'Trust in automation comes from being able to live without it for a day.',
              },
            ],
          },
        ],
      },
      {
        id: 'leading-adoption',
        title: 'Leading adoption',
        summary: 'Your wins count double when someone else runs them.',
        lessons: [
          {
            id: 'coach-a-teammate',
            title: 'Coach one teammate',
            minutes: 9,
            summary: 'Adoption spreads through working sessions, not memos.',
            steps: [
              {
                heading: 'Pick the right first person',
                body: 'Willing, owns a visibly painful weekly task, and talks to people. That third trait is the multiplier.\n\nSkip the loudest sceptic for now. Sceptics convert when the third colleague mentions their Friday got shorter, not when you present slides.',
              },
              {
                heading: 'Run the 30-minute session',
                body: 'Their task, their screen, your patterns. Split: 5 minutes picking the task with the three filters, 15 building and running the prompt on real work, 5 saving the runbook, 5 booking the follow-up.\n\nThey must leave with a working use case they ran themselves. Advice evaporates; a saved prompt that worked once gets used twice.',
              },
              {
                heading: 'Follow up in one week',
                body: 'Adoption dies quietly, so ask loudly: "Still running? What broke?" Fix the break on the spot; it is usually a formatting drift or a missing check line.\n\nThen ask them to share it in the Studio under their name. Credit is fuel. Your name is on enough already.',
              },
            ],
            exercise: {
              instruction: 'Name your first teammate, the task you will pair on, and book the 30 minutes.',
              placeholder: 'Teammate: …\nTask: …\nSession booked: …',
            },
            quiz: [
              {
                prompt: 'Who do you coach first?',
                options: [
                  'The loudest sceptic, to prove the point',
                  'A willing colleague with a painful weekly task who talks to people',
                  'Your manager',
                  'Everyone at once, in a lunch talk',
                ],
                correct: 1,
                explain: 'Early adopters generate the stories that convert sceptics. Broadcasts generate nods and nothing else.',
              },
              {
                prompt: 'What must the session end with?',
                options: ['A slide deck of tips', 'A saved, working use case they ran on their own task', 'A licence request', 'A follow-up meeting only'],
                correct: 1,
                explain: 'One real win they own beats an hour of theory. The saved prompt is the habit seed.',
              },
            ],
          },
          {
            id: 'measure-and-report',
            title: 'Measure wins, tell finance',
            minutes: 8,
            summary: 'Minutes saved times adopters times weeks. That is the number leadership funds.',
            steps: [
              {
                heading: 'Count like a CFO',
                body: 'Per use case: minutes saved per week, times adopters, times 48 working weeks, minus review time. The weekly ops report here saves 75 minutes for 9 people: call it 540 hours a year from one use case.\n\nHonest counting only. Inflated numbers get audited once, and your programme loses its budget and its credibility together.',
              },
              {
                heading: 'Track adoption, not attendance',
                body: '"60 people trained" is an attendance figure, and everyone in the room knows it. Report instead: weekly active users, use cases run per week, and level distribution movement in Boost HQ.\n\n"38 of 60 use it weekly, average score up 9 points since June" is a sentence a CFO can fund.',
              },
              {
                heading: 'Ship the one-pager monthly',
                body: 'Same format every month: 3 use cases with their numbers, one quote from a user, one chart, one ask (time, licences, or a policy fix).\n\nConsistency does the persuading. By month three, leadership reads it in 2 minutes and approves in 5.',
              },
            ],
            exercise: {
              instruction: 'Compute annual hours saved for one live team use case, honestly, minus review time.',
              placeholder: '… min/week x … adopters x 48 weeks = … hours',
            },
            quiz: [
              {
                prompt: 'Which metric persuades leadership?',
                options: ['Training attendance', 'Weekly active use and hours saved', 'Number of prompts written', 'Enthusiasm in surveys'],
                correct: 1,
                explain: 'Attendance measures the calendar. Active use measures behaviour, and behaviour is where the money is.',
              },
              {
                prompt: 'Honest savings equals:',
                options: [
                  'Time saved, full stop',
                  'Time saved minus the time spent reviewing and fixing output',
                  'Vendor benchmark numbers',
                  'Whatever gets the budget approved',
                ],
                correct: 1,
                explain: 'Review time is real cost. Netting it out keeps your numbers audit-proof, and audit-proof numbers keep programmes alive.',
              },
            ],
          },
        ],
      },
    ],
  },
]

export function findLesson(lessonId: string): { program: Program; moduleId: string; lesson: Program['modules'][0]['lessons'][0] } | undefined {
  for (const program of PROGRAMS) {
    for (const mod of program.modules) {
      const lesson = mod.lessons.find((l) => l.id === lessonId)
      if (lesson) return { program, moduleId: mod.id, lesson }
    }
  }
  return undefined
}

export function allLessonIds(): string[] {
  return PROGRAMS.flatMap((p) => p.modules.flatMap((m) => m.lessons.map((l) => l.id)))
}
