import Link from "next/link";
import type { ReactNode } from "react";
import { PhoneTabs, type PhoneTabItem } from "./PhoneTabs";

interface AppShowcaseSectionProps {
  id?: string;
  label: string;
  title: ReactNode;
  body: string;
  bullets?: string[];
  items: PhoneTabItem[];
  caption?: string;
  cta?: {
    href: string;
    label: string;
  };
  reverse?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Two-column showcase pairing editorial copy and optional bullet cues with interactive PhoneTabs. */
export function AppShowcaseSection({
  id,
  label,
  title,
  body,
  bullets,
  items,
  caption,
  cta,
  reverse = false,
  className = "bg-black",
  children,
}: AppShowcaseSectionProps) {
  return (
    <section
      id={id}
      className={`border-b border-border py-20 sm:py-28 scroll-mt-24 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div
            className={`lg:col-span-6 space-y-8 ${
              reverse ? "order-1 lg:order-2" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-8 bg-brand" />
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-brand">
                {label}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tighter text-white">
              {title}
            </h2>

            <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-300 max-w-xl">
              {body}
            </p>

            {children}

            {bullets && bullets.length > 0 ? (
              <ul className="space-y-3 pt-1">
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm sm:text-base font-light text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {cta ? (
              <div className="pt-2">
                <Link
                  href={cta.href}
                  className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-brand hover:text-white transition-colors"
                >
                  {cta.label}
                </Link>
              </div>
            ) : null}
          </div>

          <div
            className={`lg:col-span-6 ${
              reverse ? "order-2 lg:order-1" : ""
            }`}
          >
            <PhoneTabs items={items} caption={caption} />
          </div>
        </div>
      </div>
    </section>
  );
}
