import type { Analysis, Split, StationSummary } from './fit-analysis';

/** Deterministic sample HYROX Men Open race for previewing FIT Analyzer without uploading a file. */
export function createSampleHyroxAnalysis(): Analysis {
  const runSpecs = [262, 271, 286, 288, 279, 276, 291, 284];
  const stationSpecs: { id: number; name: string; sec: number; target: number; unit: number; weight: number | null; metres: number | null; count: number | null; src: 'PM5' | 'Manual'; watts?: number; ergPace?: number; hr: number }[] = [
    { id: 1, name: 'SkiErg', sec: 248, target: 1000, unit: 1, weight: null, metres: 1000, count: 44, src: 'PM5', watts: 214, ergPace: 124, hr: 168 },
    { id: 2, name: 'Sled Push', sec: 162, target: 50, unit: 1, weight: 152, metres: 50, count: null, src: 'Manual', hr: 174 },
    { id: 3, name: 'Sled Pull', sec: 204, target: 50, unit: 1, weight: 103, metres: 50, count: null, src: 'Manual', hr: 173 },
    { id: 4, name: 'Burpee Broad Jump', sec: 235, target: 80, unit: 1, weight: null, metres: 80, count: 42, src: 'Manual', hr: 178 },
    { id: 5, name: 'RowErg', sec: 256, target: 1000, unit: 1, weight: null, metres: 1000, count: 38, src: 'PM5', watts: 202, ergPace: 128, hr: 172 },
    { id: 6, name: 'Farmers Carry', sec: 118, target: 200, unit: 1, weight: 24, metres: 200, count: 210, src: 'Manual', hr: 175 },
    { id: 7, name: 'Sandbag Lunges', sec: 238, target: 100, unit: 1, weight: 20, metres: 100, count: 96, src: 'Manual', hr: 180 },
    { id: 8, name: 'Wall Balls', sec: 294, target: 100, unit: 2, weight: 6, metres: null, count: 100, src: 'Manual', hr: 182 },
  ];
  const roxSecs = [28, 32, 34, 38, 36, 35, 41, 39, 34, 38, 36, 39, 42, 44, 48];
  let roxIdx = 0;
  let elapsed = 0;
  const splits: Split[] = [];
  let idx = 1;

  for (let i = 0; i < 8; i++) {
    const rSec = runSpecs[i];
    splits.push({
      index: idx++, phase: 1, station: 0, round: i, name: 'Run',
      label: 'Run / 1000 m', seconds: rSec, elapsed: rSec, start: elapsed,
      hr: 160 + i * 2, maxHr: 170 + i * 2, target: 1000, unit: 1, weight: null,
      runMetres: 1000, metres: null, count: null, watts: null, ergPace: null,
      gpsPace: rSec, targetPace: rSec,
    });
    elapsed += rSec;

    const rx1 = roxSecs[roxIdx++];
    splits.push({
      index: idx++, phase: 3, station: 0, round: i, name: 'Roxzone',
      label: 'Roxzone', seconds: rx1, elapsed: rx1, start: elapsed,
      hr: 156 + i, maxHr: 165 + i, target: null, unit: 0, weight: null,
      runMetres: null, metres: null, count: null, watts: null, ergPace: null,
      gpsPace: null, targetPace: null,
    });
    elapsed += rx1;

    const st = stationSpecs[i];
    splits.push({
      index: idx++, phase: 2, station: st.id, round: i, name: st.name,
      label: `${st.name} / ${st.target}${st.unit === 2 ? 'reps' : 'm'}`,
      seconds: st.sec, elapsed: st.sec, start: elapsed,
      hr: st.hr, maxHr: st.hr + 7, target: st.target, unit: st.unit, weight: st.weight,
      runMetres: null,
      metres: st.metres !== null ? { value: st.metres, source: st.src } : null,
      count: st.count !== null ? { value: st.count, source: st.src } : null,
      watts: st.watts ?? null, ergPace: st.ergPace ?? null,
      gpsPace: null, targetPace: null,
    });
    elapsed += st.sec;

    if (i < 7) {
      const rx2 = roxSecs[roxIdx++];
      splits.push({
        index: idx++, phase: 3, station: 0, round: i, name: 'Roxzone',
        label: 'Roxzone', seconds: rx2, elapsed: rx2, start: elapsed,
        hr: 158 + i, maxHr: 168 + i, target: null, unit: 0, weight: null,
        runMetres: null, metres: null, count: null, watts: null, ergPace: null,
        gpsPace: null, targetPace: null,
      });
      elapsed += rx2;
    }
  }

  const stations: StationSummary[] = stationSpecs.map(st => ({
    name: st.name, station: st.id, laps: 1, seconds: st.sec, hr: st.hr,
    metres: st.metres !== null ? { value: st.metres, coverage: 1, sources: [st.src] } : { value: 0, coverage: 0, sources: [] },
    count: st.count !== null ? { value: st.count, coverage: 1, sources: [st.src] } : { value: 0, coverage: 0, sources: [] },
    countUnit: [1, 5].includes(st.id) ? 'strokes' : st.id === 6 ? 'steps' : 'reps',
    weights: st.weight !== null ? [st.weight] : [],
    weightedLaps: st.weight !== null ? 1 : 0,
    watts: st.watts ? [st.watts] : [],
    ergPaces: st.ergPace ? [st.ergPace] : [],
    distanceVolume: st.metres && st.weight && [2, 3, 6, 7].includes(st.id) ? st.metres * st.weight * (st.id === 6 ? 2 : 1) : 0,
    repVolume: st.count && st.weight && [7, 8].includes(st.id) ? st.count * st.weight : 0,
    distanceVolumeCoverage: st.metres && st.weight && [2, 3, 6, 7].includes(st.id) ? 1 : 0,
    repVolumeCoverage: st.count && st.weight && [7, 8].includes(st.id) ? 1 : 0,
  }));

  const runTotal = runSpecs.reduce((a, b) => a + b, 0);
  const stationTotal = stationSpecs.reduce((a, b) => a + b.sec, 0);
  const roxTotal = roxSecs.reduce((a, b) => a + b, 0);
  const records: { time: number; hr: number | null; phase: number | null }[] = [];
  for (const s of splits) {
    const start = s.start ?? 0;
    for (let t = 0; t < s.seconds; t += 15) {
      const wave = Math.round(Math.sin((start + t) / 180) * 3);
      records.push({ time: start + t, hr: (s.hr ?? 160) + wave, phase: s.phase });
    }
  }
  const mid = Math.floor(splits.length / 2);
  const compRunIdx = [2, 3, 4, 6]; // runs after Sled Push, Sled Pull, BBJ, Lunges (run index 2,3,4,7)
  const compSecs = [runSpecs[2], runSpecs[3], runSpecs[4], runSpecs[7]].reduce((a, b) => a + b, 0);

  return {
    title: 'Resiliento - HYROX · Singles · Men Open',
    division: 'Singles · Men Open',
    date: '2026-11-28T09:30:00.000Z',
    recognized: true,
    warnings: ['Sample HYROX race loaded for preview. Drop your own Garmin .zip or .fit file anytime.'],
    totalSeconds: elapsed,
    workoutSeconds: elapsed,
    elapsedSeconds: elapsed,
    nativeMetres: 8580,
    nativeHr: 171,
    calories: 985,
    phases: [
      { phase: 1, name: 'Run', seconds: runTotal, hr: 167, laps: 8 },
      { phase: 2, name: 'Station', seconds: stationTotal, hr: 175, laps: 8 },
      { phase: 3, name: 'Roxzone', seconds: roxTotal, hr: 162, laps: 15 },
    ],
    splits,
    stations,
    pace: { seconds: runTotal / 8, source: 'GPS', coverage: 8, total: 8, drift: runSpecs[7] - runSpecs[0] },
    halfSplits: {
      first: splits.slice(0, mid).reduce((a, s) => a + s.seconds, 0),
      second: splits.slice(splits.length - mid).reduce((a, s) => a + s.seconds, 0),
    },
    compromisedPace: { seconds: compSecs / compRunIdx.length, source: 'GPS', laps: 4 },
    slowestStation: { name: 'Wall Balls', station: 8, seconds: 294, index: 31 },
    records,
  };
}
