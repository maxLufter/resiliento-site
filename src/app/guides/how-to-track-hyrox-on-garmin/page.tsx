import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { GuideIcon } from '@/components/GuideIcons';
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/StructuredData';

const CONNECT_IQ_URL =
  'https://apps.garmin.com/apps/6a76f594-8546-411e-a4c7-fc59eef1606b';
const URL = 'https://resiliento.app/guides/how-to-track-hyrox-on-garmin';
const TITLE = 'How to Track HYROX on a Garmin Watch | Native Setup vs. App';
const DESCRIPTION =
  'Step-by-step guide to tracking a HYROX race on Garmin: native Cardio manual laps, Connect custom workouts, or a free Connect IQ app with weights, Roxzone and PM5 BLE.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guides/how-to-track-hyrox-on-garmin' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    publishedTime: '2026-12-25',
    images: ['/hybrid-tracker/hero-banner.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/hybrid-tracker/hero-banner.jpg'],
  },
};

const comparisonRows = [
  {
    feature: 'Setup time',
    native: '2 min on watch',
    workout: '10–15 min in Connect',
    app: '30 sec (one-time install)',
  },
  {
    feature: 'Named stations in Connect Laps',
    native: 'No (Lap 1, Lap 2…)',
    workout: 'Partial (step labels)',
    app: 'Yes (rotate phone landscape)',
  },
  {
    feature: 'Official division weights',
    native: 'No',
    workout: 'Manual text notes only',
    app: 'Auto (all 7 divisions)',
  },
  {
    feature: 'Roxzone transition tracking',
    native: 'Requires extra manual laps',
    workout: 'Clunky mid-race',
    app: 'Built-in + next-station preview',
  },
  {
    feature: 'Concept2 PM5 BLE telemetry',
    native: 'No',
    workout: 'No',
    app: 'Yes (watts, /500m, strokes)',
  },
  {
    feature: 'Risk of losing split order',
    native: 'High (one accidental press)',
    workout: 'Medium',
    app: 'Low (guided stage flow)',
  },
];

const preRaceChecklist = [
  {
    num: '01',
    title: 'Pick Indoor vs. Outdoor GPS',
    detail: 'Exhibition halls bounce GPS signals and can log 10–11 km for an 8 km race. Leave GPS OFF indoors unless you are rehearsing outside.',
  },
  {
    num: '02',
    title: 'Disable Auto-Pause & Auto-Lap',
    detail: 'On native profiles, Auto-Pause silently freezes your timer during slow Sled Push pushes and ruins your total race time.',
  },
  {
    num: '03',
    title: 'Select your division weights',
    detail: 'Set Singles or Doubles (Open/Pro) before race morning so your sled, carry, sandbag, and wall ball targets match race rules.',
  },
  {
    num: '04',
    title: 'Decide on Roxzone transitions',
    detail: 'Turn Roxzone ON if you want separate transition splits and a preview of the next station during each transfer.',
  },
  {
    num: '05',
    title: 'Configure touchscreen behavior',
    detail: 'On 5-button watches, enable race touch lock before Sled Pulls. On 2-button Venu models, keep touch on and use the lower-right LAP cue.',
  },
  {
    num: '06',
    title: 'Test one mock lap in warm-up',
    detail: 'Record a 60-second test in warm-up to verify your heart-rate strap, buzzer/vibration alert, and lap button feel.',
  },
];

const faqs = [
  {
    question: 'Does Garmin have a built-in HYROX activity profile?',
    answer:
      'No. Garmin watches do not include a native HYROX profile with 8 × 1 km runs, 8 official station loads, and Roxzone splits. Athletes either duplicate Cardio/Indoor Track for manual laps, build a custom interval workout, or install a dedicated Connect IQ watch app.',
  },
  {
    question: 'Why should I turn Auto-Pause OFF during a HYROX race?',
    answer:
      'Heavy sled pushes, sled pulls, and wall balls have minimal wrist movement and near-zero GPS displacement. Auto-Pause interprets those moments as a rest break and stops recording your clock, breaking both your total time and station splits.',
  },
  {
    question: 'Where do station names and weights appear in Garmin Connect?',
    answer:
      'When recording with a Connect IQ app that writes FIT developer fields (such as Resiliento: HYROX & Hybrid Tracker), open the saved activity in Garmin Connect mobile, tap the Laps tab, and rotate your phone to landscape to reveal the custom station name, weight, and PM5 columns.',
  },
];

