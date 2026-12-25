import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import { WaitlistForm } from "@/components/WaitlistForm";
import { MovementVisualizer } from "@/components/MovementVisualizer";
import { SoftwareApplicationJsonLd, FAQJsonLd } from "@/components/StructuredData";
import { PhoneTabs } from "@/components/home/PhoneTabs";
import { ExerciseVideoButton } from "@/components/home/ExerciseVideoButton";
import { PhaseStrip } from "@/components/home/PhaseStrip";

export const metadata: Metadata = {
  title: {
    absolute: "RESILIENTO — AI Coach & Hybrid Training Engine for Triathlon, Running & HYROX",
  },
  description:
    "Your AI coach plans your season around your races, helps adjust busy weeks, analyzes every workout across synced telemetry charts, and guides strength and mobility.",
  openGraph: {
    title: "RESILIENTO — AI Coach & Hybrid Training Engine",
    description:
      "AI coaching, season planning, synced workout analytics, and guided mobility & strength for triathlon, running, and HYROX.",
    url: "./",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RESILIENTO — AI Coach & Hybrid Training Engine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RESILIENTO — AI Coach & Hybrid Training Engine",
    description:
      "Plan your season, adjust busy weeks with your AI coach, and analyze every workout for triathlon, running, and HYROX.",
    images: ["/og-image.jpg"],
  },
};

const HERO_PHONES = [
  {
    src: "/screenshots/app/today.png",
    alt: "Resiliento Today dashboard showing daily run and strength sessions",
    tiltClass: "lg:-rotate-3 lg:translate-y-6",
  },
  {
    src: "/screenshots/app/ride-analytics.png",
    alt: "Resiliento workout analytics with synchronized power, heart rate, core temp, and cadence",
    tiltClass: "lg:z-20 lg:-translate-y-2",
  },
  {
    src: "/screenshots/app/mobility-guided.png",
    alt: "Resiliento guided mobility warm-up player with exercise video and timer",
    tiltClass: "lg:rotate-3 lg:translate-y-6",
  },
];

const COACH_SCREENS = [
  {
    label: "Today",
    src: "/screenshots/app/today.png",
    alt: "Resiliento Today screen with daily run and strength plan and Coach button",
  },
  {
    label: "Run details",
    src: "/screenshots/app/run-details.png",
    alt: "Structured Tempo Intervals run session with planned effort bars and pacing",
  },
  {
    label: "Ask Coach",
    src: "/screenshots/app/ask-coach.png",
    alt: "Adjust This Week with Coach prompt screen before previewing schedule changes",
  },
];

const COACH_SCENARIOS = [
  {
    num: "01",
    title: "Adjust a busy week",
    desc: "Tell your coach when meetings, travel, or fatigue cut your time short—then review the proposed session swaps before applying them.",
  },
  {
    num: "02",
    title: "Review a completed workout",
    desc: "Break down how a run or ride played out against the planned effort, interval targets, and pacing structure.",
  },
  {
    num: "03",
    title: "Plan around your races",
    desc: "Anchor your calendar to A and B races and see how volume, taper, and post-race recovery fit across the season.",
  },
];

const ANALYTICS_SCREENS = [
  {
    label: "Ride",
    src: "/screenshots/app/ride-analytics.png",
    alt: "Synchronized cycling charts for power, heart rate, core temperature, and cadence",
  },
  {
    label: "Run",
    src: "/screenshots/app/run-analytics.png",
    alt: "Synchronized running charts for pace, heart rate, core temperature, and cadence",
  },
  {
    label: "Zones & laps",
    src: "/screenshots/app/zones-laps.png",
    alt: "Plan vs actual zone distribution, lap bars, and per-kilometer split breakdown",
  },
];

const ANALYTICS_SIGNALS = [
  { label: "Power / Pace", dotClass: "bg-brand" },
  { label: "Heart rate", dotClass: "bg-rose-400" },
  { label: "Core temp", dotClass: "bg-amber-400" },
  { label: "Cadence", dotClass: "bg-sky-400" },
];

const STUDIO_SCREENS = [
  {
    label: "Mobility",
    src: "/screenshots/app/mobility-guided.png",
    alt: "Pre-Run Dynamic Primer guided mobility player with Hip Flexor Lunge with Reach",
  },
  {
    label: "Strength",
    src: "/screenshots/app/strength-guided.png",
    alt: "Guided Full-Body Circuit strength player with Tall-Kneeling Pallof Press and set tracking",
  },
  {
    label: "Mobility test",
    src: "/screenshots/app/mobility-test.png",
    alt: "Overhead Squat mobility assessment scoring range, comfort, and asymmetry",
  },
];

