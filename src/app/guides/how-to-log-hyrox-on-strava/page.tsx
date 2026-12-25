import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { GuideIcon, type GuideIconName } from '@/components/GuideIcons';
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/StructuredData';

const URL = 'https://resiliento.app/guides/how-to-log-hyrox-on-strava';
const TITLE = 'How to Log HYROX on Strava | Hybrid Racing & Split Cards';
const DESCRIPTION =
  'How to switch Garmin HYROX uploads to Strava Hybrid Racing, avoid duplicate FIT rejections, export your .zip from Garmin Connect Web, and generate a free Strava split card.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guides/how-to-log-hyrox-on-strava' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    publishedTime: '2026-12-25',
    images: ['/hybrid-tracker/card-05-stats.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/hybrid-tracker/card-05-stats.png'],
  },
};

const workflowSteps: Array<{
  num: string;
  title: string;
  desc: string;
  icon: GuideIconName;
}> = [
  {
    num: '01',
    title: 'Record on Garmin',
    desc: 'Save your race or sim as one continuous activity with clear lap boundaries for runs, stations, and Roxzone.',
    icon: 'check-node',
  },
  {
    num: '02',
    title: 'Export .zip via Web',
    desc: 'Open connect.garmin.com in a browser (not the mobile app), tap the gear icon, and pick Export File.',
    icon: 'fit-archive',
  },
  {
    num: '03',
    title: 'Generate Split Card',
    desc: 'Drop the .zip directly into FIT Analyzer. Render your PNG card and station breakdown locally on your device.',
    icon: 'split-card',
  },
  {
    num: '04',
    title: 'Edit in Strava',
    desc: 'Switch Sport Type to Hybrid Racing, add the Race/Simulation/Training tag, paste splits, and attach the PNG.',
    icon: 'strava-sync',
  },
];

const cardFormats = [
  {
    ratio: '4:5',
    name: 'Strava Feed Card',
    dims: '1080 × 1350 px',
    frameClass: 'w-14 aspect-[4/5] bg-gradient-to-b from-white/[0.06] to-[#070a09] border-white/20',
    best: 'Best default for Strava activity photos — fills vertical phone feeds cleanly without cropping station rows.',
  },
  {
    ratio: '9:16',
    name: 'Instagram / Story Card',
    dims: '1080 × 1920 px',
    frameClass: 'w-11 aspect-[9/16] bg-gradient-to-b from-white/[0.06] to-[#070a09] border-white/20',
    best: 'Full-screen vertical export ready for Instagram Stories, WhatsApp Status, or race recap reels.',
  },
  {
    ratio: 'PNG',
    name: 'Transparent Overlay',
    dims: '1080 × 1350 px · Alpha',
    frameClass:
      'w-14 aspect-[4/5] border-[#FFED00]/40 bg-[linear-gradient(45deg,rgba(255,255,255,0.08)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.08)_75%),linear-gradient(45deg,rgba(255,255,255,0.08)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.08)_75%)] bg-[length:10px_10px] bg-[position:0_0,5px_5px]',
    best: 'Crisp white/yellow station stats with zero background — place directly over your own finish-line photo.',
  },
];

const faqs = [
  {
    question: 'Why does my Garmin HYROX workout arrive in Strava as Workout or Run?',
    answer:
      'Garmin Connect automatically syncs device activities to Strava using native Garmin sport types. Strava currently requires switching synced device uploads to the Hybrid Racing sport type manually inside Strava activity settings.',
  },
  {
    question: 'Why can’t I find “Export File” in the Garmin Connect mobile app?',
    answer:
      'Garmin only exposes the original FIT file export in Garmin Connect Web. Even on a phone, open connect.garmin.com in Safari or Chrome, sign in, open the workout, tap the gear icon, and select Export File to download the .zip archive.',
  },
  {
    question: 'Why did Strava reject my manual FIT upload as a duplicate?',
    answer:
      'If Garmin already auto-synced that workout to Strava, uploading the same FIT file manually triggers Strava’s duplicate detector. Instead, simply edit the already-synced activity in Strava, switch it to Hybrid Racing, paste your split summary, and attach your PNG card.',
  },
];

