// Builds a personalised text pattern: one or two lines in the stitch alphabet, centred, with an
// optional border. Used by the Christmas text tool and the ornament name personaliser.

import { layoutStitches, STITCH_FONT } from '../stitch-font';

export type Border = 'holly' | 'snowflake' | 'candy' | 'none';

export interface TextOptions {
  lines: string[];
  /** Design colour character (see COLOURS in designs.ts). */
  colour: 'R' | 'G' | 'Y' | 'N';
  border: Border;
}

export const TEXT_COLOURS = [
  { char: 'R', label: 'Red' },
  { char: 'G', label: 'Green' },
  { char: 'Y', label: 'Gold' },
  { char: 'N', label: 'Navy' },
] as const;

export const BORDERS: { id: Border; label: string }[] = [
  { id: 'holly', label: 'Holly' },
  { id: 'snowflake', label: 'Snowflakes' },
  { id: 'candy', label: 'Candy stripe' },
  { id: 'none', label: 'No border' },
];

/** Characters the alphabet can stitch; anything else is dropped. */
export const cleanText = (s: string) =>
  s.toUpperCase().split('').filter((ch) => ch in STITCH_FONT).join('').replace(/\s+/g, ' ').trim().slice(0, 14);

// Corner motifs, 5 × 5.
const HOLLY = ['.G.G.', 'GGGGG', '.GRG.', 'GGGGG', '.G.G.'];
const FLAKE = ['L.L.L', '.LLL.', 'LLLLL', '.LLL.', 'L.L.L'];

/** Returns the pattern as rows of design colour characters. */
export function textPattern({ lines, colour, border }: TextOptions): string[] {
  const words = lines.map(cleanText).filter(Boolean);
  if (!words.length) words.push('NOEL');
  const blocks = words.map((w) => {
    const { cells, width } = layoutStitches(w);
    const grid = Array.from({ length: 7 }, () => Array<string>(width).fill('.'));
    for (const c of cells) grid[c.y][c.x] = colour;
    return grid.map((r) => r.join(''));
  });
  const textWidth = Math.max(...blocks.map((b) => b[0].length));
  const inner: string[] = [];
  blocks.forEach((b, i) => {
    if (i) inner.push('.'.repeat(textWidth), '.'.repeat(textWidth));
    for (const row of b) {
      const left = Math.floor((textWidth - row.length) / 2);
      inner.push('.'.repeat(left) + row + '.'.repeat(textWidth - row.length - left));
    }
  });
  if (border === 'none') return inner;

  // Leave a gap of two stitches around the text, then the border.
  const gap = 2;
  const motif = border === 'holly' ? HOLLY : border === 'snowflake' ? FLAKE : null;
  const edge = motif ? 5 : 1;
  const w = textWidth + gap * 2 + edge * 2;
  const h = inner.length + gap * 2 + edge * 2;
  const grid = Array.from({ length: h }, () => Array<string>(w).fill('.'));
  inner.forEach((row, y) => [...row].forEach((ch, x) => (grid[y + edge + gap][x + edge + gap] = ch)));

  const lineColour = border === 'snowflake' ? 'L' : 'G';
  for (let x = 0; x < w; x++) {
    for (const y of motif ? [2, h - 3] : [0, h - 1]) {
      grid[y][x] = border === 'candy' ? (x % 4 < 2 ? 'R' : 'W') : x % 2 === 0 ? lineColour : '.';
    }
  }
  for (let y = 0; y < h; y++) {
    for (const x of motif ? [2, w - 3] : [0, w - 1]) {
      grid[y][x] = border === 'candy' ? (y % 4 < 2 ? 'R' : 'W') : y % 2 === 0 ? lineColour : '.';
    }
  }
  if (motif) {
    for (const [ox, oy] of [[0, 0], [w - 5, 0], [0, h - 5], [w - 5, h - 5]]) {
      motif.forEach((row, y) => [...row].forEach((ch, x) => (grid[oy + y][ox + x] = ch)));
    }
  }
  return grid.map((r) => r.join(''));
}
