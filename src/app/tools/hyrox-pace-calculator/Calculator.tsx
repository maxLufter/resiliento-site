'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HYROX_DIVISIONS,
  HYROX_STATIONS,
  METERS_PER_MILE,
  calculateHyroxPlan,
  formatDuration,
  parseMinutesSeconds,
  type HyroxDivisionId,
} from '@/lib/calculators';
import { StationIcon } from '@/components/StationIcon';

export default function HyroxPaceCalculator() {
  const [divisionId, setDivisionId] = useState<HyroxDivisionId>('men_open');
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [paceInput, setPaceInput] = useState('4:45');
  const [roxzoneInput, setRoxzoneInput] = useState('7:30');
  const [stationInputs, setStationInputs] = useState<string[]>(
    HYROX_STATIONS.map(s => formatDuration(s.defaultSeconds)),
  );

  const division = HYROX_DIVISIONS.find(d => d.id === divisionId) ?? HYROX_DIVISIONS[2];
  const parsedPace = parseMinutesSeconds(paceInput);
  const runPacePerKm = parsedPace === null ? null : unit === 'mi' ? parsedPace / (METERS_PER_MILE / 1000) : parsedPace;
  const roxSeconds = roxzoneInput.trim() === '0:00' ? 0 : parseMinutesSeconds(roxzoneInput);
  const parsedStations = stationInputs.map(v => parseMinutesSeconds(v));

  const valid = runPacePerKm !== null && roxSeconds !== null && parsedStations.every(v => v !== null);
  const plan = valid
    ? calculateHyroxPlan(runPacePerKm!, parsedStations as number[], roxSeconds!)
    : null;

  function weightFor(stationId: number): string | null {
    if (stationId === 2) return `${division.sledPushKg} kg incl. sled`;
    if (stationId === 3) return `${division.sledPullKg} kg incl. sled`;
    if (stationId === 6) return `2 × ${division.carryKgPerHand} kg`;
    if (stationId === 7) return `${division.sandbagKg} kg`;
    if (stationId === 8) return `${division.wallBallKg} kg`;
    return null;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6 self-start">
        <div>
          <label htmlFor="hyrox-division" className="block text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
            HYROX Division
          </label>
          <select
            id="hyrox-division"
            value={divisionId}
            onChange={e => setDivisionId(e.target.value as HyroxDivisionId)}
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-brand"
          >
            {HYROX_DIVISIONS.map(d => (
              <option key={d.id} value={d.id}>{d.label}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="hyrox-pace" className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Run pace (/{unit})
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = unit === 'km' ? 'mi' : 'km';
                  if (parsedPace !== null) {
                    const converted = next === 'mi' ? parsedPace * (METERS_PER_MILE / 1000) : parsedPace / (METERS_PER_MILE / 1000);
                    setPaceInput(formatDuration(converted));
                  }
                  setUnit(next);
                }}
                className="text-xs font-semibold text-brand underline underline-offset-4"
              >
                Use /{unit === 'km' ? 'mi' : 'km'}
              </button>
            </div>
            <input
              id="hyrox-pace"
              value={paceInput}
              onChange={e => setPaceInput(e.target.value)}
              placeholder="4:45"
              className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 font-mono text-base text-white focus:outline-brand"
            />
          </div>

          <div>
            <label htmlFor="hyrox-roxzone" className="block text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
              Total Roxzone (mm:ss)
            </label>
            <input
              id="hyrox-roxzone"
              value={roxzoneInput}
              onChange={e => setRoxzoneInput(e.target.value)}
              placeholder="7:30"
              className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 font-mono text-base text-white focus:outline-brand"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">
            8 Station Targets (mm:ss)
          </p>
          <div className="space-y-3">
            {HYROX_STATIONS.map((s, idx) => {
              const wt = weightFor(s.id);
              return (
                <div key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <StationIcon station={s.id} size={22} className="shrink-0 text-[#FFED00]" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{s.name}</p>
                      <p className="text-xs text-slate-400">{s.target}{wt ? ` · ${wt}` : ''}</p>
                    </div>
                  </div>
                  <input
                    aria-label={`${s.name} duration in mm:ss`}
                    value={stationInputs[idx]}
                    onChange={e => {
                      const next = [...stationInputs];
                      next[idx] = e.target.value;
                      setStationInputs(next);
                    }}
                    className="w-24 shrink-0 rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-right font-mono text-sm text-white focus:outline-brand"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl border border-[#FFED00]/25 bg-neutral-950 p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FFED00] mb-2">Projected HYROX Finish</p>
          <p className="font-montserrat text-5xl sm:text-6xl font-bold tabular-nums text-white">
            {plan ? formatDuration(plan.totalSeconds, true) : 'Enter mm:ss'}
          </p>
          {plan && (
            <>
              <div className="mt-6 flex h-4 overflow-hidden rounded-full bg-white/5" role="img" aria-label={`Runs ${plan.runSharePct}%, Stations ${plan.stationSharePct}%, Roxzone ${plan.roxzoneSharePct}%`}>
                <div style={{ width: `${plan.runSharePct}%`, background: '#5CC8FF' }} />
                <div style={{ width: `${plan.stationSharePct}%`, background: '#FFED00' }} />
                <div style={{ width: `${plan.roxzoneSharePct}%`, background: '#4ADE80' }} />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <p className="text-xs text-slate-400">8 × 1 km Runs ({plan.runSharePct}%)</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-[#5CC8FF]">{formatDuration(plan.runTotal, true)}</p>
                  <p className="mt-1 text-xs text-slate-400">{formatDuration(runPacePerKm!)}/km avg</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <p className="text-xs text-slate-400">8 Stations ({plan.stationSharePct}%)</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-[#FFED00]">{formatDuration(plan.stationTotal, true)}</p>
                  <p className="mt-1 text-xs text-slate-400">{division.label}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                  <p className="text-xs text-slate-400">Roxzone ({plan.roxzoneSharePct}%)</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-[#4ADE80]">{formatDuration(plan.roxzoneTotal, true)}</p>
                  <p className="mt-1 text-xs text-slate-400">~{formatDuration(plan.avgRoxzoneSplitSec)} avg / transit</p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#080c0b] p-6 md:p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Use on your Garmin Watch</p>
          <h2 className="text-xl font-bold text-white">Sync this plan with Resiliento Hybrid Tracker</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Select <strong className="text-white">{division.label}</strong> in <code className="text-slate-200">Settings → Race division</code> so sleds ({division.sledPushKg} / {division.sledPullKg} kg), carries (2 × {division.carryKgPerHand} kg), lunges ({division.sandbagKg} kg) and wall balls ({division.wallBallKg} kg) populate automatically.
            {plan && (
              <> Set <strong className="text-white">Target run pace</strong> to <strong className="text-[#FFED00] font-mono">{formatDuration(plan.recommendedWatchPaceSec)}/km</strong> for live ahead/behind pace alerts during Outdoor GPS runs.</>
            )}
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-sm font-semibold text-brand">
            <Link href="/hyrox-tracker" className="hover:underline">Get the Garmin Watch App →</Link>
            <Link href="/tools/fit-analyzer" className="hover:underline">Analyze race FIT &amp; Strava Card →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
