import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/ai-training-coach", label: "AI Coach", highlight: false },
  { href: "/season-planner", label: "Season", highlight: false },
  { href: "/tools", label: "Free Tools", highlight: false },
  { href: "/guides", label: "Guides", highlight: false },
  { href: "/hyrox-tracker", label: "Garmin App", highlight: true },
];

export function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-white/5">
      <div className="mx-auto flex h-16 sm:h-20 lg:h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2 sm:gap-4 group">
            <div className="relative w-10 h-10 sm:w-16 sm:h-16 lg:w-[84px] lg:h-[84px] flex-shrink-0">
              <Image
                src="/resiliento_icon_light.svg"
                alt="RESILIENTO Icon"
                fill
                className="object-contain opacity-100 group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-montserrat font-[550] text-[20px] sm:text-3xl lg:text-[32px] text-white tracking-[0.13em] uppercase leading-none -mr-[0.13em]">RESILIENTO</span>
              <span className="font-montserrat font-bold tracking-[0.38em] sm:tracking-[0.39em] lg:tracking-[0.41em] text-[7px] sm:text-[9px] lg:text-[10.5px] text-slate-400 uppercase mt-1 -mr-[0.41em]">HYBRID TRAINING ENGINE</span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[11px] font-mono tracking-[0.24em] text-slate-400 uppercase">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.highlight
                  ? "text-[#FFED00]/90 hover:text-[#FFED00] transition-colors"
                  : "hover:text-brand transition-colors"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <Link
            href="/waitlist"
            className="group flex items-center gap-2 border border-brand bg-brand/15 hover:bg-brand px-4 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-brand hover:text-black transition-colors"
          >
            <span>Waitlist</span>
          </Link>
        </div>
      </div>

      {/* Single-row Mobile Nav */}
      <div className="lg:hidden border-t border-white/5 bg-black/60 backdrop-blur-md">
        <nav className="flex items-center justify-center gap-x-3 px-2.5 py-2 text-[9px] font-mono tracking-[0.13em] text-slate-400 uppercase overflow-x-auto">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.highlight
                  ? "text-[#FFED00]/90 hover:text-[#FFED00] transition-colors whitespace-nowrap shrink-0"
                  : "hover:text-brand transition-colors whitespace-nowrap shrink-0"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
