// Renders every Christmas design into public/images/christmas/ as:
//   {slug}-cross-stitch-pattern.png  stitches on Aida (the "As made" look)
//   {slug}-perler-bead-pattern.png   ironed-flat beads on a pale board
//   {slug}-pixel-art.png             crisp pixels
// plus tall 1000 × 1500 Pinterest pins into public/images/christmas/pins/ (served, so Pinterest's bulk upload can fetch them).
// Run with `npm run render:christmas` after changing a design.
// `--sheet <file>` also writes a contact sheet of every design, for checking the drawings.

import { build } from 'esbuild';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public/images/christmas');
const pins = path.join(root, 'public/images/christmas/pins');
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(pins, { recursive: true });
const sheetArg = process.argv.indexOf('--sheet');
const sheetFile = sheetArg > 0 ? process.argv[sheetArg + 1] : null;

const bundle = path.join(root, 'node_modules/.cache/patternsquare-christmas.mjs');
await build({
  stdin: {
    contents: `
      export { designs } from './src/data/christmas/designs';
      export { designPattern, difficulty, colourCount } from './src/data/christmas/patterns';
      export { EMPTY } from './src/engine/map-palette';
      export { layoutStitches, crossPath } from './src/data/stitch-font';
    `,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  logLevel: 'error',
});
const lib = await import(pathToFileURL(bundle).href);

const AIDA = '#efece3';
const MAT = '#161c1a';
const BONE = '#e3e2da';
const GOLD = '#f0c419';
// A pale grey-blue ground for beads and pixels, so white beads and pixels still show.
const BOARD = '#d5dbe0';

/** Cross stitches on Aida, as the tool's "As made" view draws them. */
function stitchSvg(p, cell, pad = cell) {
  const w = p.width * cell + pad * 2;
  const h = p.height * cell + pad * 2;
  const inset = cell * 0.1;
  const r = cell * 0.08;
  let holes = '';
  for (let y = 0; y <= p.height + 2; y++) for (let x = 0; x <= p.width + 2; x++) holes += `M${x * cell - r + pad - cell} ${y * cell + pad - cell}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
  const parts = [`<rect width="${w}" height="${h}" fill="${AIDA}"/>`, `<path d="${holes}" fill="rgba(26,32,30,0.16)"/>`];
  p.colors.forEach((c, k) => {
    let d = '';
    let sheen = '';
    for (let i = 0; i < p.cells.length; i++) {
      if (p.cells[i] !== k) continue;
      const x = (i % p.width) * cell + pad;
      const y = Math.floor(i / p.width) * cell + pad;
      d += `M${x + inset} ${y + inset}L${x + cell - inset} ${y + cell - inset}M${x + cell - inset} ${y + inset}L${x + inset} ${y + cell - inset}`;
      sheen += `M${x + cell - inset * 1.4} ${y + inset * 1.4}L${x + inset * 1.4} ${y + cell - inset * 1.4}`;
    }
    parts.push(`<path d="${d}" stroke="${c.hex}" stroke-width="${cell * 0.36}" stroke-linecap="round" fill="none"/>`);
    parts.push(`<path d="${sheen}" stroke="rgba(255,255,255,0.22)" stroke-width="${cell * 0.08}" stroke-linecap="round" fill="none"/>`);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${parts.join('')}</svg>`, w, h };
}

