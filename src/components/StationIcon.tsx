import { STATION_ICONS } from '@/lib/station-icons';

export function StationIcon({ station, size = 30, className = '' }: { station: number; size?: number; className?: string }) {
  const glyph = STATION_ICONS[station] || STATION_ICONS[9];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {glyph.fills?.map((d, i) => <path key={`f-${i}`} d={d} fill="currentColor" stroke="none" />)}
      {glyph.strokes.map((d, i) => <path key={`s-${i}`} d={d} />)}
    </svg>
  );
}
