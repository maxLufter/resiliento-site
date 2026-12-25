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

const PRESETS: { label: string; paceKm: string; roxzone: string; stations: string[] }[] = [
  {
    label: 'First Race ~1:30',
    paceKm: '5:45',
    roxzone: '9:30',
    stations: ['5:00', '3:30', '4:15', '5:00', '5:00', '2:30', '5:00', '6:00'],
  },
  {
    label: 'Sub-1:15',
    paceKm: '4:45',
    roxzone: '7:30',
    stations: HYROX_STATIONS.map(s => formatDuration(s.defaultSeconds)),
  },
  {
    label: 'Sub-1:05',
    paceKm: '4:05',
    roxzone: '5:30',
    stations: ['3:50', '2:25', '3:00', '3:30', '4:00', '1:40', '3:30', '4:15'],
  },
];

function computeFromInputs(paceStr: string, currentUnit: 'km' | 'mi', roxStr: string, stations: string[]) {
  const parsedPace = parseMinutesSeconds(paceStr);
  const runPacePerKm = parsedPace === null ? null : currentUnit === 'mi' ? parsedPace / (METERS_PER_MILE / 1000) : parsedPace;
  const roxSeconds = roxStr.trim() === '0:00' ? 0 : parseMinutesSeconds(roxStr);
  const parsedStations = stations.map(v => parseMinutesSeconds(v));
  const valid = runPacePerKm !== null && roxSeconds !== null && parsedStations.every(v => v !== null);
  const plan = valid ? calculateHyroxPlan(runPacePerKm!, parsedStations as number[], roxSeconds!) : null;
  return { parsedPace, runPacePerKm, roxSeconds, parsedStations, plan };
}

const DEFAULT_PACE = '4:45';
const DEFAULT_ROXZONE = '7:30';
const DEFAULT_STATIONS = HYROX_STATIONS.map(s => formatDuration(s.defaultSeconds));
const INITIAL_COMPUTED = computeFromInputs(DEFAULT_PACE, 'km', DEFAULT_ROXZONE, DEFAULT_STATIONS);

