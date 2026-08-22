import { Fragment, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronDown,
  Copy,
  FileCheck,
  MessagesSquare,
  PenLine,
  Share2,
  Target,
  Timer,
  TrendingUp,
  Users,
} from "lucide-react"
import { Badge, Button, Card, Chip, Logo, SectionHeading, TestingPill } from "@/components/ui"
import { DistBar, SEQ } from "@/components/charts"
import { BENCHMARK_DIST, LEVELS } from "@/data/levels"
import { FAQS, TIERS } from "@/data/pricing"
import { BRAND, NAV_MARKETING, TESTING_NOTICE } from "@/data/site"
import { cn } from "@/lib/util"
import { CoachMock, HeroMock, HqMock, StudioMock } from "./mocks"

/* ————— Marketing landing page ————— */

/* HashRouter owns location.hash, so in-page anchors scroll manually instead
   of writing "#section" into the URL (which the router would read as a route). */
function AnchorLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" })
      }}
    >
      {children}
    </a>
  )
}

const SECTION_PAD = "py-16 lg:py-24"
const CONTAINER = "mx-auto w-full max-w-6xl px-5 lg:px-8"

/* — 1. Sticky nav — */
function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className={cn(CONTAINER, "relative flex h-16 items-center justify-between gap-3")}>
        <Link to="/" className="shrink-0" aria-label="Boost Coach home">
          <Logo className="hidden sm:inline-flex" />
          <Logo compact className="sm:hidden" />
        </Link>
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 lg:flex">
          {NAV_MARKETING.map((item) => (
            <AnchorLink
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-ink2 transition-colors hover:text-ink"
            >
              {item.label}
            </AnchorLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/app" tabIndex={-1}>
            <Button variant="ghost" size="sm">
              Log in
            </Button>
          </Link>
          <Link to="/start" tabIndex={-1}>
            <Button variant="accent" size="sm">
              Take the Fitness Check
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

/* — 2. Hero — */
function Hero() {
  return (
    <section className="bg-dark text-paperdark">
      <div className={cn(CONTAINER, "grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-10 lg:py-28")}>
        <div>
          <div className="eyebrow text-accent animate-fadeup">AI Boost Center</div>
          <h1
            className="display mt-4 text-[40px] leading-[1.02] sm:text-[56px] lg:text-[68px] animate-fadeup"
            style={{ animationDelay: "60ms" }}
          >
            Your team has AI. Boost Coach makes it stick.
          </h1>
          <p
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-muteddark animate-fadeup"
            style={{ animationDelay: "130ms" }}
          >
            You bought the seats. Adoption never comes in the box. Boost Coach gives every employee a personal coach on
            their real work, and gives you the one score that proves the licenses pay.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 animate-fadeup" style={{ animationDelay: "200ms" }}>
            <Link to="/start" tabIndex={-1}>
              <Button variant="accent" size="lg">
                Take the free Fitness Check
              </Button>
            </Link>
            <Link to="/app" tabIndex={-1}>
              <Button variant="dark" size="lg">
                See a sample dashboard
              </Button>
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 animate-fadeup" style={{ animationDelay: "260ms" }}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-darkcard px-3 py-1 text-[11.5px] font-semibold leading-5 text-paperdark hairline-dark">
              <FileCheck className="h-3.5 w-3.5 text-accent" aria-hidden />
              HRD Corp claimable · we file the paperwork
            </span>
            <span className="text-[12.5px] text-muteddark">3 minutes. No signup in this demo.</span>
          </div>
        </div>
        <HeroMock />
      </div>
    </section>
  )
}

/* — 3. Trust strip — */
function TrustStrip() {
  return (
    <section className="border-b border-line bg-card">
      <div className={cn(CONTAINER, "py-7")}>
        <p className="text-center text-[12.5px] font-medium text-ink3">Built by Malaysia's AI adoption partner.</p>
      </div>
    </section>
  )
}

/* — 4. Problem — */
const PROBLEM_STATS = [
  {
    value: "74%",
    title: "Experimenting, no habits",
    body: "of the workforce has tried AI at work but has nothing repeatable to show for it.",
  },
  {
    value: "5.5%",
    title: "Actually proficient",
    body: "test at practitioner level or above when skills are measured instead of surveyed.",
  },
  {
    value: "80%",
    title: "The daily-use bar",
    body: "of your people using AI every working day. That is when ROI starts to show.",
  },
]

function Problem() {
  return (
    <section className={cn("bg-paper", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="The adoption gap"
          title="Buying AI was the easy part"
          sub="The licenses are live and the launch email went out. Then usage settles onto the same five people, and the return never shows. The gap is habits, not tools."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PROBLEM_STATS.map((s) => (
            <Card key={s.value} className="p-6">
              <div className="display text-[46px] leading-none tnum">{s.value}</div>
              <div className="mt-4 text-[14.5px] font-semibold">{s.title}</div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink2">{s.body}</p>
            </Card>
          ))}
        </div>
        <p className="mt-5 text-center text-[12.5px] text-ink3">
          Benchmarks modeled on published workforce AI-proficiency research.
        </p>
      </div>
    </section>
  )
}

/* — 4b. The maths a CFO does — */
const ROI_STEPS: { n: string; kicker: string; prefix?: string; figure: string; suffix?: string; body: string }[] = [
  {
    n: "01",
    kicker: "100 Copilot seats",
    prefix: "≈ ",
    figure: "RM160k",
    suffix: "/yr",
    body: "What the licenses cost at list, used or not.",
  },
  {
    n: "02",
    kicker: "At 5% proficiency",
    figure: "RM110k+",
    body: "sits idle. That is the adoption gap, priced.",
  },
  {
    n: "03",
    kicker: "Your HRD levy",
    prefix: "≈ ",
    figure: "RM60k",
    suffix: "/yr",
    body: "at 100 staff. It funds a 20-champion pilot at roughly net zero cash.",
  },
]

function CfoMaths() {
  return (
    <section id="roi" className="scroll-mt-24 bg-dark text-paperdark">
      <div className={cn(CONTAINER, SECTION_PAD)}>
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow text-accent">Run the numbers</div>
          <h2 className="display mt-3 text-[clamp(26px,3.4vw,40px)] leading-[1.08]">The maths a CFO does</h2>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-muteddark">
            Three numbers your finance director can check. No slogans.
          </p>
        </div>
        <div className="mt-12 grid items-stretch gap-9 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-6">
          {ROI_STEPS.map((s, i) => (
            <Fragment key={s.n}>
              {i > 0 && <ArrowRight className="hidden h-5 w-5 shrink-0 self-center text-muteddark lg:block" aria-hidden />}
              <div className="border-t border-darkline pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="eyebrow text-muteddark">{s.kicker}</span>
                  <span className="text-[12px] font-semibold text-darkline tnum" aria-hidden>
                    {s.n}
                  </span>
                </div>
                <div className="display mt-4 text-[clamp(36px,4vw,46px)] leading-none tnum">
                  {s.prefix}
                  {s.figure}
                  {s.suffix && <span className="ml-1 align-baseline text-[17px] text-muteddark">{s.suffix}</span>}
                </div>
                <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-muteddark">{s.body}</p>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="mt-12 border-t border-darkline pt-9 text-center">
          <p className="display mx-auto max-w-2xl text-[clamp(19px,2.4vw,24px)] leading-snug">
            Pilot on the levy. Scale on the evidence in Boost HQ.
          </p>
          <p className="mt-3 text-[12px] text-muteddark">Illustrative at list prices and RM5,000 average salary.</p>
        </div>
      </div>
    </section>
  )
}

/* — 5. Product tabs — */
type TabId = "coach" | "studio" | "hq"

interface Feature {
  icon: ReactNode
  title: string
  body: string
}

const TABS: { id: TabId; label: string; features: Feature[]; mock: ReactNode }[] = [
  {
    id: "coach",
    label: "Coach",
    mock: <CoachMock />,
    features: [
      {
        icon: <MessagesSquare className="h-[18px] w-[18px]" />,
        title: "Three modes, one chat",
        body: "Coach for guidance, Practice for prompt drills, Discover for what to hand to AI next.",
      },
      {
        icon: <Target className="h-[18px] w-[18px]" />,
        title: "Knows your role and score",
        body: "Aida plans around your Fitness Score and your actual job, not a generic syllabus.",
      },
      {
        icon: <PenLine className="h-[18px] w-[18px]" />,
        title: "Prompt scoring on real work",
        body: "Paste a prompt, get a 0 to 100 score with notes and the rewrite that earns more.",
      },
      {
        icon: <CalendarCheck className="h-[18px] w-[18px]" />,
        title: "A plan that fits the week",
        body: "About ten minutes a day: one lesson, one drill, one use case at a time.",
      },
    ],
  },
  {
    id: "studio",
    label: "Use Case Studio",
    mock: <StudioMock />,
    features: [
      {
        icon: <BookOpen className="h-[18px] w-[18px]" />,
        title: "Proven plays by department",
        body: "A library of use cases filtered by department, each with steps and a prompt template.",
      },
      {
        icon: <Timer className="h-[18px] w-[18px]" />,
        title: "Minutes saved, counted",
        body: "Every play shows the weekly time it returns, so people pick by payoff.",
      },
      {
        icon: <Copy className="h-[18px] w-[18px]" />,
        title: "Templates you paste and run",
        body: "Prompt templates ship with placeholders. Copy, fill in your work, run.",
      },
      {
        icon: <Share2 className="h-[18px] w-[18px]" />,
        title: "Team sharing built in",
        body: "When a play works, the whole team gets it. Adopter counts show what spreads.",
      },
    ],
  },
  {
    id: "hq",
    label: "Boost HQ",
    mock: <HqMock />,
    features: [
      {
        icon: <BarChart3 className="h-[18px] w-[18px]" />,
        title: "One view of the whole org",
        body: "The AI fitness distribution for every team. Measured skills, not self-reported surveys.",
      },
      {
        icon: <Users className="h-[18px] w-[18px]" />,
        title: "Department benchmarks",
        body: "See which teams operate and which observe, then aim training where it moves the number.",
      },
      {
        icon: <TrendingUp className="h-[18px] w-[18px]" />,
        title: "Movement, not attendance",
        body: "L&D reports score change quarter over quarter instead of course completions.",
      },
      {
        icon: <FileCheck className="h-[18px] w-[18px]" />,
        title: "Exec-ready numbers",
        body: "Adoption, streaks, and shared plays: the figures a board actually asks about.",
      },
    ],
  },
]

function Product() {
  const [tab, setTab] = useState<TabId>("coach")
  const active = TABS.find((t) => t.id === tab) ?? TABS[0]

  return (
    <section id="product" className={cn("scroll-mt-24 bg-paper", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="The product"
          title="One coach, three surfaces"
          sub="Boost Coach is the adoption layer for the AI seats you already bought. Aida coaches each person, the studio turns wins into shared plays, and Boost HQ shows leadership the whole board."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <Chip key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </Chip>
          ))}
        </div>
        <div key={active.id} className="mt-12 grid items-center gap-10 animate-fadein lg:grid-cols-2 lg:gap-16">
          <div className="space-y-7">
            {active.features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accentsoft text-accentink">
                  {f.icon}
                </div>
                <div>
                  <div className="text-[14.5px] font-semibold">{f.title}</div>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink2">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto w-full max-w-[440px]">{active.mock}</div>
        </div>
      </div>
    </section>
  )
}

/* — 6. How it works — */
const STEPS = [
  {
    n: "01",
    title: "Fitness Check",
    body: "Everyone takes a 3 minute check across five skills and gets a score from 0 to 100.",
  },
  {
    n: "02",
    title: "Personal plan",
    body: "Aida turns the score, role, and goals into a plan. About ten minutes a day.",
  },
  {
    n: "03",
    title: "Daily coaching",
    body: "Lessons, prompt drills, and use cases in one chat. The score moves as habits form.",
  },
  {
    n: "04",
    title: "Team adoption",
    body: "Working plays spread through the shared library. Boost HQ shows the whole org climb.",
  },
]

function HowItWorks() {
  return (
    <section id="how" className={cn("scroll-mt-24 border-y border-line bg-card", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="From first check to daily habit"
          sub="One quarter is enough to see the distribution move."
        />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="border-t border-line pt-5">
              <div className="display text-[30px] leading-none text-accentink tnum">{s.n}</div>
              <div className="mt-3.5 text-[15px] font-semibold">{s.title}</div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink2">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* — 7. Levels ladder + benchmark distribution — */
const LEVEL_COLORS = [SEQ[1], SEQ[2], SEQ[3], SEQ[4], SEQ[5]]

function Levels() {
  return (
    <section id="levels" className={cn("scroll-mt-24 bg-paper", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="AI fitness levels"
          title="Know exactly where everyone stands"
          sub="One score from 0 to 100, five levels everyone understands. Re-checked as people train, so progress is visible, not assumed."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {LEVELS.map((l, i) => (
            <Card key={l.id} className={cn("p-5", i === LEVELS.length - 1 && "col-span-2 lg:col-span-1")}>
              <div className="h-1 w-8 rounded-full" style={{ background: LEVEL_COLORS[i] ?? SEQ[5] }} />
              <div className="display mt-3.5 text-[19px]">{l.name}</div>
              <div className="mt-0.5 text-[12px] font-semibold text-ink3 tnum">
                {l.band[0]}-{l.band[1]}
              </div>
              <div className="mt-2.5 text-[13px] font-semibold">{l.tagline}</div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink2">{l.description}</p>
            </Card>
          ))}
        </div>
        <Card className="mx-auto mt-8 max-w-3xl p-6">
          <div className="text-[14.5px] font-semibold">Where the workforce sits today</div>
          <p className="mt-0.5 text-[12.5px] text-ink3">Share of the workforce per level, modeled benchmarks.</p>
          <DistBar
            className="mt-4"
            segments={LEVELS.map((l, i) => ({
              label: l.name,
              value: BENCHMARK_DIST[l.id],
              color: LEVEL_COLORS[i] ?? SEQ[5],
            }))}
            formatValue={(v) => `${(v * 100).toFixed(1).replace(/\.0$/, "")}%`}
          />
        </Card>
      </div>
    </section>
  )
}

/* — 8. The 90-day pilot — */
const PILOT_STEPS = [
  {
    n: "01",
    title: "Baseline",
    body: "Everyone takes the Fitness Check. You see the real distribution, not the survey answers.",
  },
  {
    n: "02",
    title: "Coached",
    body: "Champions train 10 minutes a day on their own work. Managers confirm the wins.",
  },
  {
    n: "03",
    title: "Re-test",
    body: "Quarterly re-benchmark. Hours returned, in RM, next to what you paid. Scale or stop.",
  },
]

function Pilot() {
  return (
    <section className={cn("bg-paper", SECTION_PAD, "pt-0 lg:pt-0")}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="The 90-day pilot"
          title="We don't ask for faith. We ask for 90 days."
          sub="Baseline, coach, re-test. Every claim on this page gets measured on your own team."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PILOT_STEPS.map((s) => (
            <Card key={s.n} className="p-6">
              <div className="display text-[30px] leading-none text-accentink tnum">{s.n}</div>
              <div className="mt-4 text-[14.5px] font-semibold">{s.title}</div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink2">{s.body}</p>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-xl flex-col items-center gap-4 border-t border-line pt-9 text-center">
          <Link to="/start" tabIndex={-1}>
            <Button variant="accent" size="lg">
              Run a 90-day pilot
            </Button>
          </Link>
          <p className="text-[13px] text-ink3">
            Backed by AI Boost Center, the team already training Malaysian workforces on AI.
          </p>
        </div>
      </div>
    </section>
  )
}

/* — 9. Pricing — */
function tierLink(id: string): { to?: string; href?: string } {
  if (id === "starter") return { to: "/start" }
  return { href: `mailto:${BRAND.email}` }
}

function Pricing() {
  return (
    <section id="pricing" className={cn("scroll-mt-24 border-y border-line bg-card", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="Pricing"
          title="Pricing that scales from one seat to the whole company"
          sub="Benchmark everyone. Coach the champions. Sized so the levy carries the pilot."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((t) => {
            const link = tierLink(t.id)
            const cta = (
              <Button variant={t.highlight ? "accent" : "outline"} className="w-full">
                {t.cta}
              </Button>
            )
            return (
              <Card key={t.id} className={cn("relative flex flex-col p-6", t.highlight && "ring-2 ring-accent")}>
                {t.highlight && (
                  <Badge tone="accent" className="absolute -top-3 left-1/2 -translate-x-1/2 shadow-card">
                    Most popular
                  </Badge>
                )}
                <div className="text-[14.5px] font-semibold">{t.name}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="display text-[34px] leading-none tnum">{t.price}</span>
                  {t.per && <span className="text-[13px] text-ink3">{t.per}</span>}
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink2">{t.blurb}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[13px] leading-snug text-ink2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-good" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  {link.to ? (
                    <Link to={link.to} tabIndex={-1} className="block">
                      {cta}
                    </Link>
                  ) : (
                    <a href={link.href} tabIndex={-1} className="block">
                      {cta}
                    </a>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
        <p className="mt-8 text-center text-[13.5px] text-ink2">
          Champion seats are HRD Corp claimable. We file the paperwork with you.
        </p>
      </div>
    </section>
  )
}

/* — 10. FAQ — */
function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className={cn("scroll-mt-24 bg-paper", SECTION_PAD)}>
      <div className={CONTAINER}>
        <SectionHeading align="center" eyebrow="FAQ" title="Common questions" />
        <div className="mx-auto mt-10 max-w-3xl border-t border-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accentink"
                >
                  <span className="text-[15px] font-semibold">{f.q}</span>
                  <ChevronDown
                    className={cn("h-4 w-4 shrink-0 text-ink3 transition-transform duration-200", isOpen && "rotate-180")}
                  />
                </button>
                {isOpen && (
                  <p className="max-w-2xl pb-5 text-[14.5px] leading-relaxed text-ink2 animate-fadein">{f.a}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* — 11. Final CTA — */
function FinalCta() {
  return (
    <section className="bg-dark text-paperdark">
      <div className={cn(CONTAINER, "py-20 text-center lg:py-28")}>
        <div className="eyebrow text-accent">The 80% rule</div>
        <h2 className="display mx-auto mt-4 max-w-3xl text-[clamp(30px,4.5vw,52px)] leading-[1.06]">
          Real ROI starts at 80% daily use. Let's get your team there.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-muteddark">
          Start with the free Fitness Check. Three minutes, five skills, one honest score.
        </p>
        <div className="mt-8">
          <Link to="/start" tabIndex={-1}>
            <Button variant="accent" size="lg">
              Take the free Fitness Check
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* — 12. Footer — */
function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className={cn(CONTAINER, "py-12")}>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-ink2">
              {BRAND.tagline}. Built in {BRAND.country} by {BRAND.company}.
            </p>
            <p className="mt-2 text-[13px] text-ink3">
              <a href={`mailto:${BRAND.email}`} className="hover:text-ink">
                {BRAND.email}
              </a>{" "}
              · {BRAND.site}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-2 text-[13px]">
            <div className="space-y-2">
              {NAV_MARKETING.map((item) => (
                <AnchorLink key={item.href} href={item.href} className="block text-ink2 hover:text-ink">
                  {item.label}
                </AnchorLink>
              ))}
            </div>
            <div className="space-y-2">
              <Link to="/start" className="block text-ink2 hover:text-ink">
                Fitness Check
              </Link>
              <Link to="/app" className="block text-ink2 hover:text-ink">
                Log in
              </Link>
              <Link to="/app/hq" className="block text-ink2 hover:text-ink">
                Boost HQ
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <TestingPill />
            <span className="text-[12px] text-ink3">{TESTING_NOTICE}</span>
          </div>
          <div className="text-[12px] text-ink3">© 2026 {BRAND.company}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-paper font-ui text-ink">
      <TopNav />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <CfoMaths />
        <Product />
        <HowItWorks />
        <Levels />
        <Pilot />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