const ENGINE_PILLARS = [
  {
    num: "01.",
    title: "Dynamic Compression",
    desc: "When your schedule shrinks from a long block to a short window, sessions compress around the primary physiological target instead of losing the main stimulus.",
  },
  {
    num: "02.",
    title: "Biomechanical Buffering",
    desc: "Strength and mobility sit inside the same weekly load budget as swim, bike, and run—so lower-body lifting and key speed sessions stay properly spaced.",
  },
  {
    num: "03.",
    title: "Autoregulation",
    desc: "Your readiness check-ins, completed workouts, and schedule feedback inform how upcoming days are shaped before fatigue stacks up.",
  },
];

const SPORTS = [
  {
    href: "/triathlon",
    title: "Triathlon",
    desc: "Swim, bike, run, and structural strength coordinated around your A and B races with AI coach adjustments when weeks get tight.",
  },
  {
    href: "/hyrox",
    title: "HYROX",
    desc: "Compromise running, erg conditioning, and sled-ready strength planned in one calendar and guided session by session.",
  },
  {
    href: "/running",
    title: "Hybrid Running",
    desc: "Run fast and lift heavy without collision—your AI coach helps separate key track work from heavy lower-body strength.",
  },
];

const landingFaqs = [
  {
    question: "What does the Resiliento AI coach actually do?",
    answer:
      "The AI coach works directly inside your training calendar. When your schedule changes, you feel fatigued, or you want to move a session, you describe what changed in plain language and review the proposed schedule adjustments before applying them to your week.",
  },
  {
    question: "How does season planning handle multiple races?",
    answer:
      "You set a primary A-race alongside B-race checkpoints on your annual timeline. Resiliento lays out weekly volume across swim, bike, run, and strength through base, build, peak, taper, race week, and post-race recovery.",
  },
  {
    question: "What can I inspect in workout analytics?",
    answer:
      "You can scrub through synchronized charts for power or pace, heart rate, core body temperature (with a compatible sensor), and cadence at the exact same timestamp, and compare planned time-in-zone against your actual laps and splits.",
  },
  {
    question: "Are strength and mobility guided inside the app?",
    answer:
      "Yes. Movement Studio provides guided warm-up, mobility, and strength sessions straight from your daily plan—complete with exercise demonstration videos, built-in timers, side cues, set tracking, and periodic mobility assessments.",
  },
  {
    question: "Which sports and athletes is Resiliento built for?",
    answer:
      "Resiliento is built for triathlon, running, HYROX, and hybrid athletes who combine endurance training with strength and mobility in one coordinated plan.",
  },
  {
    question: "Is Resiliento available now?",
    answer:
      "The full training app is in closed testing, and spots are opened through the waitlist. Meanwhile, our free web tools—including the Hybrid Split Builder, Race Nutrition Calculator, HR Zones Calculator, and FIT Analyzer—are live with no signup required.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <SoftwareApplicationJsonLd specificDescription="AI coach and adaptive hybrid training engine for triathlon, running, and HYROX. Plan your season, adjust busy weeks, analyze workouts, and follow guided strength and mobility." />
      <FAQJsonLd faqs={landingFaqs} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-black pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
        {/* 4-sport backdrop with radial scrim toward #050B14 / black */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/media/brand/hero-4sport.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,11,20,0.45)_0%,rgba(5,11,20,0.84)_58%,#000000_92%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl animate-fade-in-up">
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 sm:w-16 bg-brand" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.28em] text-brand">
                AI coaching for triathlon, running &amp; HYROX
              </span>
            </div>

            <h1 className="mb-6 text-5xl sm:text-7xl lg:text-[6.75rem] font-bold uppercase leading-[0.9] tracking-tighter text-white">
              The Hybrid <br className="hidden sm:block" /> Training Engine<span className="text-brand">.</span>
            </h1>

            <p className="mb-4 max-w-3xl text-xl sm:text-3xl font-semibold tracking-tight leading-[1.3] text-white">
              Plan your season. Know what to do today.
            </p>
            <p className="mb-10 max-w-2xl text-base sm:text-lg font-light leading-[1.65] text-slate-300">
              Build your season around your races. Ask your AI coach to adjust a busy week, follow a guided warm-up and see how your workout matched the plan.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-6">
              <Link
                href="#waitlist"
                className="group relative inline-flex items-center justify-between border-2 border-brand bg-brand px-8 py-4 hover:bg-brand-hover transition-colors"
              >
                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-black">
                  Join the waitlist
                </span>
                <span className="ml-4 font-bold text-black transform group-hover:translate-x-1 transition-all">
                  →
                </span>
              </Link>

              <Link
                href="#coach"
                className="inline-flex items-center justify-center border border-white/20 bg-black/60 backdrop-blur-sm px-7 py-4 text-[12px] font-mono uppercase tracking-[0.18em] text-white hover:border-brand hover:text-brand transition-colors"
              >
                Explore the app →
              </Link>

              <Link
                href="/tools"
                className="text-center sm:text-left text-sm font-semibold text-brand underline underline-offset-8 hover:text-white transition-colors sm:ml-2"
              >
                Try the free training tools →
              </Link>
            </div>
          </div>

          {/* 3-phone showcase on desktop; single centered phone on mobile */}
          <div className="mt-14 lg:mt-20">
            <div className="flex justify-center lg:hidden">
              <div className="w-full max-w-[270px] rounded-[2.25rem] border border-white/15 bg-black/90 p-2 shadow-2xl shadow-brand/10">
                <Image
                  src="/screenshots/app/today.png"
                  alt="Resiliento Today dashboard showing daily run and strength sessions"
                  width={393}
                  height={852}
                  sizes="270px"
                  className="h-auto w-full rounded-[1.85rem]"
                />
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-3 gap-8 items-end max-w-5xl mx-auto">
              {HERO_PHONES.map((phone) => (
                <div
                  key={phone.src}
                  className={`mx-auto w-full max-w-[275px] rounded-[2.5rem] border border-white/15 bg-black/95 p-2 shadow-2xl shadow-brand/10 transition-transform duration-500 hover:-translate-y-2 ${phone.tiltClass}`}
                >
                  <Image
                    src={phone.src}
                    alt={phone.alt}
                    width={393}
                    height={852}
                    sizes="275px"
                    className="h-auto w-full rounded-[2rem]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Free Tools Quick Strip */}
      <section aria-label="Free tools available now" className="border-b border-border bg-[#040706] py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="shrink-0">
              <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-brand">
                Live now · No signup
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Free tools &amp; Garmin app
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 lg:max-w-4xl">
              <Link
                href="/tools/hyrox-pace-calculator"
                className="rounded-lg border border-white/10 bg-black/70 px-4 py-3 text-sm font-medium text-white hover:border-brand/60 hover:text-brand transition-colors flex items-center justify-between gap-2"
              >
                <span>HYROX Pace Calculator</span>
                <span className="text-brand text-xs">→</span>
              </Link>
              <Link
                href="/tools/fit-analyzer"
                className="rounded-lg border border-white/10 bg-black/70 px-4 py-3 text-sm font-medium text-white hover:border-brand/60 hover:text-brand transition-colors flex items-center justify-between gap-2"
              >
                <span>FIT &amp; Strava Card</span>
                <span className="text-brand text-xs">→</span>
              </Link>
              <Link
                href="/hyrox-tracker"
                className="rounded-lg border border-[#FFED00]/25 bg-black/70 px-4 py-3 text-sm font-medium text-[#FFED00] hover:border-[#FFED00]/60 transition-colors flex items-center justify-between gap-2"
              >
                <span>Garmin Watch App</span>
                <span className="text-xs">→</span>
              </Link>
              <Link
                href="/tools"
                className="rounded-lg border border-white/10 bg-black/70 px-4 py-3 text-sm font-medium text-slate-300 hover:border-brand/60 hover:text-brand transition-colors flex items-center justify-between gap-2"
              >
                <span>LTHR &amp; Fueling Tools</span>
                <span className="text-brand text-xs">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Your AI Coach */}
      <section id="coach" className="border-b border-border bg-black py-20 sm:py-28 lg:py-36 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8 animate-fade-in-up">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  AI Coach
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                Plans change.<br />So can your week<span className="text-brand">.</span>
              </h2>

              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-xl">
                You have 80 minutes of training on the calendar and only 45 minutes left today. Tell your coach what changed, then review the proposed schedule adjustments before applying them.
              </p>

              <blockquote className="border-l-2 border-brand bg-surface/80 p-6">
                <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
                  “I only have 45 minutes today. Can I keep the tempo intervals and move strength to tomorrow?”
                </p>
                <footer className="mt-3 text-[10px] font-mono uppercase tracking-[0.24em] text-brand">
                  Example request
                </footer>
              </blockquote>

              <div>
                <Link
                  href="/ai-training-coach"
                  className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-brand hover:text-white transition-colors"
                >
                  How the AI coach works →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhoneTabs
                items={COACH_SCREENS}
                caption="Switch between your daily plan, session detail, and coach request."
              />
            </div>
          </div>

          {/* Three real coach scenarios */}
          <div className="mt-20 grid md:grid-cols-3 border border-border bg-[#030303]">
            {COACH_SCENARIOS.map((scenario, idx) => (
              <div
                key={scenario.num}
                className={`p-8 sm:p-10 transition-colors hover:bg-surface ${
                  idx < COACH_SCENARIOS.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""
                }`}
              >
                <div className="mb-4 text-xs font-mono tracking-[0.25em] text-brand">
                  {scenario.num}
                </div>
                <h3 className="mb-3 text-xl font-bold uppercase tracking-tight text-white">
                  {scenario.title}
                </h3>
                <p className="text-sm sm:text-base font-light leading-relaxed text-slate-400">
                  {scenario.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Your entire season, connected */}
      <section id="season" className="border-b border-border bg-[#030303] py-20 sm:py-28 lg:py-36 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Season Planning
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                Two races.<br />One season<span className="text-brand">.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-lg font-light leading-relaxed text-slate-400">
                Set your primary A-race and B-race checkpoints along the way. See how swim, bike, run, and strength distribute across the build, the taper, and the recovery weeks after race day.
              </p>
              <Link
                href="/season-planner"
                className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-brand hover:text-white transition-colors"
              >
                Explore the season planner →
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-9">
              {/* Desktop season view on md+ */}
              <div className="hidden md:block rounded-2xl border border-white/10 bg-[#050B14] p-2 sm:p-3 shadow-2xl shadow-brand/10">
                <Image
                  src="/screenshots/app/season-desktop.png"
                  alt="Resiliento annual season volume chart showing A and B races and sport distribution"
                  width={1440}
                  height={940}
                  sizes="(max-width: 1280px) 75vw, 920px"
                  className="h-auto w-full rounded-xl border border-white/5"
                />
              </div>
              {/* Mobile season view on small screens */}
              <div className="flex justify-center md:hidden">
                <div className="w-full max-w-[320px] rounded-[2.5rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
                  <Image
                    src="/screenshots/app/season-mobile.png"
                    alt="Resiliento mobile season volume chart across the year"
                    width={393}
                    height={852}
                    sizes="320px"
                    className="h-auto w-full rounded-[2rem]"
                  />
                </div>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-3 flex-col items-center">
              <div className="w-full max-w-[260px] rounded-[2.25rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
                <Image
                  src="/screenshots/app/race-week.png"
                  alt="Race week selected on the season timeline showing A-race volume breakdown"
                  width={393}
                  height={852}
                  sizes="260px"
                  className="h-auto w-full rounded-[1.85rem]"
                />
              </div>
              <p className="mt-3 text-center text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">
                Race week breakdown
              </p>
            </div>
          </div>

          <PhaseStrip />
        </div>
      </section>

      {/* 4. Every workout, understood */}
      <section id="analytics" className="border-b border-border bg-black py-20 sm:py-28 lg:py-36 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <PhoneTabs items={ANALYTICS_SCREENS} />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Workout Analytics
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                Read the ride<span className="text-brand">.</span>
              </h2>

              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-xl">
                Follow power or pace, heart rate, core temperature, and cadence at the exact same instant. Compare your recorded effort against the session you planned across zones, laps, and per-kilometer splits.
              </p>

              <div className="flex flex-wrap gap-3">
                {ANALYTICS_SIGNALS.map((signal) => (
                  <div
                    key={signal.label}
                    className="inline-flex items-center gap-2.5 border border-white/10 bg-surface px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-200"
                  >
                    <span className={`h-2 w-2 rounded-full ${signal.dotClass}`} />
                    <span>{signal.label}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs font-mono tracking-[0.14em] text-slate-500">
                Core temperature requires a compatible sensor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Move better. Train stronger. */}
      <section id="studio" className="border-b border-border bg-[#030303] py-20 sm:py-28 lg:py-36 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Movement Studio
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                Eight minutes<br />before your run<span className="text-brand">.</span>
              </h2>

              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-xl">
                Open your guided warm-up or strength circuit straight from today’s plan. Follow demonstration videos, an automatic timer, and cues for each side—then track mobility assessments as you progress.
              </p>

              <div>
                <ExerciseVideoButton />
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhoneTabs
                items={STUDIO_SCREENS}
                caption="Guided warm-up, strength tracking, and mobility assessments in one studio."
              />
            </div>
          </div>

          <MovementVisualizer />
        </div>
      </section>

      {/* 6. Race with a plan */}
      <section className="border-b border-border bg-black py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[310px] sm:max-w-[330px] rounded-[2.5rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
                <Image
                  src="/screenshots/app/race-forecast.png"
                  alt="Resiliento Race Forecast showing projected finish, course, and wind scenario"
                  width={393}
                  height={852}
                  sizes="(max-width: 640px) 85vw, 330px"
                  className="h-auto w-full rounded-[2rem]"
                />
              </div>
              <p className="mt-4 text-center text-[11px] font-mono tracking-[0.14em] text-slate-500">
                Example athlete profile — volumes are individual.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Race Forecast
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                Race with a plan<span className="text-brand">.</span>
              </h2>

              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-2xl">
                Preview your projected finish around the real course profile and race-day conditions. When no live forecast is available, wind is modeled as a scenario—answering questions like “How much does a headwind cost?” before race morning.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/tools/triathlon-pace-predictor"
                  className="border border-border bg-surface px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-brand hover:text-brand transition-colors"
                >
                  Triathlon Pace Predictor →
                </Link>
                <Link
                  href="/tools/hyrox-pace-calculator"
                  className="border border-border bg-surface px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-brand hover:text-brand transition-colors"
                >
                  HYROX Pace Calculator →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Engine Block */}
      <section className="border-b border-border bg-surface py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-border pb-10">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Training Logic
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
                The engine behind your AI coach<span className="text-brand">.</span>
              </h2>
            </div>

            <Link
              href="/hybrid-training-engine"
              className="text-xs font-mono uppercase tracking-[0.22em] text-brand hover:text-white transition-colors whitespace-nowrap"
            >
              Read the methodology →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {ENGINE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="group">
                <div className="mb-5 text-3xl font-light text-brand opacity-60 group-hover:opacity-100 transition-opacity">
                  {pillar.num}
                </div>
                <h3 className="mb-4 text-2xl font-bold uppercase tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="text-base sm:text-lg font-light leading-[1.6] text-slate-400">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Built for your sport */}
      <section className="border-b border-border bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="mb-4 text-[10px] sm:text-xs font-mono uppercase tracking-[0.3em] text-brand">
            Specialized Modalities
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
            Built For Your Sport<span className="text-brand">.</span>
          </h3>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {SPORTS.map((sport) => (
            <Link
              key={sport.href}
              href={sport.href}
              className="group border border-border bg-black/40 p-10 hover:border-brand transition-colors"
            >
              <h4 className="mb-4 text-2xl font-bold uppercase tracking-tight text-white group-hover:text-brand transition-colors">
                {sport.title}
              </h4>
              <p className="mb-8 font-light leading-relaxed text-slate-400">
                {sport.desc}
              </p>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand">
                View Module →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Free Training Tools */}
      <ToolsSpotlight slugs={['hybrid-split-builder', 'hr-zones-calculator', 'race-nutrition-calculator']} />

      {/* 10. FAQ Section */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {landingFaqs.map((faq) => (
              <div key={faq.question} className="border border-border bg-[#030303] p-8">
                <h3 className="mb-3 text-xl font-bold text-white">{faq.question}</h3>
                <p className="font-light leading-relaxed text-slate-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Waitlist Section */}
      <section id="waitlist" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 scroll-mt-24">
        <div className="relative border border-border bg-[#030303] p-8 sm:p-16">
          <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-brand" />
          <div className="absolute top-0 right-0 h-4 w-4 border-t border-r border-brand" />
          <div className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-brand" />
          <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-brand" />

          <div className="mb-14 text-center">
            <h2 className="mb-5 text-3xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Get early access<span className="text-brand">.</span>
            </h2>
            <p className="mx-auto max-w-xl text-base sm:text-lg font-light text-slate-400">
              Resiliento is currently in closed testing. Join the waitlist to receive an invite as we open spots by sport and training profile.
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}
