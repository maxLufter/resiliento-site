import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import Link from "next/link";
import { WaitlistForm } from "@/components/WaitlistForm";
import { MovementVisualizer } from "@/components/MovementVisualizer";
import { ExpandableListItem } from "@/components/ExpandableListItem";
import { SoftwareApplicationJsonLd } from "@/components/StructuredData";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";

export const metadata = {
  title: "HYROX Training App & AI Coach | Running, Stations & Splits",
  description: "Plan HYROX running, strength, and race splits with free tools, our free Garmin watch app, and an AI coach that adapts busy weeks.",
  alternates: { canonical: "/hyrox" },
  openGraph: {
    title: "HYROX Training App & AI Coach | Running, Stations & Splits",
    description: "Plan HYROX running, strength, and race splits with free tools, our free Garmin watch app, and an AI coach that adapts busy weeks.",
    url: "https://resiliento.app/hyrox",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROX Training App & AI Coach | Running, Stations & Splits",
    description: "Plan HYROX running, strength, and race splits with free tools, our free Garmin watch app, and an AI coach that adapts busy weeks.",
    images: ["/og-image.jpg"],
  },
};

export default function HyroxPage() {
  return (
    <div className="flex flex-col">
      <SoftwareApplicationJsonLd sport="HYROX" specificDescription="The adaptive HYROX training program for modern athletes. Unifying sled conditioning, wall balls, compromise running, and structural mobility." />
      {/* Hero Section */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden border-b border-border">
        <div className="absolute top-1/4 right-[10%] w-[1px] h-screen bg-gradient-to-b from-brand/20 to-transparent transform rotate-45 opacity-50 pointer-events-none" />
        <div className="absolute top-1/3 right-[15%] w-[1px] h-screen bg-gradient-to-b from-brand/20 to-transparent transform rotate-45 opacity-20 pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-5xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="h-[2px] w-16 bg-brand"></div>
              <span className="text-brand text-[11px] font-mono tracking-[0.3em] uppercase">Free tools live · App waitlist open</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-[7.25rem] font-bold tracking-tighter text-white mb-8 leading-[0.9] uppercase">
              Your HYROX <br className="hidden sm:block"/> Training Week.
            </h1>
            
            <p className="text-lg sm:text-2xl lg:text-3xl text-slate-400 mb-10 leading-[1.5] sm:leading-[1.4] max-w-3xl font-light tracking-tight">
              Sled pushes, compromise running, and heavy mechanics globally unified. 
              Built for HYROX athletes who demand <span className="text-white font-medium">systematic logic</span>, not randomly generated suffering.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <Link 
                href="#waitlist" 
                className="group relative inline-flex items-center justify-between border-2 border-brand bg-brand px-8 py-4 w-full sm:w-auto hover:bg-brand-hover transition-colors"
              >
                <span className="text-[13px] font-bold tracking-[0.2em] text-black uppercase">
                  Join HYROX Waitlist
                </span>
                <span className="text-black font-bold ml-4 transform group-hover:translate-x-1 transition-all">→</span>
              </Link>
              <Link href="/tools/hyrox-pace-calculator" className="text-brand text-sm font-semibold underline underline-offset-8 hover:text-white transition-colors">Try the HYROX pace calculator →</Link>
            </div>
          </div>
        </div>
      </section>

      <ToolsSpotlight slugs={["hyrox-pace-calculator", "fit-analyzer", "resiliento-hybrid-tracker"]} />

      <AppShowcaseSection
        label="Inside the app"
        title={
          <>
            Strength and running
            <br />
            in one plan<span className="text-brand">.</span>
          </>
        }
        body="Manage today's running and strength work in one calendar, follow guided strength circuits with set and rest timers, and open pre-run mobility right from your daily plan."
        items={[
          {
            label: "Today",
            src: "/screenshots/app/today.png",
            alt: "Resiliento Today dashboard showing daily running and strength sessions together",
          },
          {
            label: "Strength",
            src: "/screenshots/app/strength-guided.png",
            alt: "Guided Full-Body Circuit strength session with Tall-Kneeling Pallof Press and set timers",
          },
          {
            label: "Mobility",
            src: "/screenshots/app/mobility-guided.png",
            alt: "Pre-Run Dynamic Primer guided mobility player with exercise video and timer",
          },
        ]}
        caption="Example athlete profile — volumes are individual."
        cta={{ href: "/ai-training-coach", label: "Meet your AI coach →" }}
        className="bg-[#030303]"
      />

      <section className="border-b border-border bg-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.24em] text-brand">HYROX Field Guides</p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Race-day setup &amp; pacing playbooks.</h2>
            </div>
            <Link href="/guides" className="text-sm font-semibold text-brand underline underline-offset-4 hover:text-white">
              All training guides →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/guides/how-to-track-hyrox-on-garmin" className="group rounded-xl border border-white/10 bg-[#080c0b] p-6 transition hover:border-[#FFED00]/50">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Garmin setup</p>
              <h3 className="mt-2 font-bold text-white group-hover:text-[#FFED00]">Track HYROX on a Garmin Watch →</h3>
              <p className="mt-2 text-sm text-slate-400">Manual laps vs. Connect workouts vs. dedicated Connect IQ tracking.</p>
            </Link>
            <Link href="/guides/hyrox-weights-and-pacing-chart" className="group rounded-xl border border-white/10 bg-[#080c0b] p-6 transition hover:border-[#FFED00]/50">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFED00]">Weights &amp; splits</p>
              <h3 className="mt-2 font-bold text-white group-hover:text-[#FFED00]">Division Weights &amp; Pacing Chart →</h3>
              <p className="mt-2 text-sm text-slate-400">All 7 divisions plus 1:05, 1:15, and 1:30 benchmark breakdowns.</p>
            </Link>
            <Link href="/guides/how-to-log-hyrox-on-strava" className="group rounded-xl border border-white/10 bg-[#080c0b] p-6 transition hover:border-brand/50">
              <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Strava &amp; FIT</p>
              <h3 className="mt-2 font-bold text-white group-hover:text-brand">Log HYROX as Hybrid Racing →</h3>
              <p className="mt-2 text-sm text-slate-400">Avoid duplicate FIT errors and generate a clean split share card.</p>
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            <Link href="/guides/hyrox-world-triathlon" className="text-brand underline underline-offset-4 hover:text-white">
              HYROX × World Triathlon: what the new partnership means for your training →
            </Link>
          </p>
        </div>
      </section>

      {/* The Collision Section - HYROX Specific */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40 border-b border-border">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-40">
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white uppercase leading-[0.9]">
              The <br/> Collision.
            </h2>
          </div>
          
          <div className="space-y-24">
            <div>
              <p className="text-2xl text-slate-300 leading-relaxed font-light mb-12">
                HYROX demands both raw strength and aerobic capacity. When your run coach doesn&apos;t talk to your strength log, you absorb the collision.
              </p>
              
              <div className="space-y-12">
                <ExpandableListItem 
                  label="Failure Point 01"
                  title="Fried Legs, Blind Pacing"
                  summary="Your HYROX plan demands a threshold run or erg sprint today. It has zero awareness of the neuromuscular damage from yesterday&apos;s heavy wall balls and sled pulls."
                  details={
                    <>
                      <p>
                        HYROX is unique in that the structural damage from the stations directly ruins the precise mechanics needed for efficient running. If you are doing isolated 1km running intervals without simulating the pre-fatigue of a 150kg sled push, you are not actually training for the race format.
                      </p>
                      <p>
                        RESILIENTO engineers <strong>&quot;Compromise Running&quot;</strong> directly into the heart of your plan. Track days are carefully orchestrated, but your engine-building days intentionally spike your legs with heavy station work before forcing you to hold your threshold pace, precisely simulating race-day leg drain.
                      </p>
                    </>
                  }
                />

                <ExpandableListItem 
                  label="Failure Point 02"
                  title="The 'More is Better' Trap"
                  summary="Most hybrid programs just stack a running plan on top of a CrossFit program. The result is overtraining. True HYROX preparation requires concurrent training logic."
                  details={
                    <>
                      <p>
                        The quickest way to burn out in hybrid fitness is to execute two separate programs concurrently. A 5-day running plan plus a 5-day lifting plan does not make you a super-athlete; it results in metabolic exhaustion and plateaued performance in both domains.
                      </p>
                      <p>
                        Instead, the system uses a single unified load budget (Total System Stress). Heavy structural days are intelligently offset by active recovery or low-zone aerobic flushes, meaning every single sled push and every single running mile correctly balances the central nervous system without redlining it.
                      </p>
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movement Integration */}
      <section className="py-20 sm:py-32 lg:py-40 border-b border-border bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="mb-24 flex items-center justify-between border-b border-border pb-12">
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white uppercase">
              Integrated <br/> Biomechanics.
            </h2>
            <div className="text-brand font-mono text-xs tracking-[0.2em] uppercase text-right hidden sm:block">
              Structural Shielding <br/> Active
            </div>
          </div>
          <MovementVisualizer />
        </div>
      </section>

      {/* Terminal Waitlist Section */}
      <section id="waitlist" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40">
        <div className="border border-border bg-[#030303] p-8 sm:p-16 relative">
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-brand"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-brand"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brand"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-brand"></div>
          
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tighter text-white mb-5 uppercase">
              Get early access for HYROX<span className="text-brand">.</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-light max-w-xl mx-auto">
              Resiliento is in closed testing. Join the waitlist to receive an invite as we open spots by sport and training profile.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}