export default function TrackHyroxOnGarminGuide() {
  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-36 text-slate-300 sm:px-8 sm:pt-44">
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        url={URL}
        image="/hybrid-tracker/hero-banner.jpg"
        datePublished="2026-12-25"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://resiliento.app' },
          { name: 'Guides', url: 'https://resiliento.app/guides' },
          { name: 'Track HYROX on Garmin', url: URL },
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
        <div className="mb-6 h-px w-full bg-gradient-to-r from-[#FFED00]/60 via-white/10 to-transparent" />
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#FFED00]/30 bg-[#FFED00]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FFED00]">
            Garmin &amp; Watch Setup
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-400">
            <GuideIcon name="chronograph" size={14} />
            6 min read · Updated Dec 25, 2026
          </span>
        </div>

        <h1 className="font-montserrat text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          How to Track a HYROX Race on a Garmin Watch
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          Garmin does not ship a native HYROX mode. You have three realistic options on race day: manual laps in a copied Cardio profile, a custom Garmin Connect workout, or a standalone Connect IQ app. Here is how each one actually behaves at 170+ BPM — with exact settings and zero fluff.
        </p>

        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
          <a href="#comparison" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">Comparison</a>
          <a href="#methods" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">3 Methods</a>
          <a href="#ergonomics" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">5-Button vs. Venu</a>
          <a href="#checklist" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">Start-Line Checklist</a>
          <a href="#faq" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">FAQ</a>
        </nav>
      </header>

      {/* Hero visual */}
      <figure className="mt-9 overflow-hidden rounded-2xl border border-[#FFED00]/25 bg-neutral-950">
        <Image
          src="/hybrid-tracker/hero-banner.jpg"
          alt="Resiliento: HYROX & Hybrid Tracker showing a live 1000m Row stage, dual timers, and heart-rate zone arc on a Garmin watch"
          width={1440}
          height={720}
          priority
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-white/10 px-5 py-3 text-xs text-slate-400">
          Live race-day telemetry requires dual timers (current stage + total elapsed), high-contrast typography, and predictable lap boundaries.
        </figcaption>
      </figure>

      {/* Quick TL;DR infographic */}
      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#080c0b] p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Zero downloads</p>
          <p className="mt-2 font-montserrat text-lg font-bold text-white">Native Manual Laps</p>
          <p className="mt-1.5 text-sm text-slate-400">Copy Cardio, turn Auto-Pause &amp; Auto-Lap OFF, press Lap manually at every transition.</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080c0b] p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Best for gym blocks</p>
          <p className="mt-2 font-montserrat text-lg font-bold text-white">Connect Custom Workout</p>
          <p className="mt-1.5 text-sm text-slate-400">Works well for 3×(1 km + station) intervals, awkward for 16+ stage race transitions.</p>
        </div>
        <div className="rounded-xl border border-[#FFED00]/30 bg-[#FFED00]/5 p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Best for race day</p>
          <p className="mt-2 font-montserrat text-lg font-bold text-white">Connect IQ HYROX App</p>
          <p className="mt-1.5 text-sm text-slate-300">Named stages, auto division weights, Roxzone lookahead, Concept2 PM5 BLE &amp; clean FIT laps.</p>
        </div>
      </section>

      {/* Comparison Matrix Infographic */}
      <section id="comparison" className="mt-14 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          3 ways to track HYROX on Garmin — side by side
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#080c0b]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <caption className="sr-only">Comparison of three Garmin HYROX tracking methods</caption>
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-300">
              <tr>
                <th scope="col" className="p-4 font-semibold">Capability</th>
                <th scope="col" className="p-4 font-semibold">Native Manual Lap</th>
                <th scope="col" className="p-4 font-semibold">Connect Workout</th>
                <th scope="col" className="bg-[#FFED00]/[0.05] p-4 font-semibold text-[#FFED00]">Dedicated IQ App</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-white/[0.02]">
                  <th scope="row" className="p-4 font-medium text-white">{row.feature}</th>
                  <td className="p-4 text-slate-400">{row.native}</td>
                  <td className="p-4 text-slate-400">{row.workout}</td>
                  <td className="bg-[#FFED00]/[0.03] p-4 font-medium text-slate-200">{row.app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Methods */}
      <section id="methods" className="mt-16 scroll-mt-28 space-y-12">
        {/* Method 1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080c0b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 font-mono text-xs font-bold text-white">01</span>
            <h2 className="font-montserrat text-2xl font-bold text-white">Method 1: Native Garmin manual laps (no extra apps)</h2>
          </div>
          <p className="mt-4 leading-relaxed text-slate-300">
            If you refuse to install third-party apps or are racing on an older model, duplicating the built-in Cardio profile is the cleanest zero-install route:
          </p>
          <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-slate-300 marker:text-brand">
            <li>On your watch: <strong className="text-white">Settings / Activities &amp; Apps → Add → Copy → Cardio</strong> (or <em>Indoor Track</em> for treadmill/track pacing). Rename it <code className="text-slate-200">HYROX</code>.</li>
            <li>Open the copied profile settings and set <strong className="text-white">Auto-Pause → OFF</strong>. Sled Push and Wall Balls trigger false pauses otherwise.</li>
            <li>Set <strong className="text-white">Auto-Lap → OFF</strong> so automatic 1 km alerts never collide with your manual station laps.</li>
            <li>For indoor venues, set <strong className="text-white">Satellites / GPS → OFF</strong> to stop indoor drift from corrupting pace and distance.</li>
            <li>Press <strong className="text-white">LAP</strong> every time you finish a run or complete a station.</li>
          </ol>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 text-sm text-amber-100">
            <GuideIcon name="signal-warn" size={19} className="mt-0.5 text-amber-300" />
            <p>
              <strong>Trade-off:</strong> Garmin Connect saves 16+ anonymous rows (<code className="text-amber-200">Lap 1</code>, <code className="text-amber-200">Lap 2</code>…). Double-tap a button once under fatigue and your entire run/station pairing shifts off by one.
            </p>
          </div>
        </div>

        {/* Method 2 */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 font-mono text-xs font-bold text-white">02</span>
            <h2 className="font-montserrat text-2xl font-bold text-white">Method 2: Garmin Connect custom workout</h2>
          </div>
          <p className="mt-4 leading-relaxed text-slate-300">
            In Garmin Connect (<strong className="text-white">Training &amp; Planning → Workouts → Create Workout</strong>), you can alternate 1 km run steps with open “Lap Button Press” recovery/other steps and sync them to your watch.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm">
              <p className="flex items-center gap-2 font-semibold text-emerald-300">
                <GuideIcon name="check-node" size={17} /> Where it works well
              </p>
              <p className="mt-2 text-slate-300">Short outdoor simulations like 3 × (1 km Run + 500 m Row) where GPS distance triggers cleanly.</p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm">
              <p className="flex items-center gap-2 font-semibold text-rose-300">
                <GuideIcon name="cross-node" size={17} /> Where it breaks down
              </p>
              <p className="mt-2 text-slate-300">Indoor halls (auto-distance steps drift wildly), no official weights, no Roxzone counter, and no Concept2 PM5 watts or /500 m pace.</p>
            </div>
          </div>
        </div>

        {/* Method 3 with real watch screenshots */}
        <div className="rounded-2xl border border-[#FFED00]/25 bg-[#080c0b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFED00]/40 bg-[#FFED00]/10 font-mono text-xs font-bold text-[#FFED00]">03</span>
            <h2 className="font-montserrat text-2xl font-bold text-white">Method 3: A dedicated Connect IQ HYROX app</h2>
          </div>
          <p className="mt-4 leading-relaxed text-slate-300">
            A purpose-built watch app replaces guesswork with a structured state machine: <strong className="text-white">Run → Roxzone → Station → Roxzone</strong>, with official loads and dual timers readable at a glance. Below is how it looks in practice using our free, offline-first <Link href="/hyrox-tracker" className="text-[#FFED00] underline underline-offset-4">Resiliento: HYROX &amp; Hybrid Tracker</Link> (67 Garmin watches, zero paywalls):
          </p>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <Image
                src="/hybrid-tracker/card-03-race.png"
                alt="Ready card showing Indoor GPS toggle, Warm up, Roxzone transitions, and Singles or Doubles division setup"
                width={540}
                height={720}
                className="h-auto w-full"
              />
              <figcaption className="p-3.5 text-xs leading-relaxed text-slate-400">
                <strong className="block text-white">1. Ready Setup</strong>
                Toggle Indoor GPS, Warm up, Roxzone splits, and Singles/Doubles weights right on the wrist.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <Image
                src="/hybrid-tracker/card-04-telemetry.png"
                alt="Live race view showing stage and total timers, heart-rate zone arc, and Concept2 PM5 BLE telemetry"
                width={540}
                height={720}
                className="h-auto w-full"
              />
              <figcaption className="p-3.5 text-xs leading-relaxed text-slate-400">
                <strong className="block text-white">2. Live Stage + PM5 BLE</strong>
                Dual timers, HR zone arc, optional Target Run Pace delta, and direct Concept2 SkiErg/RowErg watts.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <div className="flex aspect-[3/4] items-center justify-center bg-neutral-950 p-4">
                <Image
                  src="/hybrid-tracker/wall-balls.png"
                  alt="Wall Balls active screen showing 100 reps, 6 kg load, heart-rate arc, and 4 o'clock LAP cue"
                  width={454}
                  height={454}
                  className="h-auto w-full max-w-[240px] rounded-full border border-[#FFED00]/30"
                />
              </div>
              <figcaption className="p-3.5 text-xs leading-relaxed text-slate-400">
                <strong className="block text-white">3. 170+ BPM Legibility</strong>
                Exact target load (e.g., 100 reps · 6 kg) and a clear lower-right LAP cue when fatigued.
              </figcaption>
            </figure>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={CONNECT_IQ_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFED00] px-5 py-3 font-montserrat text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#f2e000]"
            >
              Install Free on Connect IQ
              <GuideIcon name="arrow-ne" size={15} />
            </a>
            <Link
              href="/hyrox-tracker"
              className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 text-xs font-semibold text-white transition hover:border-[#FFED00]/60 hover:text-[#FFED00]"
            >
              Full specs &amp; 67 watches →
            </Link>
          </div>
        </div>
      </section>

      {/* Infographic 2: 5-button vs 2-button watch ergonomics */}
      <section id="ergonomics" className="mt-16 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Touchscreen trap: 5-button vs. 2-button Garmin watches
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Sweat, chalk, and rope friction during Sled Pulls trigger phantom taps. Configure touch differently depending on your hardware:
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand via-brand/40 to-transparent" />
            <div className="flex items-center gap-3 text-brand">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/30 bg-brand/10">
                <GuideIcon name="watch-buttons" size={22} />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">5-Button Watches</span>
            </div>
            <h3 className="mt-3 font-montserrat text-lg font-bold text-white">Forerunner · Fenix · Epix · Enduro</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Enable <strong className="text-white">Lock touch in race</strong> in settings. Hardware UP/DOWN/START/LAP buttons handle everything safely — even with soaked hands or magnesium chalk on the screen.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FFED00] via-[#FFED00]/40 to-transparent" />
            <div className="flex items-center gap-3 text-[#FFED00]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFED00]/30 bg-[#FFED00]/10">
                <GuideIcon name="watch-touch" size={22} />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">2-Button Touchscreen Watches</span>
            </div>
            <h3 className="mt-3 font-montserrat text-lg font-bold text-white">Venu 2 / 3 / 4 · Venu X1 · Vivoactive</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Without dedicated UP/DOWN buttons, keep touchscreen active and rely on the dedicated <strong className="text-white">4 o’clock LAP cue</strong> — aligned directly with the lower-right physical button position for fast splits.
            </p>
          </div>
        </div>
      </section>

      {/* Infographic 3: 5-Minute Start-Line Checklist + Landscape Pro Tip */}
      <section id="checklist" className="mt-16 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          5-minute start-line checklist
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preRaceChecklist.map((item) => (
            <div key={item.num} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5">
              <span className="font-mono text-xs font-bold text-[#FFED00]">{item.num}</span>
              <h3 className="mt-2 font-montserrat text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid items-center gap-6 rounded-2xl border border-brand/25 bg-brand/5 p-6 sm:grid-cols-12 sm:p-8">
          <div className="sm:col-span-8">
            <div className="flex items-center gap-2.5 text-brand">
              <GuideIcon name="landscape-phone" size={20} />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">Pro Tip · Post-Race Review</span>
            </div>
            <h3 className="mt-2 font-montserrat text-xl font-bold text-white">
              Rotate your phone to landscape in Garmin Connect
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              In portrait mode, the Garmin Connect <strong className="text-white">Laps</strong> tab hides custom developer columns. Turn your phone sideways to see named stations, prescribed loads, and Concept2 PM5 watts/pace side by side — or drop the exported <code className="text-slate-200">.zip</code> into our free <Link href="/tools/fit-analyzer" className="text-brand underline underline-offset-4">FIT Workout Analyzer</Link> for a complete visual report and Strava share card.
            </p>
          </div>
          <div className="sm:col-span-4 flex justify-center">
            <Image
              src="/hybrid-tracker/card-05-stats.png"
              alt="Post-workout watch analytics summary and Garmin Connect laps overview"
              width={540}
              height={720}
              className="w-full max-w-[190px] rounded-xl border border-white/10"
            />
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
                <span className="shrink-0 font-mono text-xs font-bold text-[#FFED00]">Q{i + 1}</span>
                <h3 className="font-montserrat text-base font-bold text-white">{faq.question}</h3>
              </div>
              <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="mt-14 border-t border-white/10 pt-10">
        <h2 className="font-montserrat text-xl font-bold text-white">Continue your race setup</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link href="/tools/hyrox-pace-calculator" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Interactive tool</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">HYROX Pace Calculator →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Model your 8 × 1 km runs, 8 stations, and Garmin Target Run Pace.</p>
          </Link>
          <Link href="/guides/how-to-log-hyrox-on-strava" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Next guide</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">Post HYROX to Strava →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Set Hybrid Racing, avoid duplicate uploads, and generate a share card.</p>
          </Link>
          <Link href="/guides/hyrox-weights-and-pacing-chart" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Reference chart</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">Weights &amp; Pacing Splits →</h3>
            <p className="mt-1.5 text-sm text-slate-400">All 7 division weights plus 1:05, 1:15, and 1:30 benchmark splits.</p>
          </Link>
        </div>
      </section>

      {/* Subtle App Waitlist Bridge */}
      <section className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-brand/25 bg-gradient-to-r from-brand/10 via-[#040807] to-black p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand">
            <GuideIcon name="ai-core" size={15} /> Full Resiliento App · Closed Testing
          </p>
          <h2 className="mt-2 font-montserrat text-xl font-bold text-white">
            Train the weeks between HYROX races with an AI coach.
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            The Garmin watch app and web tools stay free. Join early access for unified run + strength + mobility planning.
          </p>
        </div>
        <Link
          href="/waitlist?from=hyrox-tracker"
          className="shrink-0 rounded-lg bg-brand px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-black transition hover:bg-brand-hover"
        >
          Join Early Access →
        </Link>
      </section>

      <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
        Resiliento is independent and is not affiliated with or endorsed by HYROX, Garmin, or Strava.
      </p>
    </article>
  );
}
