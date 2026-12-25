import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideIcon } from '@/components/GuideIcons';
import { StationIcon } from '@/components/StationIcon';
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/StructuredData';

const URL = 'https://resiliento.app/guides/hyrox-weights-and-pacing-chart';
const TITLE = 'HYROX Weights by Division & Realistic Pacing Splits Chart';
const DESCRIPTION =
  'Official HYROX station weights for all 7 Singles & Doubles divisions plus realistic 1:05, 1:15 and 1:30 pacing breakdowns across 8 × 1 km runs, 8 stations and Roxzone.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guides/hyrox-weights-and-pacing-chart' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    publishedTime: '2026-12-25',
    images: ['/hybrid-tracker/card-03-race.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/hybrid-tracker/card-03-race.png'],
  },
};

const weightRows = [
  { id: 1, name: 'SkiErg', target: '1,000 m', womenOpen: 'Bodyweight', openMiddle: 'Bodyweight', menPro: 'Bodyweight' },
  { id: 2, name: 'Sled Push', target: '50 m (4 × 12.5 m)', womenOpen: '102 kg*', openMiddle: '152 kg*', menPro: '202 kg*' },
  { id: 3, name: 'Sled Pull', target: '50 m (4 × 12.5 m)', womenOpen: '78 kg*', openMiddle: '103 kg*', menPro: '153 kg*' },
  { id: 4, name: 'Burpee Broad Jump', target: '80 m', womenOpen: 'Bodyweight', openMiddle: 'Bodyweight', menPro: 'Bodyweight' },
  { id: 5, name: 'RowErg', target: '1,000 m', womenOpen: 'Bodyweight', openMiddle: 'Bodyweight', menPro: 'Bodyweight' },
  { id: 6, name: 'Farmers Carry', target: '200 m', womenOpen: '2 × 16 kg', openMiddle: '2 × 24 kg', menPro: '2 × 32 kg' },
  { id: 7, name: 'Sandbag Lunges', target: '100 m', womenOpen: '10 kg', openMiddle: '20 kg', menPro: '30 kg' },
  { id: 8, name: 'Wall Balls', target: '100 reps', womenOpen: '4 kg · 2.70 m', openMiddle: '6 kg · 3.00 / 2.70 m†', menPro: '9 kg · 3.00 m' },
];

const timeShareProfiles = [
  {
    label: 'First Race (~1:30)',
    finish: '1:31:45',
    runTime: '46:00',
    runPace: '5:45/km',
    runPct: 50,
    stationTime: '36:15',
    stationPct: 40,
    roxTime: '9:30',
    roxPct: 10,
    garminPace: '5:45/km',
  },
  {
    label: 'Intermediate (~1:15)',
    finish: '1:15:10',
    runTime: '38:00',
    runPace: '4:45/km',
    runPct: 51,
    stationTime: '29:40',
    stationPct: 39,
    roxTime: '7:30',
    roxPct: 10,
    garminPace: '4:45/km',
  },
  {
    label: 'Competitive (~1:05)',
    finish: '1:04:20',
    runTime: '32:40',
    runPace: '4:05/km',
    runPct: 51,
    stationTime: '26:10',
    stationPct: 41,
    roxTime: '5:30',
    roxPct: 9,
    garminPace: '4:00/km',
  },
];

const stationSplits = [
  { id: 1, name: 'SkiErg (1,000 m)', first: '5:00', mid: '4:15', fast: '3:50' },
  { id: 2, name: 'Sled Push (50 m)', first: '3:30', mid: '2:45', fast: '2:25' },
  { id: 3, name: 'Sled Pull (50 m)', first: '4:15', mid: '3:30', fast: '3:00' },
  { id: 4, name: 'Burpee Broad Jump (80 m)', first: '5:00', mid: '4:00', fast: '3:30' },
  { id: 5, name: 'RowErg (1,000 m)', first: '5:00', mid: '4:20', fast: '4:00' },
  { id: 6, name: 'Farmers Carry (200 m)', first: '2:30', mid: '2:00', fast: '1:40' },
  { id: 7, name: 'Sandbag Lunges (100 m)', first: '5:00', mid: '4:00', fast: '3:30' },
  { id: 8, name: 'Wall Balls (100 reps)', first: '6:00', mid: '4:50', fast: '4:15' },
];

