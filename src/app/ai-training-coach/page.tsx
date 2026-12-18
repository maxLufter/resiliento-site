import type { Metadata } from "next";
import Link from "next/link";
import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  SoftwareApplicationJsonLd,
  FAQJsonLd,
  BreadcrumbJsonLd,
} from "@/components/StructuredData";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";

export const metadata: Metadata = {
  title: "AI Training Coach for Triathlon, Running & HYROX",
  description:
    "Ask your AI training coach to adjust busy weeks, review completed sessions, and preview schedule changes for triathlon, running, and HYROX.",
  alternates: {
    canonical: "/ai-training-coach",
  },
  openGraph: {
    title: "AI Training Coach for Triathlon, Running & HYROX",
    description:
      "Ask your AI training coach to adjust busy weeks, review completed sessions, and preview schedule changes for triathlon, running, and HYROX.",
    url: "https://resiliento.app/ai-training-coach",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RESILIENTO AI Training Coach",
      },
    ],
  },
};

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Tell your coach what changed",
    desc: "Type your situation or use voice input right from your Today view or training calendar.",
  },
  {
    num: "02",
    title: "Preview the proposed schedule changes",
    desc: "Review how your sessions would shift across the week before any update touches your calendar.",
  },
  {
    num: "03",
    title: "You decide what gets applied",
    desc: "Confirm the proposed adjustments if they fit your week, or refine your request before saving.",
  },
];

const COACH_SHOWCASE_SCREENS = [
  {
    label: "Today",
    src: "/screenshots/app/today.png",
    alt: "Resiliento Today dashboard showing daily sessions and the Coach button",
  },
  {
    label: "Ask Coach",
    src: "/screenshots/app/ask-coach.png",
    alt: "Adjust This Week with Coach prompt screen with quick chips, text input, and Preview Changes",
  },
  {
    label: "Run details",
    src: "/screenshots/app/run-details.png",
    alt: "Structured Tempo Intervals run session with planned effort bars and warmup drills",
  },
];

const EVERYDAY_SCENARIOS = [
  {
    chip: "Move a workout",
    desc: "Shift a planned run, ride, swim, or strength session to another day when your calendar moves.",
  },
  {
    chip: "Busy day (≤45m)",
    desc: "Ask your coach to fit today's training into a shorter time window when work or travel runs late.",
  },
  {
    chip: "Indoor only",
    desc: "Adapt an outdoor session when weather, darkness, or travel keeps you on a trainer, treadmill, or gym floor.",
  },
  {
    chip: "Need an easier / rest day",
    desc: "Step back the load or swap in recovery when fatigue builds up or you need extra breathing room.",
  },
  {
    chip: "Active weekend swap",
    desc: "Rearrange weekend sessions when a group ride, long trail run, or family plan enters the picture.",
  },
];

const COACH_CONTEXT_INPUTS = [
  "Planned sessions on your current training calendar",
  "Completed workouts and recorded session details",
  "Races on your calendar across the season",
  "Readiness check-ins from your daily workflow",
  "Your own request explaining what changed today or this week",
];

const coachFaqs = [
  {
    question: "What does the Resiliento AI training coach do?",
    answer:
      "The AI training coach works inside your calendar so you can adjust a busy week, review completed sessions, or rebuild upcoming blocks around real-life schedule changes.",
  },
  {
    question: "Does the AI coach change my plan automatically?",
    answer:
      "No. You always preview the proposed schedule changes first and decide whether to apply them to your week.",
  },
  {
    question: "Which sports does the AI coach support?",
    answer:
      "Resiliento is built for triathlon, running, HYROX, and hybrid athletes combining swim, bike, run, strength, and mobility in one plan.",
  },
  {
    question: "What information does the coach work with?",
    answer:
      "It works with your planned sessions, completed workouts, races on your calendar, readiness check-ins, and the specific request you enter by text or voice.",
  },
  {
    question: "How can I get access to the Resiliento app?",
    answer:
      "The full app is available through the waitlist while we onboard athletes in closed testing. Our free web calculators are live right now without signup.",
  },
];

