import { ToolsSpotlight } from "@/components/ToolsSpotlight";
import Link from "next/link";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ExpandableListItem } from "@/components/ExpandableListItem";
import { SoftwareApplicationJsonLd } from "@/components/StructuredData";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";

export const metadata = {
  title: "Hybrid Running & Strength Training App | AI Running Coach",
  description: "AI running coach for athletes who also lift. Coordinate track work, marathon mileage, and heavy strength in one calendar—previewing every weekly adjustment.",
  alternates: { canonical: "/running" },
  openGraph: {
    title: "Hybrid Running & Strength Training App | AI Running Coach",
    description: "AI running coach for athletes who also lift. Coordinate track work, marathon mileage, and heavy strength in one calendar—previewing every weekly adjustment.",
    url: "https://resiliento.app/running",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hybrid Running & Strength Training App | AI Running Coach",
    description: "AI running coach for athletes who also lift. Coordinate track work, marathon mileage, and heavy strength in one calendar—previewing every weekly adjustment.",
    images: ["/og-image.jpg"],
  },
};

export default function RunningPage() {
  return (
    <div className="flex flex-col">
      <SoftwareApplicationJsonLd sport="Running" specificDescription="The adaptive running training program for hybrid athletes who want to run fast and lift heavy." />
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
              The Hybrid <br className="hidden sm:block"/> Running Plan.
            </h1>
            
            <p className="text-lg sm:text-2xl lg:text-3xl text-slate-400 mb-10 leading-[1.5] sm:leading-[1.4] max-w-3xl font-light tracking-tight">
              Built for runners who refuse to choose between a 500lb deadlift and a sub-3 marathon. A running and strength calendar coordinated around recovery.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <Link 
                href="#waitlist" 
                className="group relative inline-flex items-center justify-between border-2 border-brand bg-brand px-8 py-4 w-full sm:w-auto hover:bg-brand-hover transition-colors"
              >
                <span className="text-[13px] font-bold tracking-[0.2em] text-black uppercase">
                  Join Waitlist
                </span>
                <span className="text-black font-bold ml-4 transform group-hover:translate-x-1 transition-all">→</span>
              </Link>
              <Link href="/tools" className="text-brand text-sm font-semibold underline underline-offset-8 hover:text-white transition-colors">Try the free training tools →</Link>
            </div>
          </div>
        </div>
      </section>

      <ToolsSpotlight slugs={["running-pace-calculator", "hr-zones-calculator", "hybrid-split-builder"]} />

      <AppShowcaseSection
        label="Inside the app"
        title={
          <>
            Every run,
            <br />
            understood<span className="text-brand">.</span>
          </>
        }
        body="Follow structured interval targets and warmup drills before you head out, scrub pace, heart rate, core temperature, and cadence together, and compare planned time-in-zone against your actual splits."
        items={[
          {
            label: "Run details",
            src: "/screenshots/app/run-details.png",
            alt: "Structured Tempo Intervals running session with planned effort bars and pacing",
          },
          {
            label: "Run analytics",
            src: "/screenshots/app/run-analytics.png",
            alt: "Synchronized running charts for pace, heart rate, core temperature, and cadence",
          },
          {
            label: "Zones & laps",
            src: "/screenshots/app/zones-laps.png",
            alt: "Plan vs actual running pace zones, lap bars, and per-kilometer splits",
          },
        ]}
        caption="Example athlete profile — volumes are individual."
        cta={{ href: "/ai-training-coach", label: "Meet your AI coach →" }}
        className="bg-[#030303]"
      />

      {/* The Collision Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40 border-b border-border">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-40">
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white uppercase leading-[0.9]">
              Concurrent <br/> Training Logic.
            </h2>
          </div>
          
          <div className="space-y-24">
            <div>
              <p className="text-2xl text-slate-300 leading-relaxed font-light mb-12">
                Running programs often assume you are only running. We know you are also lifting. RESILIENTO mathematically buffers your high-intensity track days away from heavy lower-body lifts.
              </p>
              
              <div className="space-y-12">
                <ExpandableListItem 
                  label="Interference Mitigation"
                  title="Buffered Speed Work"
                  summary="Your key track sessions are intelligently separated from taxing metabolic or hypertrophic stimulus. You hit your running paces fresh, decreasing acute injury risks and tendon overload."
                  details={
                    <>
                      <p>
                        Concurrent training presents a biological bottleneck: your body cannot optimally build maximum aerobic capacity and maximal force production in the exact same localized timezone. Running hard interval sessions on fatigued legs from yesterday&apos;s heavy squats blunts the neuromuscular stimulus of the sprint.
                      </p>
                      <p>
                        RESILIENTO structurally shields your key running workouts by enforcing a mandatory 48-hour buffer window between heavy lower-body lifts and Zone 4/5 track sessions. This dramatically drops the rate of lower-limb tendinopathy and stress fractures typically seen in hybrid athletes trying to do everything at once.
                      </p>
                    </>
                  }
                />

                <ExpandableListItem 
                  label="AI Coach Adjustments"
                  title="Preview Before Applying"
                  summary="When fatigue spikes or your schedule shrinks, tell your AI coach what changed and review a lighter or swapped session before it updates your calendar."
                  details={
                    <>
                      <p>
                        Static PDF plans demand compliance without context. Inside Resiliento, your readiness check-ins, completed workouts, and plain-language requests sit right inside your training calendar.
                      </p>
                      <p>
                        If you need to swap a hard interval session for an easier aerobic day or shorten a run to 45 minutes, the AI coach proposes the adjustment for the week so you can preview the change and decide whether to apply it.
                      </p>
                    </>
                  }
                />
              </div>
            </div>
          </div>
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
