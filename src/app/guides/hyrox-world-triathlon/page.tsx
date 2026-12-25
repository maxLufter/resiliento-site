import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { GuideIcon, type GuideIconName } from '@/components/GuideIcons';
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/StructuredData';

const URL = 'https://resiliento.app/guides/hyrox-world-triathlon';
const TITLE = 'HYROX & World Triathlon: The Olympic Pathway & Hybrid Crossover';
const DESCRIPTION =
  'What the World Triathlon and HYROX partnership means for future Olympic ambitions, the Ultimate/Fast/Ultra formats, and why pro triathletes and marathoners are crossing into hybrid racing.';
const HERO_IMAGE = '/media/brand/hero-4sport.jpg';
const SEASON_IMAGE = '/screenshots/app/season-desktop.png';
const ANNOUNCEMENT_URL =
  'https://triathlon.org/news/world-triathlon-and-hyrox-join-forces-in-landmark-partnership-to-globalise-hybrid-racing';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guides/hyrox-world-triathlon' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    publishedTime: '2026-11-04',
    modifiedTime: '2026-12-25',
    images: [HERO_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

const governancePillars: Array<{
  eyebrow: string;
  title: string;
  badge: string;
  accent: string;
  stripe: string;
  icon: GuideIconName;
  points: string[];
}> = [
  {
    eyebrow: 'World Triathlon',
    title: 'National Federations & Age-Group Scope',
    badge: 'Governing Body',
    accent: 'text-[#5CC8FF] border-[#5CC8FF]/30 bg-[#5CC8FF]/10',
    stripe: 'bg-gradient-to-r from-[#5CC8FF] via-[#5CC8FF]/40 to-transparent',
    icon: 'federation',
    points: [
      'Brings Hybrid Racing formally inside the World Triathlon multi-sport family.',
      'National Federations can sanction events across all three formats: Fast, Ultimate, and Ultra.',
      'Authorizes federation-run Age Group National Championships under unified rules.',
    ],
  },
  {
    eyebrow: 'HYROX',
    title: 'Elite Championship Operator',
    badge: 'Commercial & Elite',
    accent: 'text-[#FFED00] border-[#FFED00]/30 bg-[#FFED00]/10',
    stripe: 'bg-gradient-to-r from-[#FFED00] via-[#FFED00]/40 to-transparent',
    icon: 'championship',
    points: [
      'Exclusive operator of official elite World, Continental, and National Championships for Ultimate.',
      'Owns the recognizable indoor 8 × 1 km + 8-station broadcast format and global tour.',
      'Standardizes equipment specs, sled turf friction, and judging across major venues.',
    ],
  },
  {
    eyebrow: 'Olympic & Paralympic Ambition',
    title: 'Pathway Opened — Not Confirmed',
    badge: 'Term Sheet · Oct 28, 2026',
    accent: 'text-brand border-brand/30 bg-brand/10',
    stripe: 'bg-gradient-to-r from-brand via-brand/40 to-transparent',
    icon: 'olympic-gate',
    points: [
      'Joining an existing International Federation gives hybrid racing a credible governance door.',
      'The October 2026 announcement is a signed term sheet; a detailed agreement is still pending.',
      'Olympic or Paralympic Games inclusion remains a long-term goal, not a scheduled debut.',
    ],
  },
];

const keyFacts = [
  { label: 'Announcement', value: 'Oct 28, 2026', accent: 'text-white' },
  { label: 'Legal Status', value: 'Signed Term Sheet', accent: 'text-brand' },
  { label: 'Sanctioned Formats', value: 'Fast · Ultimate · Ultra', accent: 'text-[#FFED00]' },
  { label: 'Olympic Status', value: 'Ambition · Not Confirmed', accent: 'text-slate-200' },
];

const hybridFormats = [
  {
    name: 'Fast',
    tag: 'Short & High-Intensity',
    accent: 'border-[#5CC8FF]/30',
    stripe: 'bg-gradient-to-r from-[#5CC8FF] via-[#5CC8FF]/40 to-transparent',
    tagColor: 'text-[#5CC8FF]',
    profileLeft: 'Intensity-leaning',
    profileRight: 'Endurance',
    intensityClass: 'w-2/3 bg-[#5CC8FF]',
    enduranceClass: 'w-1/3 bg-white/15',
    summary:
      'Compressed hybrid format designed for sharper anaerobic bursts, quicker arena turnover, and shorter broadcast windows.',
    suits: 'Sprint/short-course athletes, CrossFit converts, and spectators who want head-to-head sprint pacing.',
    load: 'High glycolytic demand · Shorter recovery cost',
  },
  {
    name: 'Ultimate',
    tag: 'The Standard HYROX Format',
    accent: 'border-[#FFED00]/45',
    stripe: 'bg-gradient-to-r from-[#FFED00] via-[#FFED00]/45 to-transparent',
    tagColor: 'text-[#FFED00]',
    profileLeft: 'Balanced',
    profileRight: 'Strength + Engine',
    intensityClass: 'w-1/2 bg-[#FFED00]',
    enduranceClass: 'w-1/2 bg-brand/60',
    summary:
      'The flagship 8 × 1 km run plus 8 functional stations format — SkiErg, Sled Push, Sled Pull, Burpee Broad Jumps, RowErg, Farmers Carry, Sandbag Lunges, and Wall Balls.',
    suits: 'Sub-2:25 marathoners, 70.3 triathletes, and well-rounded hybrid racers chasing consistent 1 km splits.',
    load: 'Aerobic durability + heavy strength under fatigue',
  },
  {
    name: 'Ultra',
    tag: 'Extended Endurance',
    accent: 'border-brand/35',
    stripe: 'bg-gradient-to-r from-brand via-brand/40 to-transparent',
    tagColor: 'text-brand',
    profileLeft: 'Intensity',
    profileRight: 'Endurance-leaning',
    intensityClass: 'w-1/3 bg-white/15',
    enduranceClass: 'w-2/3 bg-brand',
    summary:
      'Longer hybrid format shifting the balance further toward sustained pacing, fueling discipline, and multi-hour muscular resilience.',
    suits: 'Ironman-distance triathletes, ultra runners, and endurance engines who get stronger as races lengthen.',
    load: 'Glycogen management · Low-end aerobic floor',
  },
];

const crossoverAthletes = [
  {
    name: 'Tanja Stroschneider',
    background: 'Pro Triathlete → HYROX Elite 15',
    note: 'After years on the World Triathlon circuit — missing Paris Olympic selection by one spot — Stroschneider moved into Elite 15 racing. Heavy strength work became a fix for asymmetries built up through high swim-bike-run mileage.',
  },
  {
    name: 'Jake Dearden',
    background: '2:22 Marathoner → HYROX Pro Podiums',
    note: 'Dearden paired marathon-caliber running economy with the leg strength required to move Pro sleds and hold pace through 100 Wall Balls, turning “free speed” on the 8 × 1 km legs into podium finishes.',
  },
  {
    name: 'Matt Russell & Amy Bevilacqua',
    background: 'Former Ironman Pros → Hybrid Racing',
    note: 'Long-course triathletes already understand sustained threshold pacing, heart-rate drift, and mid-race fueling. HYROX gives that endurance base a shorter race block with less road-volume monotony.',
  },
];

const physiologicalPros = [
  {
    title: 'Controlled 1 km laps around threshold',
    detail: 'Runners and triathletes treat each 1 km leg as steady aerobic work instead of redlining Run 1, keeping heart-rate drift manageable over 55–75 minutes.',
  },
  {
    title: 'Direct erg transfer from swim & bike',
    detail: 'Swimmers already carry upper-body pulling stamina for the 1,000 m SkiErg; cyclists transfer hip-drive durability straight into the 1,000 m RowErg.',
  },
  {
    title: 'Proven pacing and fueling discipline',
    detail: 'Athletes used to racing 70.3s or marathons know how to read perceived effort, manage nerves in the starting chute, and arrive topped off with glycogen.',
  },
  {
    title: 'Lower total injury friction vs. marathon blocks',
    detail: 'Splitting a race week between ergs, sleds, and running gives durable engines a hard training stimulus with fewer pounding 100 km asphalt weeks.',
  },
];

const physiologicalWalls = [
  {
    title: 'Heavy external sled loads (152–202 kg)',
    detail: 'In Men Open / Women Pro (152 kg push, 103 kg pull incl. sled) and Men Pro (202 kg push, 153 kg pull), body mass and raw force output matter far more than VO2max.',
  },
  {
    title: 'Grip, carry & eccentric quad damage',
    detail: '200 m Farmers Carry (up to 2 × 32 kg) and 100 m Sandbag Lunges (up to 30 kg) punish forearms and quads in ways flat road running never replicates.',
  },
  {
    title: 'Compromised running straight off sleds',
    detail: 'Running 1 km at race pace when your legs feel like wet concrete after Sled Push or Burpee Broad Jumps breaks biomechanics and spikes lactate fast.',
  },
  {
    title: '100 Wall Balls under peak fatigue',
    detail: 'Front-rack fatigue, deep squat mobility, and accurate targets (2.70 m / 3.00 m) decide tight finishes — blowing up at rep 38 turns a fast race into a crawl.',
  },
];

const playbooks = [
  {
    eyebrow: 'Path 01',
    title: 'Triathlete → HYROX',
    accent: 'text-[#5CC8FF]',
    steps: [
      'Keep two steady aerobic bike/swim sessions as low-impact engine maintenance, not extra hard intervals.',
      'Add two heavy lower-body and grip blocks per week — sled push/pull progressions, carries, and split-squat work.',
      'Replace one brick run with a compromised run session (e.g., sled or burpees straight into 1 km race-pace reps).',
    ],
    links: [
      { label: 'HYROX Pace Calculator', href: '/tools/hyrox-pace-calculator' },
      { label: 'Division Weights Chart', href: '/guides/hyrox-weights-and-pacing-chart' },
    ],
  },
  {
    eyebrow: 'Path 02',
    title: 'Runner / Marathoner → HYROX',
    accent: 'text-[#FFED00]',
    steps: [
      'Trim peak road mileage slightly to recover from lifting; your run engine is already ahead of your sled output.',
      'Train sleds and lunges twice weekly with strict technique so you stay upright and preserve stride mechanics.',
      'Rehearse 100 Wall Balls under an elevated heart rate — controlled sets beat hitting muscular failure early.',
    ],
    links: [
      { label: 'Hybrid Split Builder', href: '/tools/hybrid-split-builder' },
      { label: 'LTHR Zones Calculator', href: '/tools/hr-zones-calculator' },
    ],
  },
  {
    eyebrow: 'Path 03',
    title: 'HYROX → Triathlon / Ultra',
    accent: 'text-brand',
    steps: [
      'Shift strength to maintenance (1–2 crisp sessions) once swim frequency and long weekend bike rides ramp up.',
      'Build swim technique early — raw upper-body power from SkiErg does not automatically buy water efficiency.',
      'Practice race fueling before taper; longer events punish skipping carbs and sodium more than 60-minute arenas.',
    ],
    links: [
      { label: 'Triathlon Pace Predictor', href: '/tools/triathlon-pace-predictor' },
      { label: 'Race Nutrition Calculator', href: '/tools/race-nutrition-calculator' },
    ],
  },
];

const faqs = [
  {
    question: 'Is HYROX officially an Olympic sport now?',
    answer:
      'No. The October 28, 2026 announcement between World Triathlon and HYROX is a signed term sheet for a strategic partnership, with a detailed agreement still to follow. Placing Hybrid Racing under an established International Federation builds a credible governance path toward future Olympic and Paralympic consideration, not a confirmed Games entry.',
  },
  {
    question: 'Why do fast marathoners still struggle on HYROX sleds and Wall Balls?',
    answer:
      'Marathon speed rewards light body mass and economical horizontal stride mechanics. HYROX adds heavy external loads — up to 202 kg Sled Push, 153 kg Sled Pull (including sled), 2 × 32 kg Farmers Carry, and 30 kg Sandbag Lunges in Men Pro — followed immediately by compromised running and 100 Wall Balls. Without dedicated strength and brick-style station conditioning, fast runners give back minutes after Run 2.',
  },
  {
    question: 'Can you train for a 70.3 triathlon and a HYROX race in the same season?',
    answer:
      'Yes, if you sequence priorities across blocks rather than trying to peak both simultaneously. Many hybrid athletes run a strength-heavy HYROX block in winter/spring while keeping swim/bike aerobic volume modest, then transition to higher swim/bike specificity and maintenance strength for a summer 70.3 or marathon.',
  },
];

export default function HybridRacingGuide() {
  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-36 text-slate-300 sm:px-8 sm:pt-44">
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        url={URL}
        image={HERO_IMAGE}
        datePublished="2026-11-04"
        dateModified="2026-12-25"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://resiliento.app' },
          { name: 'Guides', url: 'https://resiliento.app/guides' },
          { name: 'HYROX & World Triathlon', url: URL },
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
            Hybrid Racing · Governance &amp; Training
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-400">
            <GuideIcon name="chronograph" size={14} />
            7 min read · Updated Dec 25, 2026
          </span>
        </div>

        <h1 className="font-montserrat text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          HYROX &amp; World Triathlon: The Olympic Pathway &amp; Hybrid Crossover
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          On October 28, 2026, World Triathlon and HYROX signed a term sheet that formally brings Hybrid Racing under an Olympic International Federation. Beyond the headlines, it spotlights a shift already happening on start lines: pro triathletes and fast marathoners crossing over into heavy-load functional racing. Here is what actually changed, what is still only an ambition, and how to train when your season lives between endurance and strength.
        </p>

        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
          <a href="#governance" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Governance &amp; Olympics</a>
          <a href="#formats" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">3 Formats</a>
          <a href="#crossover" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Why Pros Cross Over</a>
          <a href="#physiology" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Strength vs. Engine</a>
          <a href="#playbook" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">Training Playbook</a>
          <a href="#faq" className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 transition hover:border-brand/50 hover:text-brand">FAQ</a>
        </nav>
      </header>

      {/* Hero Visual */}
      <figure className="mt-9 overflow-hidden rounded-2xl border border-white/10 bg-[#070a09]">
        <Image
          src={HERO_IMAGE}
          alt="Multi-sport athletes training across swimming, cycling, running, and strength conditioning"
          width={1672}
          height={941}
          priority
          className="h-auto w-full object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 text-xs text-slate-400">
          <span>Hybrid racing sits squarely where endurance physiology meets heavy external loads.</span>
          <a
            href={ANNOUNCEMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
          >
            Official World Triathlon release
            <GuideIcon name="arrow-ne" size={13} />
          </a>
        </figcaption>
      </figure>

      {/* Key Facts Telemetry Strip */}
      <section aria-label="Partnership key facts" className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
        {keyFacts.map((fact) => (
          <div key={fact.label} className="bg-gradient-to-b from-white/[0.03] to-[#070a09] px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {fact.label}
            </p>
            <p className={`mt-1.5 font-montserrat text-sm font-bold sm:text-[15px] ${fact.accent}`}>
              {fact.value}
            </p>
          </div>
        ))}
      </section>

      {/* Infographic 1: Governance & Olympic Pathway */}
      <section id="governance" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">01 · Governance Split</p>
          <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
            What the term sheet actually does — and what it doesn’t
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Getting a discipline onto the Olympic program requires an International Federation recognized by the IOC. Rather than spending a decade building a standalone federation from scratch, HYROX plugged into World Triathlon — splitting responsibilities cleanly between commercial elite racing and national federation governance.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {governancePillars.map((pillar) => (
            <div
              key={pillar.eyebrow}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6"
            >
              <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${pillar.stripe}`} />
              <div className="flex items-start justify-between gap-3">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}>
                  <GuideIcon name={pillar.icon} size={20} />
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                  {pillar.badge}
                </span>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {pillar.eyebrow}
              </p>
              <h3 className="mt-1 font-montserrat text-lg font-bold text-white">{pillar.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <GuideIcon name="chronograph" size={18} className="mt-0.5 text-brand" />
            <p>
              <strong className="text-white">Reality check:</strong> A signed term sheet is step one. A binding final agreement, international anti-doping alignment, and national federation calendars come before any IOC program vote.
            </p>
          </div>
          <a
            href={ANNOUNCEMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand hover:underline"
          >
            Read Oct 28, 2026 release
            <GuideIcon name="arrow-ne" size={14} />
          </a>
        </div>
      </section>

      {/* Infographic 2: 3 Sanctioned Formats */}
      <section id="formats" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FFED00]">02 · Sanctioned Formats</p>
          <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
            Three distances under one Hybrid Racing umbrella
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            The announcement recognizes three formats across World Triathlon’s national federations — giving sprinters, classic HYROX racers, and long-course endurance specialists distinct targets without diluting the flagship 8 × 1 km race.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {hybridFormats.map((fmt) => (
            <div
              key={fmt.name}
              className={`relative flex flex-col overflow-hidden rounded-2xl border ${fmt.accent} bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6`}
            >
              <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${fmt.stripe}`} />
              <p className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${fmt.tagColor}`}>
                {fmt.tag}
              </p>
              <h3 className="mt-2 font-montserrat text-2xl font-bold text-white">{fmt.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{fmt.summary}</p>
              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  <span>{fmt.profileLeft}</span>
                  <span>{fmt.profileRight}</span>
                </div>
                <div aria-hidden="true" className="flex h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div className={fmt.intensityClass} />
                  <div className={fmt.enduranceClass} />
                </div>
              </div>
              <div className="mt-auto space-y-2 border-t border-white/10 pt-4 text-xs text-slate-400">
                <p>
                  <strong className="text-slate-200">Best fit:</strong> {fmt.suits}
                </p>
                <p className={`font-mono ${fmt.tagColor}`}>{fmt.load}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Pro Triathletes & Marathoners Crossing Over */}
      <section id="crossover" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">03 · Start-Line Reality</p>
          <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
            Why pro triathletes and fast marathoners are testing HYROX
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Even before the World Triathlon term sheet, crossover traffic was moving one way: big aerobic engines dropping down to try hybrid racing. Roughly half of a typical HYROX finish clock comes from running (<Link href="/guides/hyrox-weights-and-pacing-chart" className="text-brand underline underline-offset-4">see the exact pacing share chart</Link>), so sub-2:25 marathoners and former ITU or Ironman pros step into the arena with an immediate running advantage — while heavy sleds and squats force them to build durability they had been neglecting.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {crossoverAthletes.map((athlete, i) => (
            <div key={athlete.name} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                  {athlete.background}
                </p>
                <span className="font-mono text-[10px] tabular-nums text-slate-500">0{i + 1}</span>
              </div>
              <h3 className="mt-2 font-montserrat text-lg font-bold text-white">{athlete.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{athlete.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Infographic 3: Physiological Balance Card */}
      <section id="physiology" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FFED00]">04 · Physiology Check</p>
          <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
            Where endurance pros dominate — and where they hit a wall
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Hybrid racing rewards neither pure marathoners nor pure strength athletes on their own. The fastest finishers are athletes who refuse to let one side collapse the other in the back half of the race.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-[#4ADE80]/30 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#4ADE80] via-[#4ADE80]/40 to-transparent" />
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]">
                <GuideIcon name="engine-pulse" size={19} />
              </span>
              <h3 className="font-montserrat text-lg font-bold text-white">Where endurance pros dominate</h3>
            </div>
            <ul className="mt-5 space-y-4">
              {physiologicalPros.map((item) => (
                <li key={item.title} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#FFED00]/30 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FFED00] via-[#FFED00]/40 to-transparent" />
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFED00]/30 bg-[#FFED00]/10 text-[#FFED00]">
                <GuideIcon name="load-barbell" size={19} />
              </span>
              <h3 className="font-montserrat text-lg font-bold text-white">Where pure endurance gets humbled</h3>
            </div>
            <ul className="mt-5 space-y-4">
              {physiologicalWalls.map((item) => (
                <li key={item.title} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Infographic 4: Practical Crossover Playbook */}
      <section id="playbook" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">05 · Practical Playbook</p>
          <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
            How to adjust your training week depending on where you come from
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Every sport pulls from the same weekly recovery budget. Don’t paste eight stations on top of a full marathon or 70.3 schedule — swap load deliberately based on your primary limiter.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {playbooks.map((book) => (
            <div key={book.title} className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] p-6">
              <p className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${book.accent}`}>
                {book.eyebrow}
              </p>
              <h3 className="mt-2 font-montserrat text-lg font-bold text-white">{book.title}</h3>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                {book.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className={`font-mono text-xs font-bold leading-6 ${book.accent}`}>
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
                {book.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm font-semibold text-brand hover:underline"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Season Planner Bridge */}
      <section className="mt-16 overflow-hidden rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/10 via-[#080c0b] to-black">
        <div className="grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-brand">One Calendar · All Sports</p>
            <h2 className="mt-2 font-montserrat text-2xl font-bold text-white sm:text-3xl">
              Sequence HYROX, running, and triathlon in the same year
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Training for two disciplines fails when they collide on the same week. RESILIENTO is being built around a unified season planner that balances endurance volume, heavy strength, and recovery around your priority race dates.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/season-planner"
                className="rounded-lg bg-brand px-5 py-3 text-sm font-bold text-black transition hover:bg-brand/90"
              >
                Explore Season Planner →
              </Link>
              <Link
                href="/waitlist?from=hyrox-world-triathlon"
                className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
              >
                Join Waitlist →
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black lg:col-span-7">
            <Image
              src={SEASON_IMAGE}
              alt="RESILIENTO desktop season planner balancing multi-sport training blocks and race goals"
              width={1440}
              height={940}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-16 scroll-mt-28 border-t border-white/10 pt-12">
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">
          Frequently asked questions
        </h2>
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

      {/* Related Guides */}
      <section className="mt-14 border-t border-white/10 pt-10">
        <h2 className="font-montserrat text-xl font-bold text-white">Related field guides</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link
            href="/guides/hyrox-weights-and-pacing-chart"
            className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Rules &amp; pacing</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">
              HYROX Weights &amp; Pacing Chart →
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Official station loads and 1:05, 1:15, and 1:30 race splits.
            </p>
          </Link>
          <Link
            href="/guides/how-to-track-hyrox-on-garmin"
            className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-[#FFED00]/50"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Watch setup</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-[#FFED00]">
              Track HYROX on Garmin →
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Manual laps vs. Connect IQ tracking, Roxzone, and PM5 tips.
            </p>
          </Link>
          <Link
            href="/guides/how-to-log-hyrox-on-strava"
            className="group rounded-xl border border-white/10 bg-[#080c0b] p-5 transition hover:border-brand/50"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Post-race</p>
            <h3 className="mt-2 font-semibold text-white group-hover:text-brand">
              Log HYROX on Strava →
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Switch to Hybrid Racing and build a clean split share card.
            </p>
          </Link>
        </div>
      </section>

      <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
        Resiliento is independent and is not affiliated with or endorsed by HYROX, World Triathlon, Garmin, or Strava.
      </p>
    </article>
  );
}
