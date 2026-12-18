import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  SoftwareApplicationJsonLd,
  FAQJsonLd,
  BreadcrumbJsonLd,
} from "@/components/StructuredData";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";
import { PhaseStrip } from "@/components/home/PhaseStrip";

export const metadata: Metadata = {
  title: "Multi-Race Season Planner for Triathlon, Running & HYROX",
  description:
    "Plan your entire endurance season around your A-race and B-race checkpoints, balance swim, bike, run, and strength volume, and preview race day.",
  alternates: {
    canonical: "/season-planner",
  },
  openGraph: {
    title: "Multi-Race Season Planner for Triathlon, Running & HYROX",
    description:
      "Plan your entire endurance season around your A-race and B-race checkpoints, balance swim, bike, run, and strength volume, and preview race day.",
    url: "https://resiliento.app/season-planner",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RESILIENTO Multi-Race Season Planner",
      },
    ],
  },
};

const SEASON_ANCHORS = [
  {
    tag: "A-Race",
    title: "Primary Season Anchor",
    desc: "Your A-race anchors the full build and taper sequence so peak weeks and race week sit in the right place on the annual timeline.",
  },
  {
    tag: "B-Race",
    title: "Checkpoints Along the Way",
    desc: "Place B-races on the calendar as planned milestones during your build without losing sight of the main race.",
  },
  {
    tag: "Recovery",
    title: "Post-Race Transition",
    desc: "Weeks immediately following race day step down volume cleanly so you recover before building again.",
  },
];

const SEASON_PHONE_TABS = [
  {
    label: "Season",
    src: "/screenshots/app/season-mobile.png",
    alt: "Mobile season volume view across the full training year",
  },
  {
    label: "Race week",
    src: "/screenshots/app/race-week.png",
    alt: "Race week selected on the season chart showing race-day hours alongside weekly volume",
  },
  {
    label: "Race forecast",
    src: "/screenshots/app/race-forecast.png",
    alt: "Race forecast screen with projected finish range, course details, and wind scenario",
  },
];

const SPORT_CHIPS = [
  { label: "Bike", dotClass: "bg-violet-400" },
  { label: "Run", dotClass: "bg-brand" },
  { label: "Strength", dotClass: "bg-amber-400" },
  { label: "Swim", dotClass: "bg-sky-400" },
];

const seasonFaqs = [
  {
    question: "Can I plan more than one race in a single season?",
    answer:
      "Yes. You can set a primary A-race alongside B-race checkpoints on your annual timeline so build, taper, race week, and recovery weeks all fit together.",
  },
  {
    question: "Which disciplines appear in the season volume chart?",
    answer:
      "Swim, bike, run, and strength all appear in the same weekly volume chart so you can see how endurance and strength hours distribute across the year.",
  },
  {
    question: "Are the volumes in the screenshots standard targets for everyone?",
    answer:
      "No. The screenshots show an example athlete profile—weekly hours, sport mix, and race weeks are individual to each athlete.",
  },
  {
    question: "How does Race Forecast handle wind and weather?",
    answer:
      "Race Forecast displays a projected finish range around the course and conditions. When no live weather forecast is available for a future date, wind is shown as a scenario you can explore.",
  },
  {
    question: "How do I try the season planner?",
    answer:
      "The full Resiliento app is available through the waitlist while we onboard closed-cohort athletes. Free calculators like our Triathlon Pace Predictor and HYROX Pace Calculator are live right now without signup.",
  },
];