export default function AiTrainingCoachPage() {
  return (
    <div className="flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://resiliento.app" },
          {
            name: "AI Training Coach",
            url: "https://resiliento.app/ai-training-coach",
          },
        ]}
      />
      <SoftwareApplicationJsonLd
        name="RESILIENTO AI Training Coach"
        url="https://resiliento.app/ai-training-coach"
        specificDescription="AI training coach inside your calendar for triathlon, running, and HYROX. Adjust busy weeks with a preview before applying changes."
      />
      <FAQJsonLd faqs={coachFaqs} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-black pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="pointer-events-none absolute top-1/4 right-[10%] h-screen w-[1px] rotate-45 bg-gradient-to-b from-brand/20 to-transparent opacity-50" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-brand" />
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-brand">
                AI coaching inside your training plan
              </span>
            </div>

            <h1 className="mb-6 text-5xl sm:text-7xl lg:text-[6.25rem] font-bold uppercase leading-[0.9] tracking-tighter text-white">
              Your AI Training Coach<span className="text-brand">.</span>
            </h1>

            <p className="mb-10 max-w-2xl text-lg sm:text-2xl font-light leading-relaxed text-slate-300">
              Adjust a busy week, review completed workouts, and keep your triathlon, running, or HYROX plan aligned with real life—previewing every change before it touches your calendar. Available via the app waitlist.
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
                href="/#coach"
                className="text-sm font-mono uppercase tracking-[0.18em] text-brand hover:text-white transition-colors"
              >
                See it on the homepage →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-border bg-[#030303] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-brand" />
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
              How it works
            </span>
          </div>

          <div className="grid md:grid-cols-3 border border-border bg-black">
            {HOW_IT_WORKS.map((step, idx) => (
              <div
                key={step.num}
                className={`p-8 sm:p-10 ${
                  idx < HOW_IT_WORKS.length - 1
                    ? "border-b md:border-b-0 md:border-r border-border"
                    : ""
                }`}
              >
                <div className="mb-4 text-xs font-mono tracking-[0.25em] text-brand">
                  {step.num}
                </div>
                <h2 className="mb-3 text-2xl font-bold uppercase tracking-tight text-white">
                  {step.title}
                </h2>
                <p className="font-light leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <AppShowcaseSection
        label="Inside the app"
        title={
          <>
            Plans change.
            <br />
            Preview the fix<span className="text-brand">.</span>
          </>
        }
        body="Open Coach straight from Today, pick a quick situation or describe what changed in plain words, and review the proposed schedule update before applying it."
        items={COACH_SHOWCASE_SCREENS}
        caption="Example athlete profile — volumes are individual."
      >
        <blockquote className="border-l-2 border-brand bg-surface/80 p-6">
          <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
            “I only have 45 minutes today. Can I keep the tempo intervals and move strength to tomorrow?”
          </p>
          <footer className="mt-3 text-[10px] font-mono uppercase tracking-[0.24em] text-brand">
            Example request
          </footer>
        </blockquote>
      </AppShowcaseSection>

      {/* Everyday scenarios */}
      <section className="border-b border-border bg-[#030303] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-brand" />
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                Everyday scenarios
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Built for real weeks<span className="text-brand">.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVERYDAY_SCENARIOS.map((item) => (
              <div
                key={item.chip}
                className="border border-border bg-black p-8 hover:border-brand/60 transition-colors"
              >
                <div className="mb-4 inline-block border border-white/15 bg-surface px-3 py-1.5 text-[11px] font-mono text-brand">
                  {item.chip}
                </div>
                <p className="font-light leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adjust this week vs rebuild the plan */}
      <section className="border-b border-border bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-brand" />
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                Two scopes of change
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Adjust this week vs. rebuild the plan<span className="text-brand">.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 border border-border bg-[#030303]">
            <div className="border-b md:border-b-0 md:border-r border-border p-10">
              <div className="mb-3 text-[11px] font-mono uppercase tracking-[0.24em] text-brand">
                Short-term adjustment
              </div>
              <h3 className="mb-4 text-2xl font-bold uppercase tracking-tight text-white">
                Tell Coach / Adjust This Week
              </h3>
              <p className="font-light leading-relaxed text-slate-400">
                Change sessions in the current week when a workday gets compressed, you travel, or you want to swap days—with a clear preview before anything is applied.
              </p>
            </div>
            <div className="p-10">
              <div className="mb-3 text-[11px] font-mono uppercase tracking-[0.24em] text-brand">
                Multi-week horizon
              </div>
              <h3 className="mb-4 text-2xl font-bold uppercase tracking-tight text-white">
                Rebuild Plan with Coach
              </h3>
              <p className="font-light leading-relaxed text-slate-400">
                Rebuild your upcoming plan across future weeks when your goals, race calendar, or ongoing weekly availability change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What your coach works with + links */}
      <section className="border-b border-border bg-[#030303] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-[1px] w-8 bg-brand" />
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                  Context
                </span>
              </div>
              <h2 className="mb-6 text-4xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
                What your coach works with<span className="text-brand">.</span>
              </h2>
              <p className="font-light leading-relaxed text-slate-400 max-w-xl">
                Every request sits inside your actual training context—not an isolated chat window disconnected from your calendar.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <ul className="space-y-4 border border-border bg-black p-8">
                {COACH_CONTEXT_INPUTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base font-light text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-6 pt-2">
                <Link
                  href="/season-planner"
                  className="text-xs font-mono uppercase tracking-[0.22em] text-brand hover:text-white transition-colors"
                >
                  Plan the season →
                </Link>
                <Link
                  href="/adaptive-training-planner"
                  className="text-xs font-mono uppercase tracking-[0.22em] text-slate-300 hover:text-brand transition-colors"
                >
                  How adaptation works →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ToolsSpotlight
        slugs={[
          "hybrid-split-builder",
          "hr-zones-calculator",
          "race-nutrition-calculator",
        ]}
      />

      {/* FAQ */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              AI Coach FAQ
            </h2>
          </div>
          <div className="space-y-6">
            {coachFaqs.map((faq) => (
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
