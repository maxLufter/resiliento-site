"use client";

import { useState } from "react";
import Image from "next/image";

export interface PhoneTabItem {
  label: string;
  src: string;
  alt: string;
}

interface PhoneTabsProps {
  items: PhoneTabItem[];
  caption?: string;
}

/** Interactive phone-frame showcase with mono tab switching and opacity crossfade. */
export function PhoneTabs({ items, caption }: PhoneTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < items.length ? activeIndex : 0;

  return (
    <div className="flex flex-col items-center">
      <div
        role="group"
        aria-label="Screen selector"
        className="mb-6 flex flex-wrap items-center justify-center gap-2"
      >
        {items.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`border px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                isActive
                  ? "border-brand bg-brand/15 text-brand"
                  : "border-white/10 bg-black/60 text-slate-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-[310px] sm:max-w-[330px] rounded-[2.5rem] border border-white/10 bg-black p-2 shadow-2xl shadow-brand/10">
        <div className="relative aspect-[393/852] w-full overflow-hidden rounded-[2rem] bg-[#050B14]">
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={393}
                height={852}
                sizes="(max-width: 640px) 85vw, 330px"
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full rounded-[2rem] object-cover transition-opacity duration-300 ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              />
            );
          })}
        </div>
      </div>

      {caption ? (
        <p className="mt-4 text-center text-[11px] font-mono tracking-[0.14em] text-slate-500">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
