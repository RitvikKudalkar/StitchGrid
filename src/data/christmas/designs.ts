// The Christmas pattern library (docs/christmans-plan.md): original designs, drawn here as
// grids of characters, one per stitch, bead or pixel. Each character is a colour from COLOURS;
// '.' is left empty. One design feeds the cross stitch, Perler, pixel art and crochet pages.
// Rows may omit trailing dots; they are padded to the widest row.

import { layoutStitches } from '../stitch-font';

/** Each colour as a DMC thread, with a plain name for yarn and pixel art. */
export const COLOURS = {
  R: { dmc: '321', name: 'Red' },
  r: { dmc: '815', name: 'Dark red' },
  P: { dmc: '3326', name: 'Pink' },
  G: { dmc: '699', name: 'Green' },
  g: { dmc: '703', name: 'Light green' },
  D: { dmc: '890', name: 'Dark green' },
  Y: { dmc: '725', name: 'Gold' },
  y: { dmc: '676', name: 'Light gold' },
  O: { dmc: '740', name: 'Orange' },
  W: { dmc: 'White', name: 'White' },
  w: { dmc: '762', name: 'Light grey' },
  E: { dmc: '414', name: 'Grey' },
  K: { dmc: '310', name: 'Black' },
  B: { dmc: '433', name: 'Brown' },
  b: { dmc: '436', name: 'Tan' },
  T: { dmc: '738', name: 'Cream' },
  S: { dmc: '945', name: 'Skin' },
  L: { dmc: '3755', name: 'Light blue' },
  N: { dmc: '336', name: 'Navy' },
} as const;

export type ColourChar = keyof typeof COLOURS;

export type DesignGroup = 'bauble' | 'snowflake' | 'character' | 'decoration' | 'text';

export interface Design {
  /** URL part: /christmas/{slug}-cross-stitch */
  slug: string;
  name: string;
  group: DesignGroup;
  /** One or two sentences about the design, for its page. */
  about: string;
  rows: string[];
  /** Good as a round hoop ornament (shown on the ornament page). */
  ornament?: boolean;
  /** Few enough colours per row for tapestry crochet (shown on the crochet page). */
  crochet?: boolean;
}

// ---------- Helpers for generated designs ----------

const pad = (rows: string[]) => {
  const w = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => r.padEnd(w, '.'));
};

/** Fills a mask ('#' cells) with a painter function. */
function paint(mask: string[], painter: (x: number, y: number) => string) {
  return pad(mask).map((row, y) => [...row].map((c, x) => (c === '#' ? painter(x, y) : '.')).join(''));
}

/** Mirrors an octant (cells as [row, col] from the top-left, centre at size-1) into 8-fold symmetry. */
function octant(size: number, cells: [number, number][], colour: string, centre = colour) {
  const n = size * 2 - 1;
  const grid = Array.from({ length: n }, () => Array<string>(n).fill('.'));
  const c = size - 1;
  for (const [r, col] of cells) {
    for (const [a, b] of [[r, col], [col, r]]) {
      for (const [y, x] of [[a, b], [a, n - 1 - b], [n - 1 - a, b], [n - 1 - a, n - 1 - b]]) grid[y][x] = colour;
    }
  }
  grid[c][c] = centre;
  return grid.map((row) => row.join(''));
}

// A bauble: hook, cap and a round body 13 across.
const BAUBLE = [
  '......#.#',
  '.......#',
  '......###',
  '......###',
  '.....#####',
  '...#########',
  '..###########',
  '..###########',
  '.#############',
  '.#############',
  '.#############',
  '.#############',
  '.#############',
  '..###########',
  '..###########',
  '...#########',
  '.....#####',
];
function bauble(body: (x: number, y: number) => string) {
  return paint(BAUBLE, (x, y) => {
    if (y <= 1) return 'E';
    if (y <= 3) return 'Y';
    // A small highlight, top left, makes the bauble look round.
    if ((y === 7 && x === 4) || (y === 8 && x === 3)) return 'W';
    return body(x, y);
  });
}

function textRows(text: string, colour: string) {
  const { cells, width, height } = layoutStitches(text);
  const grid = Array.from({ length: height }, () => Array<string>(width).fill('.'));
  for (const c of cells) grid[c.y][c.x] = colour;
  return grid.map((r) => r.join(''));
}