const pacingRules = [
  {
    num: '01',
    title: 'Avoid the Run 1 Trap',
    body: 'On fresh legs, Run 1 feels deceptively easy. Going 10–15 s/km faster than your race target spikes lactate before Sled Push and hurts Runs 4–8. Aim to open slightly controlled.',
  },
  {
    num: '02',
    title: 'Plan for Compromised Running',
    body: 'Your HYROX 1 km average is not your standalone 10K pace. Heavy quads after Sled Push, Burpee Broad Jumps, and Sandbag Lunges slow mid-race laps. Use your expected compromised average.',
  },
  {
    num: '03',
    title: 'Respect the Roxzone Tax',
    body: 'Across 15 transitions between runs and stations, walking slowly or pausing for water quietly adds 5–10 minutes. A steady, relaxed jog through the Roxzone often saves 2–4 minutes without extra redlining.',
  },
  {
    num: '04',
    title: 'Break Wall Balls Early',
    body: 'Unless unbroken 100s are trained specifically under fatigue, controlled sets (e.g., 4 × 25 or 5 × 20 with 5–10 sec breaths) usually finish faster than hitting failure at rep 38.',
  },
];

const faqs = [
  {
    question: 'Do official HYROX sled weights include the sled itself?',
    answer:
      'Yes. Official listed weights (102 kg Women Open, 152 kg Men Open / Women Pro, 202 kg Men Pro for Sled Push; 78 / 103 / 153 kg for Sled Pull) include the weight of the sled plus the added plates. Always verify current event rulebooks if racing a new season.',
  },
  {
    question: 'What weights and target heights apply in Mixed Doubles?',
    answer:
      'Mixed Doubles uses Men Open weights across all stations (152 kg push, 103 kg pull, 2 × 24 kg carry, 20 kg sandbag, 6 kg wall ball). For Wall Balls, women throw to the 2.70 m target and men throw to the 3.00 m target.',
  },
  {
    question: 'How much of a HYROX race is running vs. stations?',
    answer:
      'In most finishes between 1:05 and 1:35, running represents roughly 50–51% of total race time, stations represent 39–41%, and Roxzone transitions account for about 9–10%. That is why pacing the 8 × 1 km legs evenly moves the finish clock most reliably.',
  },
];

