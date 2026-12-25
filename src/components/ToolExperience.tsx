'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { trackFunnel } from '@/lib/analytics';
import type { ToolSlug } from '@/lib/tool-catalog';

type BridgeCopy = {
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  alt: string;
  secondaryHref: string;
  secondaryLabel: string;
};

const BRIDGE_BY_SLUG: Record<ToolSlug, BridgeCopy> = {
  'hr-zones-calculator': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'See planned vs. actual zones on every workout.',
    body: 'Track time-in-zone, laps, and per-kilometer splits automatically—and ask your AI coach to adjust busy weeks before fatigue piles up.',
    image: '/screenshots/app/zones-laps.png',
    alt: 'Resiliento zones and laps view comparing planned versus actual effort',
    secondaryHref: '/ai-training-coach',
    secondaryLabel: 'See the AI Coach →',
  },
  'tss-estimator': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Turn workout effort into a coordinated week.',
    body: 'Compare your completed sessions against the plan across laps and zones, and adjust upcoming training days with a preview before saving.',
    image: '/screenshots/app/zones-laps.png',
    alt: 'Resiliento zones and laps view comparing planned versus actual effort',
    secondaryHref: '/ai-training-coach',
    secondaryLabel: 'See the AI Coach →',
  },
  'running-pace-calculator': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Match target paces to every run split.',
    body: 'Follow structured interval targets inside your calendar, compare planned vs. actual pace and heart rate, and keep strength days spaced cleanly.',
    image: '/screenshots/app/zones-laps.png',
    alt: 'Resiliento running zones and per-kilometer splits screen',
    secondaryHref: '/ai-training-coach',
    secondaryLabel: 'See the AI Coach →',
  },
  'hybrid-split-builder': {
    eyebrow: 'Beyond static templates',
    heading: 'Adjust your hybrid week when life changes.',
    body: 'Instead of juggling spreadsheets, tell your AI coach when meetings or fatigue cut your time short—and preview proposed session swaps before applying them.',
    image: '/screenshots/app/ask-coach.png',
    alt: 'Resiliento Ask Coach screen for adjusting a busy hybrid training week',
    secondaryHref: '/ai-training-coach',
    secondaryLabel: 'How the AI Coach works →',
  },
  'hyrox-pace-calculator': {
    eyebrow: 'Train for those splits',
    heading: 'Put your HYROX runs and strength in one calendar.',
    body: 'This calculator and our Garmin watch app stay free. Join early access for the Resiliento app to coordinate weekly running, strength, and guided mobility.',
    image: '/screenshots/app/today.png',
    alt: 'Resiliento Today screen showing daily run and strength sessions',
    secondaryHref: '/hyrox-tracker',
    secondaryLabel: 'Free Garmin Watch App →',
  },
  'triathlon-pace-predictor': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Anchor your A and B races in one season.',
    body: 'Map swim, bike, run, and strength across your full year and preview projected finish scenarios around course profile and wind.',
    image: '/screenshots/app/race-forecast.png',
    alt: 'Resiliento Race Forecast showing projected finish range and wind scenario',
    secondaryHref: '/season-planner',
    secondaryLabel: 'Explore the Season Planner →',
  },
  'race-nutrition-calculator': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Connect your fueling to your full race timeline.',
    body: 'See how your race build, taper, and projected finish window line up across A and B races—with AI coach adjustments when training weeks shift.',
    image: '/screenshots/app/race-forecast.png',
    alt: 'Resiliento Race Forecast showing projected finish range and course details',
    secondaryHref: '/season-planner',
    secondaryLabel: 'Explore the Season Planner →',
  },
  'triathlon-checklist': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Go from training block to race week with a plan.',
    body: 'Coordinate swim, bike, run, and strength across your season, preview race-day scenarios, and adjust busy weeks without breaking your build.',
    image: '/screenshots/app/race-forecast.png',
    alt: 'Resiliento Race Forecast screen inside the season planner',
    secondaryHref: '/season-planner',
    secondaryLabel: 'Explore the Season Planner →',
  },
  'optimal-tyre-pressure': {
    eyebrow: 'Inside the Resiliento app',
    heading: 'Pair your bike setup with smarter race prep.',
    body: 'Balance cycling, running, swimming, and strength inside one season plan and explore projected finish scenarios before race morning.',
    image: '/screenshots/app/race-forecast.png',
    alt: 'Resiliento Race Forecast showing projected finish and wind scenario',
    secondaryHref: '/season-planner',
    secondaryLabel: 'Explore the Season Planner →',
  },
};

export function ToolExperience({ slug, children }: { slug: ToolSlug; children: React.ReactNode }) {
  const interacted = useRef(false);
  const bridge = BRIDGE_BY_SLUG[slug];
  function recordInteraction() {
    if (!interacted.current) { trackFunnel('tool_interaction', slug); interacted.current = true; }
  }
  return <>
    <div onChangeCapture={recordInteraction} onClickCapture={e => {
      if (e.target instanceof Element && e.target.closest('button')) recordInteraction();
    }}>{children}</div>
    <section className="mt-10 border border-brand/25 bg-gradient-to-br from-brand/10 via-[#040807] to-black p-6 sm:p-8 rounded-2xl">
      <div className="grid gap-7 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-8">
          <p className="text-brand text-xs font-mono uppercase tracking-widest mb-3">{bridge.eyebrow}</p>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">{bridge.heading}</h2>
          <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl">{bridge.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/waitlist?from=${slug}`} onClick={() => trackFunnel('tool_waitlist_click', slug)} className="inline-flex bg-brand text-black px-6 py-3 text-sm font-bold uppercase tracking-wider rounded hover:brightness-110 transition">Get early access →</Link>
            <Link href={bridge.secondaryHref} className="text-sm font-semibold text-brand hover:text-white underline underline-offset-4 transition-colors">{bridge.secondaryLabel}</Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">These calculators stay free forever, with no signup required.</p>
        </div>
        <div className="hidden sm:flex sm:col-span-4 justify-end">
          <div className="w-full max-w-[160px] rounded-[1.7rem] border border-white/15 bg-black p-1.5 shadow-2xl shadow-brand/10">
            <Image
              src={bridge.image}
              alt={bridge.alt}
              width={393}
              height={852}
              sizes="160px"
              className="h-auto w-full rounded-[1.3rem]"
            />
          </div>
        </div>
      </div>
    </section>
  </>;
}
