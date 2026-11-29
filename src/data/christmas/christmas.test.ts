import { describe, expect, it } from 'vitest';
import dmc from '../../palettes/dmc.json';
import perler from '../../palettes/perler.json';
import { COLOURS, designs } from './designs';
import { colourCount, designPattern, difficulty, stitchCount } from './patterns';
import { cleanText, textPattern } from './text-pattern';
import { EMPTY } from '../../engine/map-palette';
import { STITCH_FONT } from '../stitch-font';

const dmcCodes = new Set(dmc.colors.map((c) => c.code));

describe('Christmas designs', () => {
  it('have unique slugs', () => {
    expect(new Set(designs.map((d) => d.slug)).size).toBe(designs.length);
  });

  it.each(designs.map((d) => [d.slug, d] as const))('%s is a rectangle of known colours', (_, d) => {
    expect(new Set(d.rows.map((r) => r.length)).size).toBe(1);
    for (const ch of d.rows.join('')) if (ch !== '.') expect(ch in COLOURS, `unknown colour ${ch}`).toBe(true);
    expect(stitchCount(d)).toBeGreaterThan(0);
  });

  it('use only real DMC threads', () => {
    for (const c of Object.values(COLOURS)) expect(dmcCodes.has(c.dmc), c.dmc).toBe(true);
  });

  it('turn into patterns whose counts add up', () => {
    for (const d of designs) {
      for (const craft of ['cross-stitch', 'perler', 'pixel', 'crochet'] as const) {
        const p = designPattern(d, craft);
        expect(p.colors.reduce((s, c) => s + c.count, 0)).toBe(stitchCount(d));
        expect(p.cells.filter((c) => c === EMPTY).length).toBe(p.empty);
        expect(p.colors.length).toBeLessThanOrEqual(colourCount(d));
      }
    }
  });

  it('map to real Perler beads', () => {
    const codes = new Set(perler.colors.map((c) => c.code));
    for (const d of designs) for (const c of designPattern(d, 'perler').colors) expect(codes.has(c.code)).toBe(true);
  });

  it('are rated by size and colours', () => {
    expect(difficulty(designs.find((d) => d.slug === 'candy-cane')!)).toBe('Beginner');
    expect(difficulty(designs.find((d) => d.slug === 'santa-face')!)).toBe('Intermediate');
  });
});

describe('text patterns', () => {
  it('stitch every letter and digit', () => {
    for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') expect(ch in STITCH_FONT, ch).toBe(true);
  });

  it('drop characters the alphabet has no stitches for', () => {
    expect(cleanText('Émma 2026 ☃')).toBe('MMA 2026');
  });

  it('centre two lines inside a border', () => {
    const rows = textPattern({ lines: ['Ava', '2026'], colour: 'R', border: 'holly' });
    expect(new Set(rows.map((r) => r.length)).size).toBe(1);
    expect(rows[0].slice(0, 5)).toBe('.G.G.');
    expect(rows.join('')).toContain('R');
  });

  it('fall back to NOEL when empty', () => {
    expect(textPattern({ lines: ['', ''], colour: 'G', border: 'none' }).join('')).toContain('G');
  });
});
