'use client';

import { useState } from 'react';
import Link from 'next/link';
import { buildHybridWeek } from '@/lib/calculators';

export default function Builder() {
  const [runs, setRuns] = useState(3);
  const [lifts, setLifts] = useState(3);
  const [copied, setCopied] = useState(false);

  const schedule = buildHybridWeek(runs, lifts);
  const doubleDays = schedule.filter(day => day.blocks.length > 1).length;

  async function copySplit() {
    const lines = [
      `Hybrid Training Week (${runs} run / ${lifts} strength)`,
      ...schedule.map(day => `${day.day}: ${day.blocks.map(b => b.type === 'rest' ? b.label : `${b.label} (${b.time})`).join(' + ')}`),
      '',
      'Built at https://resiliento.app/tools/hybrid-split-builder',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Inputs Sidebar */}
      <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 shadow-2xl relative self-start">
        <h2 className="text-xl font-bold text-white mb-8 font-montserrat tracking-wide">Macro Targets</h2>
        
        <div className="space-y-10">
          <div>
            <label className="flex justify-between items-end mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Run Frequency</span>
              <span className="text-blue-400 font-mono text-lg font-bold">{runs}x / wk</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={runs}
              onChange={(e) => setRuns(Number(e.target.value))}
              aria-label="Runs per week" className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <label className="flex justify-between items-end mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Strength Frequency</span>
              <span className="text-orange-400 font-mono text-lg font-bold">{lifts}x / wk</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={lifts}
              onChange={(e) => setLifts(Number(e.target.value))}
              aria-label="Strength sessions per week" className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>
        </div>

        {/* Dynamic Summary Block */}
        <div className="mt-10 bg-black/50 border border-neutral-800 rounded-xl p-5">
          <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-3">Volume Analysis</div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-neutral-300">Total Sessions</span>
            <span className="text-white font-mono font-bold">{runs + lifts}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-neutral-300">Double-session days</span>
            <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${doubleDays > 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
              {doubleDays}
            </span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-neutral-800">
          <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">Interference Rules</h3>
          <ul className="text-[11px] text-neutral-400 space-y-3 list-none pl-0">
            <li className="flex items-start">
              <span className="text-brand mr-2">›</span>
              Easy runs go before upper-body work on double days. Separate sessions by several hours and prioritize your main goal.
            </li>
            <li className="flex items-start">
              <span className="text-brand mr-2">›</span>
              Lower-body strength is on Tuesday; the quality run is on Friday. With only two runs, both stay easy.
            </li>
            <li className="flex items-start">
              <span className="text-brand mr-2">›</span>
              Sunday holds the long easy run. Saturday stays easy; reduce frequency if you need a full rest day.
            </li>
          </ul>
        </div>
      </div>

      {/* Output Schedule */}
      <div className="lg:col-span-8 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
          <h2 className="text-sm font-bold text-neutral-500 font-mono uppercase tracking-widest">Procedural Baseline</h2>
          <button
            type="button"
            onClick={() => void copySplit()}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              copied
                ? 'border-brand bg-brand/15 text-brand'
                : 'border-white/15 bg-black/50 text-slate-300 hover:border-brand/60 hover:text-brand'
            }`}
          >
            {copied ? 'Copied ✓' : 'Copy weekly split'}
          </button>
        </div>
        
        <div className="space-y-4 relative z-10">
          {schedule.map((day) => (
            <div key={day.day} className="flex flex-col md:flex-row bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow">
              <div className="md:w-32 shrink-0 bg-neutral-950 md:border-r border-neutral-800 p-4 flex items-center bg-black/20">
                <span className="font-bold text-white font-montserrat uppercase tracking-wider text-sm">{day.day}</span>
              </div>
              <div className="flex-1 min-w-0 p-4 grid grid-cols-1 gap-3 relative z-10">
                {day.blocks.map((b, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 group pt-1 pb-1 min-w-0">
                    <div className="flex items-start min-w-0 flex-1">
                      <div className={`w-1 min-h-6 self-stretch rounded-full mr-4 flex-shrink-0 ${b.type === 'run' ? 'bg-blue-500' : b.type === 'lift' ? 'bg-orange-500' : 'bg-neutral-600'}`}></div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-neutral-200">{b.label}</div>
                        <div className="text-xs text-neutral-400 mt-1 leading-relaxed">{b.desc}</div>
                      </div>
                    </div>
                    <div className="pl-5 sm:pl-0 shrink-0">
                      <span className={`inline-block text-[10px] uppercase font-mono tracking-widest px-2 py-1 rounded ${b.type === 'run' ? 'bg-blue-900/30 text-blue-400' : b.type === 'lift' ? 'bg-orange-900/30 text-orange-400' : 'bg-neutral-800 text-neutral-400'}`}>
                        {b.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-[10px] text-neutral-600 mt-8 text-center px-4 leading-relaxed">
          *Disclaimer: This is a static macro-template minimizing interference. Proper concurrent training execution relies strictly on managing precise intensity zones and dynamic fatigue.
        </p>

        <div className="mt-8 rounded-xl border border-[#FFED00]/20 bg-[#FFED00]/5 p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFED00]">Pair with Garmin Quick Presets &amp; Race Pacing</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Execute quality and simulation blocks on your wrist using <strong className="text-white">Compromised Running</strong>, <strong className="text-white">Sled &amp; Grip ×3</strong>, <strong className="text-white">Half HYROX Sim</strong>, or <strong className="text-white">Ergs + 100 Wall Balls</strong> in Resiliento Hybrid Tracker.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-brand">
            <Link href="/tools/hyrox-pace-calculator" className="hover:underline">HYROX Race Pace Calculator →</Link>
            <Link href="/hyrox-tracker" className="hover:underline">Garmin Watch App →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