/** Ironed beads: rounded squares touching, each with a small hole, on a pale pegboard. */
function beadSvg(p, cell, pad = cell) {
  const w = p.width * cell + pad * 2;
  const h = p.height * cell + pad * 2;
  const parts = [`<rect width="${w}" height="${h}" fill="${BOARD}"/>`];
  let pegs = '';
  for (let y = 0; y < p.height + 2; y++) for (let x = 0; x < p.width + 2; x++) pegs += `M${x * cell + pad - cell + cell / 2 - cell * 0.12} ${y * cell + pad - cell + cell / 2}a${cell * 0.12} ${cell * 0.12} 0 1 0 ${cell * 0.24} 0a${cell * 0.12} ${cell * 0.12} 0 1 0 ${-cell * 0.24} 0`;
  parts.push(`<path d="${pegs}" fill="rgba(26,32,30,0.1)"/>`);
  p.colors.forEach((c, k) => {
    let d = '';
    let holes = '';
    for (let i = 0; i < p.cells.length; i++) {
      if (p.cells[i] !== k) continue;
      const x = (i % p.width) * cell + pad;
      const y = Math.floor(i / p.width) * cell + pad;
      d += `M${x + cell * 0.06} ${y + cell / 2}a${cell * 0.44} ${cell * 0.44} 0 1 0 ${cell * 0.88} 0a${cell * 0.44} ${cell * 0.44} 0 1 0 ${-cell * 0.88} 0`;
      holes += `M${x + cell / 2 - cell * 0.15} ${y + cell / 2}a${cell * 0.15} ${cell * 0.15} 0 1 0 ${cell * 0.3} 0a${cell * 0.15} ${cell * 0.15} 0 1 0 ${-cell * 0.3} 0`;
    }
    parts.push(`<path d="${d}" fill="${c.hex}"/>`);
    parts.push(`<path d="${holes}" fill="rgba(0,0,0,0.28)"/>`);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${parts.join('')}</svg>`, w, h };
}

/** Flat pixels with a 1 px gap of the ground between them, like a printed grid. */
function pixelSvg(p, cell, pad = cell) {
  const w = p.width * cell + pad * 2;
  const h = p.height * cell + pad * 2;
  const parts = [`<rect width="${w}" height="${h}" fill="${BOARD}"/>`];
  p.colors.forEach((c, k) => {
    let d = '';
    for (let i = 0; i < p.cells.length; i++) {
      if (p.cells[i] !== k) continue;
      d += `M${(i % p.width) * cell + pad} ${Math.floor(i / p.width) * cell + pad}h${cell}v${cell}h${-cell}z`;
    }
    parts.push(`<path d="${d}" fill="${c.hex}" shape-rendering="crispEdges"/>`);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${parts.join('')}</svg>`, w, h };
}

/** Text drawn as cross stitches, for the pins (no fonts needed). */
function stitchedText(text, colour, x, y, cell) {
  const { cells } = lib.layoutStitches(text);
  const d = cells.map((c) => lib.crossPath(c.x, c.y)).join('');
  return `<g transform="translate(${x} ${y}) scale(${cell})"><path d="${d}" stroke="${colour}" stroke-width="0.24" stroke-linecap="round" fill="none"/></g>`;
}

const sheet = [];
for (const design of lib.designs) {
  const widths = new Set(design.rows.map((r) => r.length));
  if (widths.size !== 1) throw new Error(`${design.slug}: rows have widths ${[...widths].join(', ')}`);
  const target = 640;
  const cross = lib.designPattern(design, 'cross-stitch');
  // Keep in step with imageSize() in src/data/christmas/categories.ts.
  const cell = Math.max(12, Math.floor(target / Math.max(cross.width, cross.height)));
  const files = {
    'cross-stitch-pattern': stitchSvg(cross, cell),
    'perler-bead-pattern': beadSvg(lib.designPattern(design, 'perler'), cell),
    'pixel-art': pixelSvg(lib.designPattern(design, 'pixel'), cell),
  };
  for (const [kind, img] of Object.entries(files)) {
    await sharp(Buffer.from(img.svg)).png({ compressionLevel: 9 }).toFile(path.join(out, `${design.slug}-${kind}.png`));
  }

  // Pin: 1000 × 1500, the stitched design on the mat with the name stitched below.
  const pinImg = stitchSvg(cross, Math.floor(820 / Math.max(cross.width, cross.height * 0.9)), 30);
  const label = design.name.toUpperCase().replace(/[^A-Z0-9 &!'.,-]/g, '');
  const labelCell = Math.min(14, 860 / lib.layoutStitches(label).width);
  const pin = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500"><rect width="1000" height="1500" fill="${MAT}"/>
    <image href="data:image/svg+xml;base64,${Buffer.from(pinImg.svg).toString('base64')}" x="${(1000 - Math.min(900, pinImg.w)) / 2}" y="80" width="${Math.min(900, pinImg.w)}" height="${Math.min(900, pinImg.w) * pinImg.h / pinImg.w}"/>
    ${stitchedText(label, BONE, (1000 - lib.layoutStitches(label).width * labelCell) / 2, 1130, labelCell)}
    ${stitchedText('FREE PATTERN', GOLD, (1000 - lib.layoutStitches('FREE PATTERN').width * 10) / 2, 1290, 10)}
    ${stitchedText('PATTERNSQUARE.COM', BONE, (1000 - lib.layoutStitches('PATTERNSQUARE.COM').width * 7) / 2, 1400, 7)}
  </svg>`;
  await sharp(Buffer.from(pin)).png().toFile(path.join(pins, `${design.slug}-pin.png`));
  sheet.push({ slug: design.slug, svg: files['cross-stitch-pattern'].svg });
  console.log(`${design.slug.padEnd(26)} ${cross.width}×${cross.height}, ${cross.colors.length} colours, ${lib.difficulty(design)}`);
}

if (sheetFile) {
  const tile = 260;
  const cols = 6;
  const tiles = await Promise.all(sheet.map(async (s) => sharp(Buffer.from(s.svg)).resize(tile, tile, { fit: 'contain', background: '#888' }).png().toBuffer()));
  const rows = Math.ceil(tiles.length / cols);
  await sharp({ create: { width: tile * cols, height: tile * rows, channels: 3, background: '#666' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % cols) * tile, top: Math.floor(i / cols) * tile })))
    .jpeg({ quality: 85 })
    .toFile(sheetFile);
  console.log('sheet:', sheetFile);
}
