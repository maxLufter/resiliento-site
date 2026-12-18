import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/hyrox-tracker", label: "Garmin App", highlight: true },
  { href: "/#coach", label: "AI Coach", highlight: false },
  { href: "/#season", label: "Season", highlight: false },
  { href: "/#analytics", label: "Analytics", highlight: false },
  { href: "/#studio", label: "Studio", highlight: false },
  { href: "/tools", label: "Free Tools", highlight: false },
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

        <nav className="hidden lg:flex items-center gap-6 xl:gap-10 text-[11px] font-mono tracking-[0.26em] text-slate-500 uppercase">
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
            className="group flex items-center gap-2 border border-border bg-black hover:border-brand px-4 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] uppercase text-white hover:text-brand transition-colors"
          >
            <span>Waitlist</span>
          </Link>
        </div>
      </div>

      {/* Mobile Nav Row */}
      <div className="lg:hidden border-t border-white/5 bg-black/40 backdrop-blur-md">
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2.5 text-[9px] font-mono tracking-[0.18em] text-slate-400 uppercase">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.highlight
                  ? "text-[#FFED00]/90 hover:text-[#FFED00] transition-colors whitespace-nowrap"
                  : "hover:text-brand transition-colors whitespace-nowrap"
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