export default function SeasonPlannerPage() {
  return (
    <div className="flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://resiliento.app" },
          {
            name: "Season Planner",
            url: "https://resiliento.app/season-planner",
          },
        ]}
      />
      <SoftwareApplicationJsonLd
        name="RESILIENTO Season Planner"
        url="https://resiliento.app/season-planner"
        specificDescription="Multi-race season planner for triathlon, running, and HYROX. Map A and B races, balance swim, bike, run, and strength volume, and preview race forecast."
      />
      <FAQJsonLd faqs={seasonFaqs} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-black pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="pointer-events-none absolute top-1/4 right-[10%] h-screen w-[1px] rotate-45 bg-gradient-to-b from-brand/20 to-transparent opacity-50" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-brand" />
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-brand">
                Season planning
              </span>
            </div>

            <h1 className="mb-6 text-5xl sm:text-7xl lg:text-[6.25rem] font-bold uppercase leading-[0.9] tracking-tighter text-white">
              Plan your whole season<span className="text-brand">.</span>
            </h1>

            <p className="mb-10 max-w-2xl text-lg sm:text-2xl font-light leading-relaxed text-slate-300">
              Anchor your year around your primary A-race and B-race checkpoints. See how swim, bike, run, and strength fit into every week—from base building to taper and post-race recovery. Access opens through the app waitlist.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Link
                href="#waitlist"
                className="group inline-flex items-center justify-between border-2 border-brand bg-brand/10 px-8 py-4 hover:bg-brand transition-colors"
              >
                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-white group-hover:text-black">
                  Join the waitlist
                </span>
                <span className="ml-4 text-brand group-hover:text-black transform group-hover:translate-x-1 transition-all">
                  →
                </span>
              </Link>
              <Link
                href="/ai-training-coach"
                className="text-sm font-mono uppercase tracking-[0.18em] text-brand hover:text-white transition-colors"
              >
                Explore the AI Coach →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Large Season Desktop / Mobile Frame */}
      <section className="border-b border-border bg-[#030303] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hidden md:block rounded-2xl border border-white/10 bg-[#050B14] p-2 sm:p-3 shadow-2xl shadow-brand/10">
            <Image
              src="/screenshots/app/season-desktop.png"
              alt="Resiliento annual season volume chart showing A and B race markers and sport distribution"
              width={1440}
              height={940}
              sizes="(max-width: 1280px) 92vw, 1200px"
              className="h-auto w-full rounded-xl border border-white/5"
            />
          </div>

          <div className="flex justify-center md:hidden">
            <div className="w-full max-w-[320px] rounded-[2.5rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
              <Image
                src="/screenshots/app/season-mobile.png"
                alt="Resiliento mobile season volume chart"
                width={393}
                height={852}
                sizes="320px"
                className="h-auto w-full rounded-[2rem]"
              />
            </div>
          </div>

          <p className="mt-5 text-center text-xs font-mono tracking-[0.16em] text-slate-500">
            Example athlete profile — volumes are individual.
          </p>
        </div>
      </section>

      {/* A-race / B-race / Recovery */}
      <section className="border-b border-border bg-black py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 border border-border bg-[#030303]">
            {SEASON_ANCHORS.map((item, idx) => (
              <div
                key={item.tag}
                className={`p-8 sm:p-10 ${
                  idx < SEASON_ANCHORS.length - 1
                    ? "border-b md:border-b-0 md:border-r border-border"
                    : ""
                }`}
              >
                <div className="mb-4 text-[11px] font-mono uppercase tracking-[0.25em] text-brand">
                  {item.tag}
                </div>
                <h2 className="mb-3 text-2xl font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h2>
                <p className="font-light leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Race Week / Season / Forecast showcase */}
      <AppShowcaseSection
        label="Timeline & race week"
        title={
          <>
            Two races.
            <br />
            One season<span className="text-brand">.</span>
          </>
        }
        body="Inspect any week on the timeline—from an early base week to race week itself—and see how training hours sit alongside race day."
        items={SEASON_PHONE_TABS}
        caption="Example athlete profile — volumes are individual."
        className="bg-[#030303]"
      />

      {/* Every sport in one volume chart + PhaseStrip */}
      <section className="border-b border-border bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Multi-discipline balance
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
                Every sport in one volume chart<span className="text-brand">.</span>
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="font-light leading-relaxed text-slate-400">
                Swim, bike, run, and strength are tracked together week by week, so rising endurance volume and strength work stay visible in a single view.
              </p>
              <div className="flex flex-wrap gap-3">
                {SPORT_CHIPS.map((chip) => (
                  <div
                    key={chip.label}
                    className="inline-flex items-center gap-2.5 border border-white/10 bg-surface px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-200"
                  >
                    <span className={`h-2 w-2 rounded-full ${chip.dotClass}`} />
                    <span>{chip.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PhaseStrip />
        </div>
      </section>

      {/* Race Forecast */}
      <section className="border-b border-border bg-[#030303] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[310px] sm:max-w-[330px] rounded-[2.5rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
                <Image
                  src="/screenshots/app/race-forecast.png"
                  alt="Resiliento Race Forecast showing projected finish range, course, and wind scenario"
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
                Preview race day<span className="text-brand">.</span>
              </h2>

              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-2xl">
                Review a projected finish range around the real course distance and elevation profile. When no live forecast is available for a race date, wind is modeled as a scenario so you can see how headwinds or tailwinds affect pacing.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/tools/triathlon-pace-predictor"
                  className="border border-border bg-black px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-brand hover:text-brand transition-colors"
                >
                  Triathlon Pace Predictor →
                </Link>
                <Link
                  href="/tools/hyrox-pace-calculator"
                  className="border border-border bg-black px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-brand hover:text-brand transition-colors"
                >
                  HYROX Pace Calculator →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From season to today */}
      <section className="border-b border-border bg-black py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="mb-3 text-[11px] font-mono uppercase tracking-[0.28em] text-brand">
              From season to today
            </div>
            <h2 className="mb-3 text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              Need to adjust this week on the fly<span className="text-brand">?</span>
            </h2>
            <p className="font-light text-slate-400">
              Your annual plan connects directly to the AI Training Coach so daily schedule changes stay aligned with the races ahead.
            </p>
          </div>
          <Link
            href="/ai-training-coach"
            className="shrink-0 border border-brand/50 bg-brand/10 px-7 py-4 text-xs font-mono uppercase tracking-[0.2em] text-white hover:bg-brand hover:text-black transition-colors text-center"
          >
            Meet the AI Coach →
          </Link>
        </div>
      </section>

      <ToolsSpotlight
        slugs={[
          "triathlon-pace-predictor",
          "hyrox-pace-calculator",
          "race-nutrition-calculator",
        ]}
      />

      {/* FAQ */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Season Planner FAQ
            </h2>
          </div>
          <div className="space-y-6">
            {seasonFaqs.map((faq) => (
              <div
                key={faq.question}
                className="border border-border bg-[#030303] p-8"
              >
                <h3 className="mb-3 text-xl font-bold text-white">
                  {faq.question}
                </h3>
                <p className="font-light leading-relaxed text-slate-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section
        id="waitlist"
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 scroll-mt-24"
      >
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
