// The Christmas category pages (docs/christmans-plan.md §1): what each one targets, which designs
// it shows, how they're drawn, and its how-to copy and questions.

import type { Faq } from '../schema';
import { designs, type Design } from './designs';
import type { Craft } from './patterns';

export interface Category {
  slug: string;
  /** Short name for tabs, cards and breadcrumbs. */
  short: string;
  /** Search title; the site name is added when it fits in 60 characters. */
  title: string;
  h1: string;
  description: string;
  lead: string;
  craft: Craft;
  /** Which picture of each design to show: its render file suffix. */
  image: 'cross-stitch-pattern' | 'perler-bead-pattern' | 'pixel-art';
  /** Section of the pattern page to link to. */
  anchor: string;
  designs: Design[];
  makeOwn?: { href: string; label: string };
  howTo: { heading: string; paragraphs: string[]; list?: string[] }[];
  faqs: Faq[];
  /** Extra content: the name personaliser or the full text tool. */
  tool?: 'personaliser' | 'text';
}

const n = designs.length;

export const categories: Category[] = [
  {
    slug: 'christmas-cross-stitch-patterns',
    short: 'Cross stitch',
    title: `${n} Free Christmas Cross Stitch Patterns (Printable PDF)`,
    h1: 'Free Christmas cross stitch patterns',
    description: `${n} free Christmas cross stitch patterns: baubles, Santa, snowmen, trees and lettering. Printable PDF with a symbol chart and DMC thread list.`,
    lead: 'Small, quick patterns for ornaments, cards and gifts. Each one prints as a PDF chart with symbols and a DMC thread list.',
    craft: 'cross-stitch',
    image: 'cross-stitch-pattern',
    anchor: 'cross-stitch',
    designs,
    makeOwn: { href: '/cross-stitch-pattern-maker?palette=christmas', label: 'Make your own Christmas pattern' },
    howTo: [
      {
        heading: 'What you need',
        paragraphs: ['Every pattern here is small, so a scrap of fabric and a few skeins are enough. Most use four colours or fewer.'],
        list: [
          '14-count Aida in white or cream, a little bigger than the design: add 2 inches (5 cm) on every side for the hoop.',
          'DMC stranded cotton in the colours on the key. One skein of each is plenty for any pattern here.',
          'A size 24 tapestry needle and a 4 or 5 inch hoop.',
        ],
      },
      {
        heading: 'How big will it be?',
        paragraphs: ['Divide the stitches by the fabric count. A 15-stitch bauble is just over 1 inch (2.7 cm) across on 14-count Aida, and under an inch on 18-count. Each pattern page lists the finished size for 14 and 18-count.'],
      },
      {
        heading: 'Stitching an ornament',
        paragraphs: ['Find the centre of your fabric and start from the middle of the chart. When the design is done, trim the fabric into a circle a little bigger than the stitching, back it with felt, and glue or stitch on a ribbon loop. A small hoop makes a ready-made frame.'],
      },
    ],
    faqs: [
      { question: 'Are these Christmas cross stitch patterns free?', answer: 'Yes. Every pattern is free to stitch, print and give as a gift, with no sign-up. Please link to the page rather than reposting the chart.' },
      { question: 'What fabric count should I use?', answer: '14-count Aida is easiest and makes the patterns about 1 to 1.5 inches across. 18-count makes them smaller and suits tiny ornaments and cards.' },
      { question: 'Which threads do I need?', answer: 'Each pattern lists its DMC numbers. Most need four colours or fewer, and one skein of each is more than enough.' },
      { question: 'Can I make a pattern from my own photo?', answer: 'Yes. The cross stitch pattern maker turns any photo into a chart, and its Christmas colours setting keeps it to festive reds, greens and golds.' },
      { question: 'Can I sell what I stitch?', answer: 'You may sell finished pieces you stitch from these patterns. Please don\'t sell or share the charts themselves; link to the page instead.' },
    ],
  },
  {
    slug: 'christmas-perler-bead-patterns',
    short: 'Perler beads',
    title: `${n} Christmas Perler Bead Patterns (Free, With Bead Counts)`,
    h1: 'Christmas Perler bead patterns',
    description: `${n} free Christmas Perler bead patterns sized for ornaments, with the bead colours and how many of each you need. Baubles, Santa, snowmen and more.`,
    lead: 'Ornament-sized designs that fit on one square pegboard, with the Perler colour and the bead count for each.',
    craft: 'perler',
    image: 'perler-bead-pattern',
    anchor: 'perler-beads',
    designs,
    makeOwn: { href: '/pixel-art-converter?palette=christmas', label: 'Make your own from a photo' },
    howTo: [
      {
        heading: 'What you need',
        paragraphs: ['Every design here fits on one large square pegboard (29 × 29 pegs), and most fit on a small one.'],
        list: [
          'Perler beads in the colours listed on the pattern page, matched to Perler\'s colour range.',
          'A large square pegboard, ironing paper and an iron.',
          'Ribbon or a hook if you want to hang it on the tree.',
        ],
      },
      {
        heading: 'How big will it be?',
        paragraphs: ['Perler beads are 5 mm across, so each bead adds half a centimetre. A 15-bead bauble comes out 7.5 cm (3 inches) wide, a good size for the tree.'],
      },
      {
        heading: 'Ironing tips',
        paragraphs: ['Iron on a medium setting through ironing paper, moving in slow circles for 10 to 20 seconds until the beads just fuse. Let it cool under a heavy book so it stays flat, then flip it and iron the back lightly.'],
      },
    ],
    faqs: [
      { question: 'Will these patterns work with Hama or Artkal beads?', answer: 'Yes. Hama midi and Artkal S beads are the same 5 mm size, so the grid is identical; just pick the nearest colours from your set.' },
      { question: 'How many beads do I need?', answer: 'Each pattern page lists every colour with its bead count. Most designs here use between 100 and 250 beads.' },
      { question: 'Do they fit on one pegboard?', answer: 'Yes. Every design is smaller than a large 29 × 29 square pegboard, and most fit a small one.' },
      { question: 'How do I hang them?', answer: 'Leave one bead out near the top before ironing to make a hole for a ribbon, or glue a hook to the back once it has cooled.' },
    ],
  },
  {
    slug: 'christmas-pixel-art',
    short: 'Pixel art',
    title: `Christmas Pixel Art: ${n} Free Grid Patterns`,
    h1: 'Christmas pixel art',
    description: 'Free Christmas pixel art on a grid: baubles, trees, Santa, snowmen and lettering. Copy them onto graph paper, into a game, or download a crisp PNG.',
    lead: 'Simple, festive pixel art on a printable grid. Download any design as a crisp image, or use the grid to copy it by hand.',
    craft: 'pixel',
    image: 'pixel-art',
    anchor: 'pixel-art',
    designs,
    makeOwn: { href: '/pixel-art-converter?palette=christmas', label: 'Turn a photo into Christmas pixel art' },
    howTo: [
      {
        heading: 'Ways to use them',
        paragraphs: ['Each design is a small grid of coloured squares, so it works anywhere you can colour squares.'],
        list: [
          'Colour it onto graph paper or a printed grid for a quiet Christmas activity.',
          'Use the image as a sprite, an emote, or an icon for a Christmas game.',
          'Build it in Minecraft, with LEGO or with beads: one square, one block or bead.',
        ],
      },
      {
        heading: 'Sizes',
        paragraphs: ['Most designs are about 15 pixels across, the classic small-sprite size. Download them scaled up and every pixel becomes a sharp square, so they stay crisp at any size.'],
      },
    ],
    faqs: [
      { question: 'Can I use this pixel art in my game or video?', answer: 'Yes, for personal and commercial projects. A link back to PatternSquare is appreciated but not required.' },
      { question: 'How do I keep it crisp when I make it bigger?', answer: 'Download the image from the pattern page, which draws each pixel as a sharp square. If you resize it yourself, choose nearest-neighbour scaling.' },
      { question: 'Can I make pixel art from my own photo?', answer: 'Yes. The pixel art converter turns any photo into pixel art, and its Christmas colours setting keeps it festive.' },
    ],
  },
  {
    slug: 'christmas-ornament-cross-stitch',
    short: 'Ornaments',
    title: 'Cross Stitch Ornament Patterns for Christmas (Free)',
    h1: 'Christmas ornament cross stitch patterns',
    description: 'Free cross stitch ornament patterns that fit 3 and 4 inch hoops, plus a name personaliser to add a name and year. Printable PDF charts with DMC threads.',
    lead: 'Small round-friendly designs that fit 3 and 4 inch hoops, and a personaliser to stitch a name and the year.',
    craft: 'cross-stitch',
    image: 'cross-stitch-pattern',
    anchor: 'cross-stitch',
    designs: designs.filter((d) => d.ornament),
    makeOwn: { href: '/cross-stitch-pattern-maker?palette=christmas', label: 'Make an ornament from a photo' },
    tool: 'personaliser',
    howTo: [
      {
        heading: 'Will it fit my hoop?',
        paragraphs: ['A 3 inch hoop holds about 42 stitches across on 14-count Aida, and a 4 inch hoop about 56. Every design here is 21 stitches or fewer, so each one fits a 3 inch hoop with room to spare, even with a name added.'],
      },
      {
        heading: 'Turning it into an ornament',
        paragraphs: ['Stitch the design centred in the hoop. Trim the fabric at the back to about half an inch (1 cm), run a gathering stitch around it and pull it tight, then glue felt over the back. Tie a ribbon to the hoop\'s screw for hanging.'],
      },
    ],
    faqs: [
      { question: 'What size hoop do I need?', answer: 'A 3 inch hoop fits every design here on 14-count Aida. Use a 4 inch hoop if you add a name and a border.' },
      { question: 'Can I add a name or year?', answer: 'Yes. Type it into the personaliser on this page and it makes a chart in the same stitch alphabet, with a border, ready to print.' },
      { question: 'What fabric count is best for ornaments?', answer: '14-count Aida for most, or 18-count to fit a longer name into a small hoop.' },
    ],
  },
  {
    slug: 'christmas-crochet-charts',
    short: 'Crochet charts',
    title: 'Christmas Tapestry Crochet Charts (Free, Row by Row)',
    h1: 'Christmas tapestry crochet charts',
    description: 'Free Christmas tapestry crochet charts with few colour changes, plus a row-by-row colour guide for each. For blankets, stockings and sweater motifs.',
    lead: 'Colour charts with only a few colour changes per row, each with a written row-by-row guide, for blanket squares, stockings and sweater motifs.',
    craft: 'crochet',
    image: 'pixel-art',
    anchor: 'crochet',
    designs: designs.filter((d) => d.crochet),
    makeOwn: { href: '/pixel-art-converter?palette=christmas', label: 'Make a chart from a photo' },
    howTo: [
      {
        heading: 'Reading a tapestry crochet chart',
        paragraphs: ['Each square is one single crochet stitch. Work from the bottom row up. In tapestry crochet you carry the colours you aren\'t using inside your stitches, so there are no floats at the back. The row-by-row guide on each pattern page lists the colours of every row in order.'],
      },
      {
        heading: 'Sizes',
        paragraphs: ['With worsted weight yarn and a 5 mm hook, single crochet is about 4 stitches to the inch. A 15-stitch motif is about 4 inches (10 cm) wide: a good square for a blanket, or a motif on a stocking. Repeat a motif across a row for a wider border.'],
      },
      {
        heading: 'Choosing designs',
        paragraphs: ['The charts here are the ones with four colours or fewer and short colour runs, which are the easiest to carry. Busier designs from the cross stitch collection work too, but need more colour changes.'],
      },
    ],
    faqs: [
      { question: 'Can I use these for C2C or mosaic crochet?', answer: 'They work for C2C (corner to corner), where each square is one tile; work them diagonally. Mosaic crochet needs two colours per row, so use the one and two-colour designs.' },
      { question: 'Which direction do I read the rows?', answer: 'From the bottom up. Right-side rows go right to left and wrong-side rows left to right, which is how the row guide lists them.' },
      { question: 'What yarn should I use?', answer: 'Any yarn works; worsted weight with a 5 mm hook is a comfortable start. Pick colours close to the ones on the chart.' },
    ],
  },
  {
    slug: 'christmas-text-cross-stitch',
    short: 'Names & text',
    title: 'Custom Name Cross Stitch Pattern for Christmas (Free)',
    h1: 'Custom name Christmas cross stitch',
    description: 'Type a name or message and get a free Christmas cross stitch pattern with a holly, snowflake or candy-stripe border. Printable PDF with DMC threads.',
    lead: 'Type a name, a year or a short message and get a stitchable chart with a festive border, ready to print.',
    craft: 'cross-stitch',
    image: 'cross-stitch-pattern',
    anchor: 'cross-stitch',
    designs: designs.filter((d) => d.group === 'text'),
    tool: 'text',
    howTo: [
      {
        heading: 'How it works',
        paragraphs: ['Every letter is 7 stitches tall in a clear capital alphabet, with a stitch between letters. Up to 14 characters fit on a line, and a second line works well for the year. Choose a colour and a border, then download the PDF.'],
      },
      {
        heading: 'Ideas',
        list: [
          'A name and year on a hoop ornament, as a gift tag that lasts.',
          'NOEL, JOY or PEACE in a 4 inch hoop.',
          'A family name and the year, framed as a Christmas keepsake.',
        ],
        paragraphs: [],
      },
    ],
    faqs: [
      { question: 'How big will my name be?', answer: 'Each letter is 5 stitches wide and 7 tall. A five-letter name is about 30 stitches across: 2.1 inches (5.4 cm) on 14-count Aida, before the border.' },
      { question: 'Can I use lowercase or accented letters?', answer: 'The alphabet is capitals, numbers and a little punctuation. Lowercase letters are stitched as capitals, and characters it can\'t stitch are left out.' },
      { question: 'Can I print it?', answer: 'Yes. Download the PDF chart with symbols and the DMC thread list, or a PNG image of the chart.' },
    ],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug)!;

/** A pattern page's URL. */
export const patternPath = (d: Design) => `/christmas/${d.slug}-cross-stitch`;

export type ImageKind = Category['image'];

/** A render in public/images/christmas (made by `npm run render:christmas`). */
export const imagePath = (d: Design, kind: ImageKind) => `/images/christmas/${d.slug}-${kind}.png`;

/** The render's pixel size, worked out as scripts/render-christmas.mjs draws it. */
export function imageSize(d: Design) {
  const w = d.rows[0].length;
  const h = d.rows.length;
  const cell = Math.max(12, Math.floor(640 / Math.max(w, h)));
  return { width: (w + 2) * cell, height: (h + 2) * cell };
}

const kindNoun: Record<ImageKind, string> = {
  'cross-stitch-pattern': 'cross stitch pattern, shown stitched on Aida',
  'perler-bead-pattern': 'Perler bead pattern, shown as ironed beads',
  'pixel-art': 'pixel art on a grid',
};

export const imageAlt = (d: Design, kind: ImageKind) => `${d.name} ${kindNoun[kind]}`;

