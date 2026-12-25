import type { Metadata } from "next";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Join Early Access Waitlist",
  description: "Get early access to RESILIENTO — the AI coach and hybrid training engine for triathlon, HYROX, and running. Plan your season, adjust busy weeks, and analyze workouts.",
  alternates: { canonical: "/waitlist" },
  openGraph: {
    title: "Get Early Access to RESILIENTO",
    description: "AI coach, multi-race season planner, synced workout analytics, and guided strength & mobility for triathlon, HYROX, and running.",
    url: "https://resiliento.app/waitlist",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get Early Access to RESILIENTO",
    description: "AI coach, multi-race season planner, synced workout analytics, and guided strength & mobility for triathlon, HYROX, and running.",
    images: ["/og-image.jpg"],
  },
};

const PROOF_BADGES = [
  "AI Coach in your calendar",
  "Multi-race season planner",
  "Synced analytics & guided studio",
];

export default function WaitlistPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-36 sm:px-6 sm:pb-32 sm:pt-44 lg:px-8">
      <div className="border border-border bg-[#030303] p-8 sm:p-16 relative">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-brand"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-brand"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brand"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-brand"></div>
        
        <div className="text-center mb-12">
          <p className="mb-4 text-[11px] font-mono uppercase tracking-[0.28em] text-brand">
            Early access · Closed testing
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tighter text-white mb-6 uppercase">
            Get early access to Resiliento<span className="text-brand">.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-xl mx-auto leading-relaxed">
            Plan your season around your races, ask your AI coach to adjust busy weeks with a preview before applying, and review every workout in one app.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {PROOF_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <WaitlistForm />
        </div>
      </div>
    </div>
  );
}