export default function LogHyroxOnStravaGuide() {
  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-36 text-slate-300 sm:px-8 sm:pt-44">
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        url={URL}
        image="/hybrid-tracker/card-05-stats.png"
        datePublished="2026-12-25"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://resiliento.app' },
          { name: 'Guides', url: 'https://resiliento.app/guides' },
          { name: 'Log HYROX on Strava', url: URL },
        ]}
      />
      <FAQJsonLd faqs={faqs} />

      <Link
        href="/guides"
        className="inline-flex items-center text-sm font-semibold text-brand hover:underline"
      >
        ← All training guides
      </Link>

      {/* Header */}
      <header className="mt-6 max-w-3xl">
        <div className="mb-6 h-px w-full bg-gradient-to-r from-brand/60 via-white/10 to-transparent" />
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
            Strava &amp; FIT Analysis
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-400">
            <GuideIcon name="chronograph" size={14} />
            5 min read · Updated Dec 25, 2026
          </span>
        </div>

        <h1 className="font-montserrat text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          How to Log HYROX on Strava (Hybrid Racing &amp; Split Cards)
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          Strava supports the <strong className="text-white">Hybrid Racing</strong> sport type with Race, Simulation, and Training tags — but Garmin auto-syncs still arrive without the right sport type or readable station splits. Here is the exact 2-minute workflow to fix both without hitting duplicate-upload errors.
        </p>

        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
          <a href="#workflow" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">4-Step Workflow</a>
          <a href="#hybrid-racing" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Hybrid Racing Setup</a>
          <a href="#garmin-export" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Garmin Export</a>
          <a href="#duplicates" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Avoid Duplicates</a>
          <a href="#cards" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Card Formats</a>
          <a href="#faq" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">FAQ</a>
        </nav>
      </header>

      {/* Infographic 1: 4-Step Visual Workflow */}
      <section id="workflow" className="mt-10 scroll-mt-28">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => (
            <div
              key={step.num}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand/70 via-brand/20 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-brand">{step.num}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand/25 bg-brand/10 text-brand">
                  <GuideIcon name={step.icon} size={17} />
                </span>
              </div>
              <h2 className="mt-3 font-montserrat text-base font-bold text-white">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-step Hybrid Racing setup */}
      <section id="hybrid-racing" className="mt-14 scroll-mt-28 grid items-center gap-8 rounded-2xl border border-white/10 bg-[#080c0b] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
            Step 1: Switch Strava Sport Type to “Hybrid Racing”
          </h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-slate-300 marker:text-brand">
            <li>Open the synced workout in the Strava mobile app or on web and tap <strong className="text-white">Edit Activity</strong>.</li>
            <li>Change <strong className="text-white">Sport Type</strong> from <em>Workout</em> or <em>Run</em> to <strong className="text-white">Hybrid Racing</strong>.</li>
            <li>Pick the matching tag: <strong className="text-white">Race</strong>, <strong className="text-white">Simulation</strong>, or <strong className="text-white">Training</strong>.</li>
            <li>Optionally paste your formatted station breakdown into the description so friends and coaches can read every run, station load, and Roxzone time immediately.</li>
          </ol>
          <p className="mt-5 text-sm text-slate-400">
            Official reference:{' '}
            <a
              href="https://support.strava.com/en-us/articles/18519573-how-do-i-log-a-hyrox-activity-with-the-hybrid-racing-sport-type"
              target="_blank"
              rel="noreferrer"
              className="text-brand underline underline-offset-4"
            >
              Strava Support — How to log a HYROX activity with Hybrid Racing ↗
            </a>
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <Image
            src="/hybrid-tracker/card-05-stats.png"
            alt="Post-race summary stats and Strava share card preview"
            width={540}
            height={720}
            className="w-full max-w-[230px] rounded-xl border border-white/10"
          />
        </div>
      </section>

      {/* Infographic 2: Mobile App vs Garmin Connect Web */}
      <section id="garmin-export" className="mt-14 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Where to find your original Garmin FIT file
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          This trips up almost everyone after their first race: Garmin’s mobile app does not export raw <code className="text-slate-200">.fit</code> files — only the web dashboard does.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-6">
            <div className="flex items-center gap-2.5 text-rose-300">
              <GuideIcon name="cross-node" size={19} />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">Garmin Connect Mobile App</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Shows laps and charts (rotate to landscape to inspect developer columns), <strong className="text-white">but has no “Export File” button</strong> for downloading the raw <code className="text-slate-200">.fit</code> / <code className="text-slate-200">.zip</code>.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6">
            <div className="flex items-center gap-2.5 text-emerald-300">
              <GuideIcon name="landscape-phone" size={20} />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">connect.garmin.com (Phone or Desktop Browser)</span>
            </div>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-200">
              <li>Open <code className="text-emerald-200">connect.garmin.com</code> in Safari, Chrome, or desktop browser.</li>
              <li>Open the HYROX workout and tap the <strong className="text-white">gear icon (top right)</strong>.</li>
              <li>Select <strong className="text-white">Export File</strong> — keep the downloaded <code className="text-emerald-200">.zip</code> as-is (no unzipping needed).</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Infographic 3: Avoid Duplicate Upload Error */}
      <section id="duplicates" className="mt-14 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          How to avoid the “Duplicate Activity” error in Strava
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-brand/25 bg-[#080c0b] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">Path A · Already synced from Garmin</p>
            <h3 className="mt-2 font-montserrat text-lg font-bold text-white">Edit the existing activity (do NOT re-upload)</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Most athletes have Garmin → Strava auto-sync enabled. Leave that synced entry intact, open Edit, switch to <strong className="text-white">Hybrid Racing</strong>, paste the title &amp; station summary from FIT Analyzer, and attach your downloaded PNG card as a photo.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#080c0b] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">Path B · Not synced yet</p>
            <h3 className="mt-2 font-montserrat text-lg font-bold text-white">Upload the original FIT manually</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Download the unchanged <code className="text-slate-200">.fit</code> file from FIT Analyzer, upload it at{' '}
              <a href="https://www.strava.com/upload/select" target="_blank" rel="noreferrer" className="text-brand underline underline-offset-4">
                strava.com/upload/select
              </a>
              , then switch Sport Type to <strong className="text-white">Hybrid Racing</strong> and attach the PNG card.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-100">
          <GuideIcon name="signal-warn" size={19} className="mt-0.5 text-amber-300" />
          <p>
            Manual uploads never alter your original Garmin FIT bytes. You always keep the full unmodified file, while your PNG card excludes GPS routes and raw heart-rate traces for cleaner sharing.
          </p>
        </div>
      </section>

      {/* Card Formats Strip + Direct Tool CTA */}
      <section id="cards" className="mt-14 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          3 share card formats generated locally in your browser
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cardFormats.map((fmt) => (
            <div key={fmt.name} className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-lg border border-[#FFED00]/30 bg-[#FFED00]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#FFED00]">
                    {fmt.ratio}
                  </span>
                  <h3 className="mt-4 font-montserrat text-lg font-bold text-white">{fmt.name}</h3>
                  <p className="mt-1 font-mono text-xs tabular-nums text-slate-400">{fmt.dims}</p>
                </div>
                <div aria-hidden="true" className={`shrink-0 rounded-md border p-1.5 ${fmt.frameClass}`}>
                  <div className="h-1.5 w-3/4 rounded-sm bg-[#FFED00]/75" />
                  <div className="mt-1.5 h-1 w-full rounded-sm bg-white/25" />
                  <div className="mt-1 h-1 w-5/6 rounded-sm bg-brand/60" />
                  <div className="mt-1 h-1 w-2/3 rounded-sm bg-white/20" />
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{fmt.best}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/10 via-[#040807] to-black p-7 sm:p-9">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brand">
            <GuideIcon name="local-shield" size={16} /> 100% browser-local · No signup · No file uploads
          </p>
          <h3 className="mt-3 font-montserrat text-2xl font-bold text-white">
            Generate your HYROX Strava card in 10 seconds
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Drop your Garmin Connect <code className="text-slate-200">.zip</code> or <code className="text-slate-200">.fit</code> file straight into the analyzer — or click <strong>Try sample HYROX race</strong> to preview all 3 card formats and the station report right now.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/tools/fit-analyzer"
              className="rounded-lg bg-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-brand-hover"
            >
              Open FIT Analyzer →
            </Link>
            <Link
              href="/waitlist?from=fit-analyzer"
              className="rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
            >
              Join Full App Waitlist →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-16 scroll-mt-28 border-t border-white/10 pt-12">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq, i) => (
            <div key={faq.question} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 font-mono text-xs font-bold text-brand">Q{i + 1}</span>
                <h3 className="font-montserrat text-base font-bold text-white">{faq.question}</h3>
              </div>
              <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="mt-14 border-t border-white/10 pt-10">
        <h2 className="font-montserrat text-xl font-bold text-white">Related guides &amp; tools</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link href="/guides/how-to-track-hyrox-on-garmin" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Before race day</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">Track HYROX on Garmin →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Native manual laps vs. custom workouts vs. dedicated Connect IQ tracking.</p>
          </Link>
          <Link href="/guides/hyrox-weights-and-pacing-chart" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Reference chart</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">Weights &amp; Pacing Splits →</h3>
            <p className="mt-1.5 text-sm text-slate-400">All 7 division weights and realistic 1:05 / 1:15 / 1:30 splits.</p>
          </Link>
          <Link href="/tools/hyrox-pace-calculator" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Interactive tool</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">HYROX Pace Calculator →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Plan your target finish time and matching Garmin run pace.</p>
          </Link>
        </div>
      </section>

      <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
        Resiliento is independent and is not affiliated with or endorsed by HYROX, Garmin, or Strava.
      </p>
    </article>
  );
}