export default function HyroxWeightsAndPacingGuide() {
  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-36 text-slate-300 sm:px-8 sm:pt-44">
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        url={URL}
        image="/hybrid-tracker/card-03-race.png"
        datePublished="2026-12-25"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://resiliento.app' },
          { name: 'Guides', url: 'https://resiliento.app/guides' },
          { name: 'HYROX Weights & Pacing Chart', url: URL },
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
            Race Pacing &amp; Rules
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-400">
            <GuideIcon name="chronograph" size={14} />
            6 min read · Updated Dec 25, 2026
          </span>
        </div>

        <h1 className="font-montserrat text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          HYROX Weights by Division &amp; Realistic Pacing Splits Chart
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          Bookmark this sheet before race week: official station weights for all 7 Singles and Doubles divisions, exact time-share breakdowns for ~1:30, ~1:15, and ~1:05 finishes, and station-by-station targets synced directly with our free pace calculator and Garmin watch app.
        </p>

        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
          <a href="#weights" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">Division Weights</a>
          <a href="#time-share" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">Time Share Visual</a>
          <a href="#splits" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">Station Splits</a>
          <a href="#rules" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">4 Pacing Rules</a>
          <a href="#faq" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-[#FFED00]/50 hover:text-[#FFED00]">FAQ</a>
        </nav>
      </header>

      {/* Format Summary Cards */}
      <section className="mt-9 grid gap-4 sm:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5">
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#5CC8FF]" />
          <p className="font-mono text-xs uppercase tracking-wider text-[#5CC8FF]">Running · ~50%</p>
          <p className="mt-1 font-montserrat text-2xl font-bold tabular-nums text-white">8 × 1 km</p>
          <p className="mt-1 text-xs text-slate-400">Alternated before every station — always compromised after Run 1.</p>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5">
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#FFED00]" />
          <p className="font-mono text-xs uppercase tracking-wider text-[#FFED00]">Stations · ~40%</p>
          <p className="mt-1 font-montserrat text-2xl font-bold tabular-nums text-white">8 Functional</p>
          <p className="mt-1 text-xs text-slate-400">Identical distances/reps across all divisions; weights vary.</p>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5">
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#4ADE80]" />
          <p className="font-mono text-xs uppercase tracking-wider text-[#4ADE80]">Roxzone · ~10%</p>
          <p className="mt-1 font-montserrat text-2xl font-bold tabular-nums text-white">15 Transitions</p>
          <p className="mt-1 text-xs text-slate-400">The quietest 5–10 minutes on the race clock for most age-groupers.</p>
        </div>
      </section>

      {/* Infographic 1: Official Weights Matrix */}
      <section id="weights" className="mt-14 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Official HYROX station weights by division
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#080c0b]">
          <table className="w-full min-w-[660px] text-left text-sm">
            <caption className="sr-only">Official HYROX station weights for Singles and Doubles divisions</caption>
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-300">
              <tr>
                <th scope="col" className="p-4 font-semibold">Station &amp; Target</th>
                <th scope="col" className="p-4 font-semibold">Women Open /<br />W. Doubles</th>
                <th scope="col" className="p-4 font-semibold text-[#FFED00]">Men Open / W. Pro /<br />M. Doubles / Mixed</th>
                <th scope="col" className="p-4 font-semibold">Men Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {weightRows.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-white/[0.02]">
                  <th scope="row" className="p-4">
                    <div className="flex items-center gap-3">
                      <StationIcon station={row.id} size={22} className="shrink-0 text-[#FFED00]" />
                      <div>
                        <p className="font-semibold text-white">{row.id}. {row.name}</p>
                        <p className="text-xs font-normal text-slate-400">{row.target}</p>
                      </div>
                    </div>
                  </th>
                  <td className="p-4 font-mono tabular-nums text-slate-200">{row.womenOpen}</td>
                  <td className="p-4 font-mono font-semibold tabular-nums text-white">{row.openMiddle}</td>
                  <td className="p-4 font-mono tabular-nums text-slate-200">{row.menPro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 space-y-1 text-xs leading-relaxed text-slate-400">
          <p>* Sled Push and Sled Pull weights include the weight of the sled itself.</p>
          <p>† Wall Balls target heights: 2.70 m for Women Open, Women Doubles, Women Pro, and women in Mixed Doubles; 3.00 m for Men Open, Men Doubles, Men Pro, and men in Mixed Doubles. Check your specific event rulebook before race day.</p>
        </div>
      </section>

      {/* Infographic 2: Visual Stacked Time-Distribution Bars */}
      <section id="time-share" className="mt-16 scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
              Where the race clock actually goes
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Illustrative breakdowns matching the 3 presets in our HYROX Pace Calculator (sums may differ by 1% due to rounding).
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#5CC8FF]" />8 × 1 km Runs</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#FFED00]" />8 Stations</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#4ADE80]" />Roxzone</span>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {timeShareProfiles.map((p) => (
            <div key={p.label} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-montserrat text-lg font-bold text-white">{p.label}</h3>
                <p className="font-mono text-3xl font-bold tabular-nums text-white">{p.finish}</p>
              </div>
              <div
                className="mt-4 flex h-5 overflow-hidden rounded-full bg-white/5"
                role="img"
                aria-label={`${p.label}: Runs ${p.runTime} (${p.runPct}%), Stations ${p.stationTime} (${p.stationPct}%), Roxzone ${p.roxTime} (${p.roxPct}%)`}
              >
                <div style={{ width: `${p.runPct}%`, background: '#5CC8FF' }} />
                <div style={{ width: `${p.stationPct}%`, background: '#FFED00' }} />
                <div style={{ width: `${p.roxPct}%`, background: '#4ADE80' }} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 sm:text-sm">
                <div>
                  <span className="block text-slate-400">Runs ({p.runPct}%)</span>
                  <span className="font-mono font-semibold text-[#5CC8FF]">{p.runTime} · {p.runPace}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Stations ({p.stationPct}%)</span>
                  <span className="font-mono font-semibold text-[#FFED00]">{p.stationTime}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Roxzone ({p.roxPct}%)</span>
                  <span className="font-mono font-semibold text-[#4ADE80]">{p.roxTime}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Garmin pace setting</span>
                  <span className="font-mono font-semibold text-white">{p.garminPace}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Infographic 3: Station-by-Station Splits Table */}
      <section id="splits" className="mt-16 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Benchmark station-by-station splits
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#080c0b]">
          <table className="w-full min-w-[540px] text-left text-sm">
            <caption className="sr-only">Benchmark HYROX station splits for 1:31:45, 1:15:10 and 1:04:20 finishes</caption>
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-300">
              <tr>
                <th scope="col" className="p-4 font-semibold">Segment</th>
                <th scope="col" className="p-4 font-semibold">First Race (1:31:45)</th>
                <th scope="col" className="p-4 font-semibold text-[#FFED00]">Sub-1:15 (1:15:10)</th>
                <th scope="col" className="p-4 font-semibold">Sub-1:05 (1:04:20)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="bg-white/[0.02]">
                <th scope="row" className="p-4 font-semibold text-[#5CC8FF]">8 × 1 km Runs (total)</th>
                <td className="p-4 font-mono text-white">46:00 <span className="text-xs text-slate-400">(5:45/km)</span></td>
                <td className="p-4 font-mono font-semibold text-white">38:00 <span className="text-xs text-slate-400">(4:45/km)</span></td>
                <td className="p-4 font-mono text-white">32:40 <span className="text-xs text-slate-400">(4:05/km)</span></td>
              </tr>
              {stationSplits.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-white/[0.02]">
                  <th scope="row" className="p-4 font-medium text-white">
                    <div className="flex items-center gap-3">
                      <StationIcon station={row.id} size={20} className="shrink-0 text-[#FFED00]" />
                      <span>{row.name}</span>
                    </div>
                  </th>
                  <td className="p-4 font-mono tabular-nums text-slate-300">{row.first}</td>
                  <td className="p-4 font-mono font-semibold tabular-nums text-white">{row.mid}</td>
                  <td className="p-4 font-mono tabular-nums text-slate-300">{row.fast}</td>
                </tr>
              ))}
              <tr className="bg-white/[0.02]">
                <th scope="row" className="p-4 font-semibold text-[#4ADE80]">Total Roxzone (15 transits)</th>
                <td className="p-4 font-mono text-white">9:30</td>
                <td className="p-4 font-mono font-semibold text-white">7:30</td>
                <td className="p-4 font-mono text-white">5:30</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 flex items-start gap-2 text-xs text-slate-400">
          <GuideIcon name="info-node" size={14} className="mt-0.5 text-slate-400" />
          <span>These are planning benchmarks, not universal splits — venue Roxzone lengths and turf friction vary between events. Customize every line in the interactive calculator below.</span>
        </p>
      </section>

      {/* 4 Pacing Rules */}
      <section id="rules" className="mt-16 scroll-mt-28">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          4 pacing rules that protect your second half
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {pacingRules.map((rule) => (
            <div key={rule.num} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
              <span className="font-mono text-xs font-bold text-[#FFED00]">{rule.num}</span>
              <h3 className="mt-2 font-montserrat text-lg font-bold text-white">{rule.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{rule.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Interactive Tool CTA */}
      <section className="mt-14 rounded-2xl border border-[#FFED00]/30 bg-gradient-to-br from-[#FFED00]/10 via-[#080a07] to-black p-7 sm:p-9">
        <p className="font-mono text-xs uppercase tracking-widest text-[#FFED00]">Interactive Calculator · Free</p>
        <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Build your exact splits &amp; copy them for race morning
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Load one of these three presets inside the HYROX Pace Calculator, tweak your strongest and weakest stations, and grab the rounded 15-second Target Run Pace for your Garmin watch.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tools/hyrox-pace-calculator"
            className="rounded-lg bg-[#FFED00] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[#f2e000]"
          >
            Open HYROX Pace Calculator →
          </Link>
          <Link
            href="/waitlist?from=hyrox-pace-calculator"
            className="rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
          >
            Join Full App Waitlist →
          </Link>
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
        <h2 className="font-montserrat text-xl font-bold text-white">Next steps</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link href="/guides/how-to-track-hyrox-on-garmin" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Watch setup</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">Track HYROX on Garmin →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Native manual laps vs. dedicated Connect IQ app.</p>
          </Link>
          <Link href="/tools/hybrid-split-builder" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Weekly template</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">Hybrid Split Builder →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Organize your weekly runs and strength sessions cleanly.</p>
          </Link>
          <Link href="/guides/how-to-log-hyrox-on-strava" className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Post-race</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">Log HYROX on Strava →</h3>
            <p className="mt-1.5 text-sm text-slate-400">Switch to Hybrid Racing and export your split card.</p>
          </Link>
        </div>
      </section>

      <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
        Resiliento is independent and is not affiliated with or endorsed by HYROX, Garmin, or Strava.
      </p>
    </article>
  );
}