export default function HyroxPaceCalculator() {
  const [divisionId, setDivisionId] = useState<HyroxDivisionId>('men_open');
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [paceInput, setPaceInput] = useState(DEFAULT_PACE);
  const [roxzoneInput, setRoxzoneInput] = useState(DEFAULT_ROXZONE);
  const [stationInputs, setStationInputs] = useState<string[]>(DEFAULT_STATIONS);
  const [copied, setCopied] = useState(false);
  const [lastValid, setLastValid] = useState(() => ({
    plan: INITIAL_COMPUTED.plan!,
    runPacePerKm: INITIAL_COMPUTED.runPacePerKm!,
    roxzone: DEFAULT_ROXZONE,
    stations: DEFAULT_STATIONS,
  }));

  const division = HYROX_DIVISIONS.find(d => d.id === divisionId) ?? HYROX_DIVISIONS[2];
  const { parsedPace, runPacePerKm, roxSeconds, parsedStations, plan } = computeFromInputs(
    paceInput,
    unit,
    roxzoneInput,
    stationInputs,
  );
  const isEditingInvalid = plan === null;
  const displayPlan = plan ?? lastValid.plan;
  const displayRunPacePerKm = runPacePerKm ?? lastValid.runPacePerKm;

  function applyState(nextPace: string, nextUnit: 'km' | 'mi', nextRox: string, nextStations: string[]) {
    setPaceInput(nextPace);
    setUnit(nextUnit);
    setRoxzoneInput(nextRox);
    setStationInputs(nextStations);
    const computed = computeFromInputs(nextPace, nextUnit, nextRox, nextStations);
    if (computed.plan && computed.runPacePerKm !== null) {
      setLastValid({
        plan: computed.plan,
        runPacePerKm: computed.runPacePerKm,
        roxzone: nextRox,
        stations: nextStations,
      });
    }
  }

  function weightFor(stationId: number): string | null {
    if (stationId === 2) return `${division.sledPushKg} kg incl. sled`;
    if (stationId === 3) return `${division.sledPullKg} kg incl. sled`;
    if (stationId === 6) return `2 × ${division.carryKgPerHand} kg`;
    if (stationId === 7) return `${division.sandbagKg} kg`;
    if (stationId === 8) return `${division.wallBallKg} kg`;
    return null;
  }

  async function copyRacePlan() {
    const stationsForCopy = plan ? stationInputs : lastValid.stations;
    const roxForCopy = plan ? roxzoneInput : lastValid.roxzone;
    const lines = [
      `HYROX Race Plan — ${division.label}`,
      `Projected Finish: ${formatDuration(displayPlan.totalSeconds, true)}`,
      `8 × 1 km Runs: ${formatDuration(displayPlan.runTotal, true)} (${formatDuration(displayRunPacePerKm)}/km avg)`,
      `8 Stations: ${formatDuration(displayPlan.stationTotal, true)}`,
      `Roxzone: ${roxForCopy}`,
      `Garmin Target Run Pace: ${formatDuration(displayPlan.recommendedWatchPaceSec)}/km`,
      '',
      ...HYROX_STATIONS.map((s, idx) => {
        const wt = weightFor(s.id);
        return `${s.id}. ${s.name} (${s.target}${wt ? `, ${wt}` : ''}): ${stationsForCopy[idx]}`;
      }),
      '',
      'Planned at https://resiliento.app/tools/hyrox-pace-calculator',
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
      <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6 self-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">Quick Presets</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(p => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  const nextPace = unit === 'mi'
                    ? formatDuration(parseMinutesSeconds(p.paceKm)! * (METERS_PER_MILE / 1000))
                    : p.paceKm;
                  applyState(nextPace, unit, p.roxzone, p.stations);
                }}
                className="rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-brand/60 hover:text-brand cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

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
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="hyrox-pace" className="text-xs font-semibold uppercase tracking-widest text-neutral-400 whitespace-nowrap">
                Run (/{unit})
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = unit === 'km' ? 'mi' : 'km';
                  let nextPace = paceInput;
                  if (parsedPace !== null) {
                    const converted = next === 'mi' ? parsedPace * (METERS_PER_MILE / 1000) : parsedPace / (METERS_PER_MILE / 1000);
                    nextPace = formatDuration(converted);
                  }
                  applyState(nextPace, next, roxzoneInput, stationInputs);
                }}
                className="text-xs font-semibold text-brand underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Use /{unit === 'km' ? 'mi' : 'km'}
              </button>
            </div>
            <input
              id="hyrox-pace"
              value={paceInput}
              onChange={e => applyState(e.target.value, unit, roxzoneInput, stationInputs)}
              placeholder="4:45"
              className={`w-full rounded-lg border bg-black px-4 py-3 font-mono text-base text-white focus:outline-brand ${
                parsedPace === null ? 'border-amber-400/70' : 'border-white/15'
              }`}
            />
          </div>

          <div>
            <label htmlFor="hyrox-roxzone" className="block text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2 whitespace-nowrap">
              Roxzone (mm:ss)
            </label>
            <input
              id="hyrox-roxzone"
              value={roxzoneInput}
              onChange={e => applyState(paceInput, unit, e.target.value, stationInputs)}
              placeholder="7:30"
              className={`w-full rounded-lg border bg-black px-4 py-3 font-mono text-base text-white focus:outline-brand ${
                roxSeconds === null ? 'border-amber-400/70' : 'border-white/15'
              }`}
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
              const invalidStation = parsedStations[idx] === null;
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
                      applyState(paceInput, unit, roxzoneInput, next);
                    }}
                    className={`w-24 shrink-0 rounded-lg border bg-neutral-950 px-3 py-2 text-right font-mono text-sm text-white focus:outline-brand ${
                      invalidStation ? 'border-amber-400/70' : 'border-white/15'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl border border-[#FFED00]/25 bg-neutral-950 p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FFED00] mb-2">Projected HYROX Finish</p>
              <p className="font-montserrat text-5xl sm:text-6xl font-bold tabular-nums text-white">
                {formatDuration(displayPlan.totalSeconds, true)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void copyRacePlan()}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                copied
                  ? 'border-brand bg-brand/15 text-brand'
                  : 'border-white/15 bg-black/50 text-slate-300 hover:border-brand/60 hover:text-brand'
              }`}
            >
              {copied ? 'Copied ✓' : 'Copy race plan'}
            </button>
          </div>

          {isEditingInvalid && (
            <p role="status" className="mt-4 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-xs text-amber-200">
              Finish typing mm:ss — showing your last valid plan.
            </p>
          )}

          <div className="mt-6 flex h-4 overflow-hidden rounded-full bg-white/5" role="img" aria-label={`Runs ${displayPlan.runSharePct}%, Stations ${displayPlan.stationSharePct}%, Roxzone ${displayPlan.roxzoneSharePct}%`}>
            <div style={{ width: `${displayPlan.runSharePct}%`, background: '#5CC8FF' }} />
            <div style={{ width: `${displayPlan.stationSharePct}%`, background: '#FFED00' }} />
            <div style={{ width: `${displayPlan.roxzoneSharePct}%`, background: '#4ADE80' }} />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-black/50 p-4">
              <p className="text-xs text-slate-400">8 × 1 km Runs ({displayPlan.runSharePct}%)</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-[#5CC8FF]">{formatDuration(displayPlan.runTotal, true)}</p>
              <p className="mt-1 text-xs text-slate-400">{formatDuration(displayRunPacePerKm)}/km avg</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/50 p-4">
              <p className="text-xs text-slate-400">8 Stations ({displayPlan.stationSharePct}%)</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-[#FFED00]">{formatDuration(displayPlan.stationTotal, true)}</p>
              <p className="mt-1 text-xs text-slate-400">{division.label}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/50 p-4">
              <p className="text-xs text-slate-400">Roxzone ({displayPlan.roxzoneSharePct}%)</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-[#4ADE80]">{formatDuration(displayPlan.roxzoneTotal, true)}</p>
              <p className="mt-1 text-xs text-slate-400">~{formatDuration(displayPlan.avgRoxzoneSplitSec)} avg / transit</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#080c0b] p-6 md:p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Use on your Garmin Watch</p>
          <h2 className="text-xl font-bold text-white">Sync this plan with Resiliento Hybrid Tracker</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Select <strong className="text-white">{division.label}</strong> in <code className="text-slate-200">Settings → Race division</code> so sleds ({division.sledPushKg} / {division.sledPullKg} kg), carries (2 × {division.carryKgPerHand} kg), lunges ({division.sandbagKg} kg) and wall balls ({division.wallBallKg} kg) populate automatically.
            {' '}Set <strong className="text-white">Target run pace</strong> to <strong className="text-[#FFED00] font-mono">{formatDuration(displayPlan.recommendedWatchPaceSec)}/km</strong> for live ahead/behind pace alerts during Outdoor GPS runs.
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
