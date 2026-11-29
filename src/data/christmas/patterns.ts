// Turns a Christmas design into a pattern for each craft: DMC threads for cross stitch, the
// nearest Perler beads, plain colours for pixel art and yarn. Pure TypeScript, so the same code
// runs at build time (pages, images) and in the browser (PDF and image downloads).

import dmcFile from '../../palettes/dmc.json';
import perlerFile from '../../palettes/perler.json';
import { deltaE2000, hexToRgb, rgbToLab } from '../../engine/color';
import { EMPTY } from '../../engine/map-palette';
import type { Pattern, PatternColor } from '../../engine/pattern';
import { blockStacks, finishedSize, skeinsNeeded } from '../../engine/stats';
import { COLOURS, type ColourChar, type Design } from './designs';

export type Craft = 'cross-stitch' | 'perler' | 'pixel' | 'crochet';

const dmc = new Map(dmcFile.colors.map((c) => [c.code, c]));
const perler = perlerFile.colors.map((c) => ({ ...c, lab: rgbToLab(hexToRgb(c.hex)) }));

/** The Perler bead closest to a DMC thread, judged by eye (CIEDE2000). */
function nearestPerler(hex: string) {
  const lab = rgbToLab(hexToRgb(hex));
  let best = perler[0];
  let bestD = Infinity;
  for (const p of perler) {
    const d = deltaE2000(lab, p.lab);
    if (d < bestD) { bestD = d; best = p; }
  }
  return best;
}

/** The material for one design colour, per craft. */
function material(ch: ColourChar, craft: Craft): Omit<PatternColor, 'count'> {
  const c = COLOURS[ch];
  const thread = dmc.get(c.dmc)!;
  if (craft === 'cross-stitch') return { palette: -1, code: thread.code, name: thread.name, hex: thread.hex };
  if (craft === 'perler') {
    const bead = nearestPerler(thread.hex);
    return { palette: -1, code: bead.code, name: bead.name, hex: bead.hex };
  }
  return { palette: -1, code: thread.hex, name: c.name, hex: thread.hex };
}

/** The design as a pattern for one craft: cells index the colours, most-used first. */
export function designPattern(design: Design, craft: Craft): Pattern {
  const height = design.rows.length;
  const width = design.rows[0].length;
  const counts = new Map<string, number>();
  for (const row of design.rows) for (const ch of row) if (ch !== '.') counts.set(ch, (counts.get(ch) ?? 0) + 1);
  // Several design colours can map to the same bead; merge them.
  const byCode = new Map<string, { colour: Omit<PatternColor, 'count'>; count: number; chars: string[] }>();
  for (const [ch, n] of counts) {
    const m = material(ch as ColourChar, craft);
    const entry = byCode.get(m.code) ?? { colour: m, count: 0, chars: [] };
    entry.count += n;
    entry.chars.push(ch);
    byCode.set(m.code, entry);
  }
  const entries = [...byCode.values()].sort((a, b) => b.count - a.count);
  const index = new Map<string, number>();
  entries.forEach((e, i) => e.chars.forEach((ch) => index.set(ch, i)));
  const cells = new Uint16Array(width * height);
  design.rows.forEach((row, y) => [...row].forEach((ch, x) => (cells[y * width + x] = ch === '.' ? EMPTY : index.get(ch)!)));
  const colors = entries.map((e) => ({ ...e.colour, count: e.count }));
  return { width, height, cells, colors, empty: width * height - colors.reduce((s, c) => s + c.count, 0) };
}

export const stitchCount = (design: Design) => design.rows.reduce((s, r) => s + [...r].filter((c) => c !== '.').length, 0);
export const colourCount = (design: Design) => new Set(design.rows.join('').replace(/\./g, '')).size;

/** Beginner: few colours and a small area. */
export function difficulty(design: Design): 'Beginner' | 'Intermediate' {
  return colourCount(design) <= 4 && stitchCount(design) <= 260 ? 'Beginner' : 'Intermediate';
}

/** Finished size on Aida, rounded for display: "1.1 × 1.2 in (2.9 × 3.1 cm)". */
export function sizeOn(design: Design, count: number) {
  const s = finishedSize(design.rows[0].length, design.rows.length, count);
  return `${s.inches[0].toFixed(1)} × ${s.inches[1].toFixed(1)} in (${s.cm[0].toFixed(1)} × ${s.cm[1].toFixed(1)} cm)`;
}

/** Perler: 5 mm beads, 29 × 29 pegs to a large square pegboard. */
export function perlerSize(design: Design) {
  const w = design.rows[0].length;
  const h = design.rows.length;
  const boards = Math.ceil(w / 29) * Math.ceil(h / 29);
  return { cm: `${(w * 0.5).toFixed(1)} × ${(h * 0.5).toFixed(1)} cm`, boards };
}

export { blockStacks, skeinsNeeded };

/**
 * Tapestry crochet, row by row from the bottom: each row as runs of one colour, in working
 * order. Odd rows (right side) go right to left, even rows left to right. Empty cells are the
 * background colour.
 */
export function crochetRows(design: Design) {
  const name = (ch: string) => (ch === '.' ? 'background' : COLOURS[ch as ColourChar].name.toLowerCase());
  return [...design.rows].reverse().map((row, i) => {
    const cells = i % 2 === 0 ? [...row].reverse() : [...row];
    const runs: { colour: string; count: number }[] = [];
    for (const ch of cells) {
      const last = runs[runs.length - 1];
      if (last && last.colour === name(ch)) last.count++;
      else runs.push({ colour: name(ch), count: 1 });
    }
    return { row: i + 1, side: i % 2 === 0 ? 'right side, right to left' : 'wrong side, left to right', runs };
  });
}
