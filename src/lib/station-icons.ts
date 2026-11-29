// Shared 48-unit exercise pictograms for the report and exported canvas.
export type StationGlyph = {
  strokes: string[];
  fills?: string[];
};

export const STATION_ICONS: Record<number, StationGlyph> = {
  // 0: Run — bold sprinter silhouette
  0: {
    fills: ['M31 11.5a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7Z'],
    strokes: [
      'M27 14l-5 11',
      'M22 25l10 3l-3 12',
      'M22 25l-7 8l-7-1',
      'M14 19l6-4l7-1l6 5l6-2',
    ],
  },
  // 1: SkiErg — Concept2 SkiErg mast, flywheel, and twin pull handles
  1: {
    fills: ['M37 34a2 2 0 1 0 0-4a2 2 0 1 0 0 4Z'],
    strokes: [
      'M37 26V9c0-2.5-1.5-4-4-4h-5',
      'M37 38v3M24 41h19',
      'M37 32m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
      'M28 5L11 24',
      'M31 7L18 30',
      'M8 22l5 4',
      'M15 28l5 4',
    ],
  },
  // 2: Sled Push — HYROX sled with push poles and forward arrow
  2: {
    strokes: [
      'M6 39h30c4 0 6-2 7-5',
      'M11 39l-2-22',
      'M17 39l-2-22',
      'M17 32h18v7H17z',
      'M21 26h10v6H21z',
      'M25 13h16m-5-5l5 5l-5 5',
    ],
  },
  // 3: Sled Pull — HYROX sled on right, taut tow rope, backward pull arrow
  3: {
    strokes: [
      'M43 39H23c-3 0-5-1.5-6-4',
      'M23 32h17v7H23z',
      'M27 26h9v6h-9z',
      'M38 32V19',
      'M23 35H7',
      'M23 13H7m5-5l-5 5l5 5',
    ],
  },
  // 4: Burpee Broad Jump — airborne horizontal leap over broad jump arc
  4: {
    fills: ['M34 12.5a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7Z'],
    strokes: [
      'M29 15.5l-10 6.5l-10 1.5',
      'M19 22l-4 7',
      'M29 15.5l7-3.5l5 1.5',
      'M9 39c8-8 22-8 30 0',
      'M35 39h4v-4',
      'M5 43h9M34 43h9',
    ],
  },
  // 5: RowErg — Concept2 RowErg monorail, seat, flywheel, PM5, and handle
  5: {
    fills: ['M38 27a2 2 0 1 0 0-4a2 2 0 1 0 0 4Z'],
    strokes: [
      'M38 25m-6.5 0a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0',
      'M35 19l-3-7h-4',
      'M5 35h33',
      'M9 35l-2 7M36 35l2 7',
      'M10 30h7',
      'M31.5 25H19',
      'M19 20.5v9',
    ],
  },
  // 6: Farmers Carry — twin round kettlebells
  6: {
    strokes: [
      'M9.5 20v-4a3.5 3.5 0 0 1 7 0v4',
      'M8.5 20.5h9c3.5 2.5 4.5 7 3.5 11.5c-.8 3.5-3 6-5.5 6.5h-5c-2.5-.5-4.7-3-5.5-6.5c-1-4.5 0-9 3.5-11.5Z',
      'M31.5 20v-4a3.5 3.5 0 0 1 7 0v4',
      'M30.5 20.5h9c3.5 2.5 4.5 7 3.5 11.5c-.8 3.5-3 6-5.5 6.5h-5c-2.5-.5-4.7-3-5.5-6.5c-1-4.5 0-9 3.5-11.5Z',
    ],
  },
  // 7: Sandbag Lunges — contoured HYROX sandbag with cinch straps and handles
  7: {
    strokes: [
      'M12 18h24c4.5 0 7 4 7 9s-2.5 9-7 9H12c-4.5 0-7-4-7-9s2.5-9 7-9Z',
      'M17 18v18M31 18v18',
      'M20 18v-3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3',
      'M9 24v6M39 24v6',
    ],
  },
  // 8: Wall Balls — stitched medicine ball, upward arc, and wall target
  8: {
    strokes: [
      'M41 5v38',
      'M35 9h6v9h-6',
      'M15 32m-8.5 0a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0',
      'M10.5 25c3 4 3 10 0 14',
      'M19.5 25c-3 4-3 10 0 14',
      'M19 21c2-5 6-8 12-9',
      'M27 9l4 3l-3 4',
    ],
  },
  // 9: Stations / Custom — barbell/dumbbell
  9: {
    strokes: ['M6 20v8M11 14v20M11 24h26M37 14v20M42 20v8'],
  },
  // 10: Total Time — stopwatch
  10: {
    strokes: ['M20 5h8M24 5v4M24 10a16 16 0 1 0 0 32a16 16 0 1 0 0-32M24 18v9l6 4'],
  },
  // 11: Heart Rate — clean geometric heart
  11: {
    strokes: ['M24 40S7 29.5 7 17.5A9.5 9.5 0 0 1 24 12.2A9.5 9.5 0 0 1 41 17.5C41 29.5 24 40 24 40Z'],
  },
};

export function drawStationIcon(c: CanvasRenderingContext2D, id: number, x: number, y: number, size: number, color: string) {
  const glyph = STATION_ICONS[id] || STATION_ICONS[9];
  c.save();
  c.translate(x, y);
  c.scale(size / 48, size / 48);
  if (glyph.fills) {
    c.fillStyle = color;
    for (const path of glyph.fills) c.fill(new Path2D(path));
  }
  c.strokeStyle = color;
  c.lineWidth = 2.8;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (const path of glyph.strokes) c.stroke(new Path2D(path));
  c.restore();
}
