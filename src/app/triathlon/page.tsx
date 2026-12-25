import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import Link from "next/link";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ExpandableCard } from "@/components/ExpandableCard";
import { ExpandableListItem } from "@/components/ExpandableListItem";
import { SoftwareApplicationJsonLd } from "@/components/StructuredData";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";

export const metadata = {
  title: "Triathlon Training App & AI Season Planner | Swim, Bike, Run & Strength",
  description: "Plan your triathlon season around A and B races, balance swim, bike, run, and strength, and ask your AI coach to adjust busy weeks before applying changes.",
  alternates: { canonical: "/triathlon" },
  openGraph: {
    title: "Triathlon Training App & AI Season Planner | Swim, Bike, Run & Strength",
    description: "Plan your triathlon season around A and B races, balance swim, bike, run, and strength, and ask your AI coach to adjust busy weeks before applying changes.",
    url: "https://resiliento.app/triathlon",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triathlon Training App & AI Season Planner | Swim, Bike, Run & Strength",
    description: "Plan your triathlon season around A and B races, balance swim, bike, run, and strength, and ask your AI coach to adjust busy weeks before applying changes.",
    images: ["/og-image.jpg"],
  },
};

export default function TriathlonPage() {
  return (
    <div className="flex flex-col">
      <SoftwareApplicationJsonLd sport="Triathlon" specificDescription="The adaptive triathlon training program that balances swim, bike, run, and heavy strength training simultaneously." />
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
              Triathlon <br className="hidden sm:block"/> Season &amp; AI Coach.
            </h1>
            
            <p className="text-lg sm:text-2xl lg:text-3xl text-slate-400 mb-10 leading-[1.5] sm:leading-[1.4] max-w-3xl font-light tracking-tight">
              Swim, bike, run, and strength unified around your A and B races—with an AI coach that previews schedule adjustments when weeks get tight.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <Link 
                href="#waitlist" 
                className="group relative inline-flex items-center justify-between border-2 border-brand bg-brand px-8 py-4 w-full sm:w-auto hover:bg-brand-hover transition-colors"
              >
                <span className="text-[13px] font-bold tracking-[0.2em] text-black uppercase">
                  Join Triathlon Waitlist
                </span>
                <span className="text-black font-bold ml-4 transform group-hover:translate-x-1 transition-all">→</span>
              </Link>
              <Link href="/tools" className="text-brand text-sm font-semibold underline underline-offset-8 hover:text-white transition-colors">Try the free training tools →</Link>
            </div>
          </div>
        </div>
      </section>

      <ToolsSpotlight slugs={["triathlon-pace-predictor", "race-nutrition-calculator", "triathlon-checklist"]} />

      <AppShowcaseSection
        label="Inside the app"
        title={
          <>
            Swim, bike, run.
            <br />
            One season<span className="text-brand">.</span>
          </>
        }
        body="See your entire triathlon season on one timeline, preview race-day finish scenarios around course and wind, and inspect synchronized cycling power, heart rate, core temperature, and cadence."
        items={[
          {
            label: "Season",
            src: "/screenshots/app/season-mobile.png",
            alt: "Resiliento mobile season volume view across swim, bike, run, and strength",
          },
          {
            label: "Race forecast",
            src: "/screenshots/app/race-forecast.png",
            alt: "Resiliento Race Forecast showing projected finish range and wind scenario",
          },
          {
            label: "Ride analytics",
            src: "/screenshots/app/ride-analytics.png",
            alt: "Synchronized cycling telemetry for power, heart rate, core temp, and cadence",
          },
        ]}
        caption="Example athlete profile — volumes are individual."
        cta={{ href: "/season-planner", label: "Explore the season planner →" }}
        className="bg-[#030303]"
      />

      {/* The Collision Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40 border-b border-border">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-40">
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white uppercase leading-[0.9]">
              The Static <br/> Plan Failure.
            </h2>
          </div>
          
          <div className="space-y-24">
            <div>
              <p className="text-2xl text-slate-300 leading-relaxed font-light mb-12">
                Off-the-shelf triathlon plans shatter the moment you miss a session. RESILIENTO rebuilds the week around you.
              </p>
              
              <div className="space-y-12">
                <ExpandableListItem 
                  label="Failure Point 01"
                  title="Schedule Fragility"
                  summary="If your 90-minute bike session shrinks to 40 minutes because of work, static plans fail. RESILIENTO cleanly compresses the daily physiological target so you don&apos;t lose the structural benefit of the day."
                  details={
                    <>
                      <p>
                        A rigid plan isn&apos;t a strategy; it&apos;s a liability. When life abruptly cuts your training window, merely skipping the last half of your prescribed workout means you miss the crucial interval adaptations, ruining the structural integrity of the session.
                      </p>
                      <p>
                        With algorithmic <strong>Dynamic Compression</strong>, our engine doesn&apos;t just cut the workout in half. It instantly recalculates the interval-to-rest ratio, trims the warm-up protocol, and safely condenses the most critical physiological stimulus into your available 40 minutes. You achieve your daily TSS target and maintain periodization momentum.
                      </p>
                    </>
                  }
                />

                <ExpandableListItem 
                  label="Failure Point 02"
                  title="Neglected Strength"
                  summary="Endurance platforms treat strength training as an afterthought. RESILIENTO embeds a fully autoregulated heavy lifting program safely buffered away from your key aerobic sessions."
                  details={
                    <>
                      <p>
                        Triathlon focuses heavily on cardiovascular conditioning but often ignores the tissue resilience required to absorb thousands of foot strikes. Standard plans either exclude strength entirely or randomly assign 20-minute generic bodyweight routines.
                      </p>
                      <p>
                        RESILIENTO structurally synchronizes heavy strength programming right alongside your swim, bike, and run. It deploys explicit strength archetypes (Max Strength, Hypertrophy, Maintenance) based directly on your current endurance mesocycle. Your lifting volume peaks in the off-season and automatically dilutes into structural maintenance as race day approaches.
                      </p>
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Target Athlete Directive - Raw and Aggressive */}
      <section className="py-20 sm:py-32 lg:py-40 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-b border-border">
        <h2 className="text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase text-brand mb-12 text-center">
          Event Focus Architecture
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          <ExpandableCard 
            title="Ironman & 70.3 Build"
            summary="We reverse-engineer your long-course build from race day—enforcing volume caps, fatigue tracking, and structured tapers with algorithmic precision."
            details={
              <>
                <p>
                  Long-course racing requires enormous aerobic volume, which exponentially increases the risk of structural failure. The engine manages this by establishing a <strong>Maximum Recoverable Volume (MRV)</strong> ceiling based on your onboarding metrics and weekly HRV feedback.
                </p>
                <p>
                  As you enter your Peak phase, the engine automatically deprioritizes heavy lower-body strength (shifting it exclusively into a maintenance holding pattern) to ensure your legs are fresh for 100+ mile bike sessions and off-the-bike brick runs. It also maps your final 3-week taper down to the precise daily TSS required to shed fatigue while retaining neuromuscular sharpness.
                </p>
              </>
            }
          />
          <ExpandableCard 
            title="Olympic & Sprint Speed"
            summary="Highly dense training protocols prioritizing top-end threshold power, neuromuscular firing, and transition readiness."
            details={
              <>
                <p>
                  Short-course racing isn&apos;t just about finishing; it&apos;s about redlining from the gun. This build profile aggressively loads <strong>VO2 Max intervals</strong> and anaerobic capacity work, while maintaining a higher frequency of heavy strength sessions to build explosive power.
                </p>
                <p>
                  Because the overall aerobic volume is lower than an Ironman build, the engine dynamically fills the recovered capacity with intense mobility and transition-specific drills. You will run off the bike more frequently, but with drastically shorter, higher-intensity intervals to condition violent pacing shifts.
                </p>
              </>
            }
          />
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
              Get early access<span className="text-brand">.</span>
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
