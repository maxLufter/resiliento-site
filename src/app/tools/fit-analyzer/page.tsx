import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/StructuredData';
import Analyzer from './Analyzer';

const url = 'https://resiliento.app/tools/fit-analyzer';
const description = 'Open a Garmin FIT or Connect ZIP export privately in your browser. Explore HYROX splits, station results, running pace and heart rate, then generate a Strava share card.';
export const metadata: Metadata = {
  title: 'FIT Workout Analyzer | HYROX & Strava Share Card',
  description,
  alternates: { canonical: '/tools/fit-analyzer' },
  openGraph: { title: 'FIT Workout Analyzer | HYROX & Strava Share Card', description, url, type: 'website', images: ['/og-image.jpg'] },
  twitter: { card: 'summary_large_image', title: 'FIT Workout Analyzer | HYROX & Strava Share Card', description, images: ['/og-image.jpg'] },
};

const fitFaqs = [
  {
    question: 'How do I export a .zip or .fit file from Garmin Connect?',
    answer: 'Open connect.garmin.com in a desktop or mobile browser (not the Garmin Connect mobile app), open the activity, click the gear icon, and choose Export File. You can drop the downloaded .zip archive straight into the analyzer without unzipping it.',
  },
  {
    question: 'How do I share the HYROX card on Strava with Hybrid Racing?',
    answer: 'Download the generated PNG card and copy the formatted title and station breakdown. In Strava, edit your synced activity (or upload the original FIT file), paste the text, attach the PNG as a photo, and switch the sport type to Hybrid Racing.',
  },
  {
    question: 'Are my FIT files or workout stats uploaded to a server?',
    answer: 'No. Decoding, split calculations, and PNG card rendering run locally inside your browser using a Web Worker. No workout files, heart-rate traces, GPS data, or accounts are sent to Resiliento servers.',
  },
];

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#tool`,
    name: 'FIT Workout Analyzer',
    description,
    url,
    applicationCategory: 'HealthAndFitnessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript for interactive calculations.',
    isAccessibleForFree: true,
    inLanguage: 'en',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'RESILIENTO', url: 'https://resiliento.app' },
  };

  return <div className="mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pt-40">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <BreadcrumbJsonLd items={[{ name: 'Home', url: 'https://resiliento.app' }, { name: 'Free Training Tools', url: 'https://resiliento.app/tools' }, { name: 'FIT Workout Analyzer', url }]} />
    <FAQJsonLd faqs={fitFaqs} />
    <nav aria-label="Breadcrumb" className="mb-9 flex gap-3 text-sm text-slate-400"><Link href="/tools" className="hover:text-brand">Free training tools</Link><span>/</span><span className="text-white">FIT analyzer</span></nav>
    <header className="mb-10 max-w-3xl">
      <p className="mb-4 font-mono text-sm uppercase tracking-[.18em] text-brand">Resiliento · Workout lab</p>
      <h1 className="font-montserrat text-4xl font-bold leading-tight tracking-tight sm:text-6xl">One workout.<br /><span className="text-slate-400">The whole picture.</span></h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Your runs, stations and transitions, together. Open a FIT activity to explore every split and make a card worth sharing.</p>
    </header>
    <Analyzer />

    <section className="mt-12 rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/10 via-[#040807] to-black p-7 sm:p-10">
      <div className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand">Turn analysis into next week’s plan</p>
          <h2 className="font-montserrat text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Want synced workout reviews &amp; an AI coach in your calendar?
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            The FIT Analyzer stays free with no signup. In the full Resiliento app, every completed session feeds into plan-vs-actual zone breakdowns, your multi-race season timeline, and AI coach adjustments when weeks get busy.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/waitlist?from=fit-analyzer" className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-brand-hover">
              Get early access →
            </Link>
            <Link href="/ai-training-coach" className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-brand hover:text-brand">
              See the AI Coach →
            </Link>
          </div>
        </div>
        <div className="hidden md:flex md:col-span-4 justify-end">
          <div className="w-full max-w-[170px] rounded-[1.8rem] border border-white/15 bg-black p-1.5 shadow-2xl shadow-brand/10">
            <Image
              src="/screenshots/app/zones-laps.png"
              alt="Resiliento plan versus actual zones, lap bars, and per-kilometer split breakdown"
              width={393}
              height={852}
              sizes="170px"
              className="h-auto w-full rounded-[1.4rem]"
            />
          </div>
        </div>
      </div>
    </section>

    <section className="mt-16 grid gap-8 border-t border-white/10 pt-10 text-base leading-relaxed text-slate-400 md:grid-cols-3">
      <div><h2 className="mb-3 text-lg font-semibold text-white">Get your original FIT</h2><p>In <strong className="text-slate-200">Garmin Connect Web</strong> (on desktop or in your mobile browser at <code className="text-slate-200">connect.garmin.com</code> — not the mobile app), open the activity, tap the gear icon, and choose <strong className="text-slate-200">Export File</strong>. Drop the downloaded <code className="text-slate-200">.zip</code> directly here. <Link href="/guides/how-to-log-hyrox-on-strava" className="text-brand underline underline-offset-4">Full Strava Hybrid Racing guide →</Link></p></div>
      <div><h2 className="mb-3 text-lg font-semibold text-white">Built for hybrid workouts</h2><p>Resiliento stage fields unlock exercise-specific results. Other single-session FIT activities get a basic report from their native data. Missing measurements stay missing.</p></div>
      <div><h2 className="mb-3 text-lg font-semibold text-white">Your browser does the work</h2><p>FIT parsing, calculations and image generation run on your device. No workout uploads, accounts or saved history. Clearing the report removes it from this page.</p></div>
    </section>
    <details className="mt-10 rounded-2xl border border-white/10 p-6 text-slate-400">
      <summary className="cursor-pointer text-base font-semibold text-white">How the metrics are calculated</summary>
      <div className="mt-5 space-y-4 text-base leading-relaxed">
        <p>Workout time excludes warmup and pauses. Native activity distance may include movement outside running stages. Phase heart rates are weighted by recorded active lap time and only include laps with heart-rate data.</p>
        <p>Running pace needs at least 10 seconds, 30 metres, and 1:30–30:00 per km. Eligible GPS runs take priority; if none qualify, eligible prescribed-distance runs are labeled Target. Drift is the last eligible run pace minus the first; positive values mean slowing.</p>
        <p>Station results use actual recorded measurements. Coverage such as 2/3 means two of three station laps have that measurement. Prescribed targets and loads remain separate. GPS values are estimates. Unreliable automatic wrist counts in older recordings are excluded from this report and exports. Erg power and pace show observed lap ranges; they are not whole-workout averages. Carry load is per kettlebell and its load-distance volume uses both kettlebells.</p>
        <p>This tool preserves your original FIT. It does not rewrite native exercise sets or activity types. <a href="https://support.strava.com/en-us/articles/18519573-how-do-i-log-a-hyrox-activity-with-the-hybrid-racing-sport-type" target="_blank" rel="noreferrer" className="text-brand underline">Strava currently requires switching device uploads to Hybrid Racing manually.</a></p>
      </div>
    </details>

    <section className="mt-16 border-t border-white/10 pt-10" aria-label="Continue planning">
      <h2 className="mb-6 text-2xl font-bold text-white">Continue planning</h2>
      <div className="grid gap-5 md:grid-cols-3">
        <Link href="/hyrox-tracker" className="group rounded-xl border border-white/10 p-6 transition-colors hover:border-[#FFED00]/50">
          <h3 className="mb-3 text-lg font-semibold text-white group-hover:text-[#FFED00]">Garmin HYROX Watch App →</h3>
          <p className="text-sm leading-relaxed text-slate-400">Record named runs, stations, Roxzone transitions, and Concept2 PM5 telemetry straight on your Garmin watch for free.</p>
        </Link>
        <Link href="/tools/hyrox-pace-calculator" className="group rounded-xl border border-white/10 p-6 transition-colors hover:border-brand/50">
          <h3 className="mb-3 text-lg font-semibold text-white group-hover:text-brand">HYROX Race Pace Calculator →</h3>
          <p className="text-sm leading-relaxed text-slate-400">Model 8 × 1 km run pace, 8 station splits, Roxzone transitions, and your Garmin target run pace.</p>
        </Link>
        <Link href="/tools/hybrid-split-builder" className="group rounded-xl border border-white/10 p-6 transition-colors hover:border-brand/50">
          <h3 className="mb-3 text-lg font-semibold text-white group-hover:text-brand">Hybrid Split Builder →</h3>
          <p className="text-sm leading-relaxed text-slate-400">Balance weekly running and strength sessions around your available days before your next race block.</p>
        </Link>
      </div>
    </section>
  </div>;
}