/** Text in two colours a letter at a time, with a holly sprig above. */
function stackText(lines: string[], colours: string[], border = true) {
  const blocks = lines.map((line, i) => {
    const { cells, width } = layoutStitches(line);
    const grid = Array.from({ length: 7 }, () => Array<string>(width).fill('.'));
    for (const c of cells) grid[c.y][c.x] = colours[(c.letter + i) % colours.length];
    return grid.map((r) => r.join(''));
  });
  const width = Math.max(...blocks.map((b) => b[0].length));
  const centre = (row: string) => {
    const left = Math.floor((width - row.length) / 2);
    return '.'.repeat(left) + row + '.'.repeat(width - row.length - left);
  };
  const rows: string[] = [];
  blocks.forEach((b, i) => {
    if (i) rows.push('.'.repeat(width), '.'.repeat(width));
    rows.push(...b.map(centre));
  });
  if (!border) return rows;
  const w = width + 4;
  const line = (y: number) => [...Array(w)].map((_, x) => ((x + y) % 4 === 0 ? 'R' : 'G')).join('');
  return [line(0), '.'.repeat(w), ...rows.map((r) => `..${r}..`), '.'.repeat(w), line(1)];
}

// ---------- The designs ----------

export const designs: Design[] = [
  {
    slug: 'red-bauble',
    name: 'Red bauble',
    group: 'bauble',
    ornament: true,
    crochet: true,
    about: 'A classic red bauble with a white band and a gold stripe. Two colours plus the cap, so it is a good first ornament.',
    rows: bauble((x, y) => (y === 9 || y === 10 ? 'W' : y === 12 ? 'Y' : 'R')),
  },
  {
    slug: 'green-polka-dot-bauble',
    name: 'Green polka dot bauble',
    group: 'bauble',
    ornament: true,
    crochet: true,
    about: 'A green bauble scattered with gold dots. The dots fall on a regular grid, so they are quick to count.',
    rows: bauble((x, y) => ((x + y) % 4 === 0 && y % 2 === 0 ? 'Y' : 'G')),
  },
  {
    slug: 'striped-bauble',
    name: 'Striped bauble',
    group: 'bauble',
    ornament: true,
    crochet: true,
    about: 'Diagonal stripes in red, white and green, like a candy cane wrapped into a ball.',
    rows: bauble((x, y) => ['R', 'R', 'W', 'G', 'G', 'W'][(x + y) % 6]),
  },
  {
    slug: 'blue-snowflake-bauble',
    name: 'Blue snowflake bauble',
    group: 'bauble',
    ornament: true,
    about: 'A navy bauble with a small white snowflake in the middle, for a frosty, less traditional tree.',
    rows: bauble((x, y) => {
      const dx = Math.abs(x - 7);
      const dy = Math.abs(y - 10);
      const flake = (dx === 0 && dy <= 2) || (dy === 0 && dx <= 2) || (dx === dy && dx <= 1);
      return flake ? 'W' : 'N';
    }),
  },
  {
    slug: 'gold-zigzag-bauble',
    name: 'Gold zigzag bauble',
    group: 'bauble',
    ornament: true,
    crochet: true,
    about: 'A gold bauble with a red zigzag band, a bright one to hang near the lights.',
    rows: bauble((x, y) => {
      const zig = 9 + Math.abs((x % 4) - 2);
      return y === zig || y === zig + 1 ? 'R' : 'Y';
    }),
  },
  {
    slug: 'christmas-tree',
    name: 'Christmas tree',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A three-tier tree with a gold star, red and gold baubles, and a trunk in a red pot.',
    rows: pad([
      '........Y',
      '.......YYY',
      '........Y',
      '........G',
      '.......GGG',
      '......GGRGG',
      '.....GGGGGGG',
      '......GGGGG',
      '.....GGYGGGG',
      '....GGGGGGRGG',
      '...GGGGGGGGGGG',
      '.....GGGGGGG',
      '....GGRGGGGYG',
      '...GGGGGGGGGGG',
      '..GGGYGGGGGGRGG',
      '.GGGGGGGGGGGGGGG',
      '.......BBB',
      '.......BBB',
      '......rrrrr',
      '......rrrrr',
    ]),
  },
  {
    slug: 'christmas-star',
    name: 'Christmas star',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A bold five-pointed gold star with an orange outline, for the top of a card or a small hoop.',
    rows: (() => {
      const star = pad([
        '.......#',
        '......###',
        '......###',
        '.....#####',
        '###############',
        '.#############',
        '..###########',
        '...#########',
        '...#########',
        '..###########',
        '..#####.#####',
        '.####.....####',
        '.###.......###',
        '##...........##',
      ]);
      // Gold inside, orange where a star cell touches the outside.
      return star.map((row, y) => [...row].map((c, x) => {
        if (c !== '#') return '.';
        const edge = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => star[y + dy]?.[x + dx] !== '#');
        return edge ? 'O' : 'Y';
      }).join(''));
    })(),
  },
  {
    slug: 'snowman',
    name: 'Snowman',
    group: 'character',
    ornament: true,
    about: 'A snowman in a top hat and a red scarf, with a carrot nose and coal buttons.',
    rows: pad([
      '......KKK',
      '.....KKKKK',
      '.....KKKKK',
      '.....RRRRR',
      '...KKKKKKKKK',
      '....WWWWWWW',
      '...WWKWWWKWW',
      '...WWWWOOOWW',
      '....WWKKKWW',
      '...RRRRRRRRR',
      '...WWWWWWRRWW',
      '..WWWWWWWRRWWW',
      '.WWWWWWWWRRWWWW',
      '.WWWWWWKWWWWWW',
      '.WWWWWWWWWWWWW',
      '.wWWWWWKWWWWWw',
      '.wwWWWWWWWWWww',
      '..wwwWWWWWwww',
      '...wwwwwwwww',
    ]),
  },
  {
    slug: 'santa-face',
    name: 'Santa face',
    group: 'character',
    ornament: true,
    about: 'Santa with rosy cheeks, a white beard and a floppy hat with a pompom.',
    rows: pad([
      '...........WW',
      '.......RRRRWW',
      '.....RRRRRRR',
      '....RRRRRRRRR',
      '...WWWWWWWWWWW',
      '...WWWWWWWWWWW',
      '....SSSSSSSSS',
      '....SSKSSSKSS',
      '....PSSSSSSSP',
      '...WWWSSPSSWWW',
      '..WWWWWWWWWWWWW',
      '..WWWWWWRWWWWWW',
      '...WWWWWWWWWWW',
      '....wWWWWWWWw',
      '.....wWWWWWw',
      '......wWWWw',
      '.......www',
    ]),
  },
  {
    slug: 'reindeer',
    name: 'Reindeer',
    group: 'character',
    ornament: true,
    about: 'A reindeer face with branching antlers and a shiny red nose.',
    rows: pad([
      '..B.B.......B.B',
      '..BBB.......BBB',
      '...B.........B',
      '...BB.......BB',
      '....B.......B',
      '....BBBBBBBBB',
      '..BBBBBBBBBBBBB',
      '...BBBKBBBKBBB',
      '....BBBBBBBBB',
      '....BBTTTTTBB',
      '....BTTTRTTTB',
      '.....TTRRRTT',
      '......TTTTT',
      '.......TTT',
    ]),
  },
  {
    slug: 'gingerbread-man',
    name: 'Gingerbread man',
    group: 'character',
    ornament: true,
    about: 'A gingerbread man with white icing at his wrists and feet and red buttons.',
    rows: pad([
      '.....bbbbb',
      '....bbbbbbb',
      '....bbKbKbb',
      '....bbbbbbb',
      '....bbWWWbb',
      '.....bbbbb',
      '.bbbbbbbbbbbbb',
      'bWbbbbbRbbbbbWb',
      '.bbbbbbbbbbbbb',
      '....bbbbbbb',
      '....bbbRbbb',
      '....bbbbbbb',
      '...bbbbbbbbb',
      '...bbbb.bbbb',
      '..bbbb...bbbb',
      '..bWbb...bbWb',
      '..bbb.....bbb',
    ]),
  },
  {
    slug: 'candy-cane',
    name: 'Candy cane',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A candy cane in diagonal red and white stripes. Only two colours, so it is quick to stitch.',
    rows: paint(
      ['....#####', '...#######', '..###...###', '..###...###', '..###....#', ...Array(14).fill('..###')],
      (x, y) => ((x + y) % 6 < 3 ? 'R' : 'W'),
    ),
  },
  {
    slug: 'christmas-stocking',
    name: 'Christmas stocking',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A red stocking with a white cuff, a green stripe and green heel and toe.',
    rows: pad([
      '..WWWWWWW',
      '..WWWWWWW',
      '..WWWWWWW',
      '..RRRRRRR',
      '..RRRRRRR',
      '..GGGGGGG',
      '..RRRRRRR',
      '..RRRRRRR',
      '..RRRRRRRR',
      '..GRRRRRRRRR',
      '..GRRRRRRRRGG',
      '...GRRRRRRRGG',
      '....RRRRRRGG',
    ]),
  },
  {
    slug: 'holly',
    name: 'Holly',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'Two spiky holly leaves with a cluster of red berries: a small motif for cards, napkins and corners.',
    rows: pad([
      '......RRR',
      '.....RRRRR',
      '......RRR',
      '..GGGG...GGGG',
      '.GGDGGG.GGGDGG',
      'GGGGDGG.GGDGGGG',
      '.GGGGDG.GDGGGG',
      'GGGGGGD.DGGGGGG',
      '.GGGGGG.GGGGGG',
      '..GGGGG.GGGGG',
      '...GGG...GGG',
      '....G.....G',
    ]),
  },
  {
    slug: 'christmas-wreath',
    name: 'Christmas wreath',
    group: 'decoration',
    ornament: true,
    about: 'A round wreath of mixed greens with red berries and a red bow at the bottom.',
    rows: (() => {
      const n = 17;
      const c = 8;
      const rows: string[] = [];
      for (let y = 0; y < n; y++) {
        let row = '';
        for (let x = 0; x < n; x++) {
          const d = Math.hypot(x - c, y - c);
          // The bow, over the bottom of the ring.
          const bow = (y === 14 && (x === 6 || x === 7 || x === 9 || x === 10)) || (y === 15 && x >= 6 && x <= 10) || (y === 16 && (x === 7 || x === 9));
          if (bow) row += 'R';
          else if (d >= 4.5 && d <= 8.2) row += (x * 3 + y * 5) % 11 === 0 && d < 7.6 ? 'R' : (x * 7 + y * 3) % 5 === 0 ? 'D' : 'G';
          else row += '.';
        }
        rows.push(row);
      }
      return rows;
    })(),
  },
  {
    slug: 'snowflake',
    name: 'Snowflake',
    group: 'snowflake',
    ornament: true,
    crochet: true,
    about: 'An eight-armed snowflake with branches on every arm. One colour, so it works on any fabric colour.',
    rows: octant(8, [[0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [2, 5], [1, 5], [4, 5], [3, 5]], 'L', 'L'),
  },
  {
    slug: 'star-snowflake',
    name: 'Star snowflake',
    group: 'snowflake',
    ornament: true,
    crochet: true,
    about: 'A dense, star-like snowflake in navy with a white centre.',
    rows: octant(8, [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [3, 3], [4, 4], [5, 5], [6, 6], [4, 6], [5, 6], [2, 6], [0, 6], [0, 7]], 'N', 'W'),
  },
  {
    slug: 'lace-snowflake',
    name: 'Lace snowflake',
    group: 'snowflake',
    ornament: true,
    crochet: true,
    about: 'A light, lacy snowflake with a hollow square at its heart.',
    rows: octant(8, [[0, 7], [1, 7], [2, 7], [2, 6], [2, 5], [3, 4], [4, 4], [5, 5], [5, 6], [5, 7], [1, 3], [2, 2], [0, 4]], 'L', '.'),
  },
  {
    slug: 'red-mitten',
    name: 'Red mitten',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A red mitten with a white cuff and a little white knit pattern across the hand.',
    rows: pad([
      '....RRRRR',
      '...RRRRRRR',
      '...RRWRWRR',
      '...RRRRRRR',
      '.RR.RRRRRRR',
      'RRRRRRRWRRR',
      'RRRRRRWRWRR',
      '.RRRRRRRRRR',
      '..RRRRRRRRR',
      '...RRRRRRRR',
      '...RRRRRRRR',
      '...WWWWWWWW',
      '...WWWWWWWW',
      '...WWWWWWWW',
    ]),
  },
  {
    slug: 'christmas-present',
    name: 'Christmas present',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A wrapped present in green paper with gold dots, a red ribbon and a bow.',
    rows: pad([
      '.....RR.RR',
      '....R..R..R',
      '.....RRRRR',
      ...paint(Array(11).fill('.#############'), (x, y) => {
        if (x === 7 || y === 4) return 'R';
        if (y <= 1) return 'D';
        return (x + y) % 4 === 0 ? 'Y' : 'G';
      }),
    ]),
  },
  {
    slug: 'christmas-bell',
    name: 'Christmas bell',
    group: 'decoration',
    ornament: true,
    crochet: true,
    about: 'A gold bell with a red bow, an orange rim and a grey clapper.',
    rows: pad([
      '....RRR.RRR',
      '.....RRRRR',
      '......YYY',
      '.....YYYYY',
      '....YYYYYYY',
      '....YYYYYYY',
      '....YYyYYYY',
      '...YYYYYYYYY',
      '...YYyYYYYYY',
      '...YYYYYYYYY',
      '..YYYYYYYYYYY',
      '.YYYYYYYYYYYYY',
      'OOOOOOOOOOOOOOO',
      '......EEE',
    ]),
  },
  {
    slug: 'christmas-angel',
    name: 'Christmas angel',
    group: 'character',
    ornament: true,
    about: 'An angel with a gold halo, pale blue wings and a white gown with a gold hem.',
    rows: pad([
      '.....YYYYY',
      '......yyy',
      '.....ySSSy',
      '......SSS',
      'LL....SSS....LL',
      'LLL..WWWWW..LLL',
      'LLLLWWWWWWWLLLL',
      '.LLLWWWWWWWLLL',
      '..LLWWWWWWWLL',
      '...WWWWWWWWW',
      '...WWWWWWWWW',
      '..WWWWWWWWWWW',
      '..WWWWWWWWWWW',
      '.YYYYYYYYYYYYY',
    ]),
  },
  {
    slug: 'penguin',
    name: 'Penguin',
    group: 'character',
    ornament: true,
    about: 'A round penguin in a red scarf, with an orange beak and feet.',
    rows: pad([
      '....KKKKK',
      '...KKKKKKK',
      '...KWKKKWK',
      '...KKKOKKK',
      '...KKOOOKK',
      '...RRRRRRR',
      '..KKWWWWWKK',
      '.KKWWWWWWWKK',
      '.KKWWWWWWWKK',
      '.KKWWWWWWWKK',
      '..KWWWWWWWK',
      '..KKWWWWWKK',
      '...OOO.OOO',
    ]),
  },
  {
    slug: 'robin',
    name: 'Robin',
    group: 'character',
    ornament: true,
    about: 'A robin with a red breast, perched on a dark green branch.',
    rows: pad([
      '.......BBBB',
      '......BBBBBB',
      '......BBBBKBEE',
      '.....BBBBBRRR',
      '....BBBBBRRRRR',
      '...BBBBBBRRRRR',
      '..BBBBBBBRRRRR',
      '.BBBBBBBBTRRRR',
      'BBB.BBBBBTTTT',
      'BB...BBBTTTT',
      '......E..E',
      '..DDDDDDDDDDDDD',
    ]),
  },
  {
    slug: 'merry-christmas',
    name: 'Merry Christmas',
    group: 'text',
    crochet: true,
    about: 'MERRY CHRISTMAS in red and green capitals between two candy-stripe borders. Frame it, or stitch it on a card.',
    rows: stackText(['MERRY', 'CHRISTMAS'], ['R', 'G']),
  },
  {
    slug: 'noel',
    name: 'Noel',
    group: 'text',
    ornament: true,
    crochet: true,
    about: 'NOEL in bold red capitals with a candy-stripe border, small enough for a 4 inch hoop.',
    rows: stackText(['NOEL'], ['R']),
  },
  {
    slug: 'joy',
    name: 'Joy',
    group: 'text',
    ornament: true,
    crochet: true,
    about: 'JOY in green capitals: three letters, one colour, a perfect first text pattern.',
    rows: stackText(['JOY'], ['G']),
  },
  {
    slug: 'ho-ho-ho',
    name: 'Ho Ho Ho',
    group: 'text',
    crochet: true,
    about: 'HO HO HO in Santa red, stacked in three lines inside a candy-stripe border.',
    rows: stackText(['HO', 'HO', 'HO'], ['R']),
  },
  {
    slug: 'christmas-2026',
    name: 'Christmas 2026',
    group: 'text',
    ornament: true,
    crochet: true,
    about: 'The year 2026 in gold with a red and green border, to date an ornament or a card.',
    rows: stackText(['2026'], ['Y']),
  },
];

export const designBySlug = (slug: string) => designs.find((d) => d.slug === slug);

/** Plain one-colour text rows, for the text tool. */
export { textRows };
