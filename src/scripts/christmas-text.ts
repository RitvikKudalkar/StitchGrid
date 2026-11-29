// The Christmas text tool: redraws the chart as the visitor types, and makes the PDF and image
// downloads in the browser. Nothing typed leaves the page.

import type { Design } from '../data/christmas/designs';
import { designPattern, sizeOn } from '../data/christmas/patterns';
import { textPattern, type Border, type TextOptions } from '../data/christmas/text-pattern';
import type { Pattern } from '../engine/pattern';
import { SITE_URL } from '../data/site';
import { ChartView } from './chart-view';

const root = document.querySelector<HTMLElement>('[data-text-tool]');
const form = root?.querySelector<HTMLFormElement>('[data-text-form]');
const canvas = root?.querySelector<HTMLCanvasElement>('[data-text-chart]');

if (root && form && canvas) {
  const view = new ChartView(canvas);
  view.maxHeight = Math.min(640, window.innerHeight * 0.75);
  view.mode = 'made';
  const facts = root.querySelector<HTMLElement>('[data-text-facts]')!;
  let pattern: Pattern | null = null;
  let lines: string[] = [];

  const read = (): TextOptions => {
    const f = new FormData(form);
    lines = [String(f.get('line1') ?? ''), String(f.get('line2') ?? '')];
    return { lines, colour: f.get('colour') as TextOptions['colour'], border: f.get('border') as Border };
  };

  const update = () => {
    const rows = textPattern(read());
    const design = { rows } as Design;
    pattern = designPattern(design, 'cross-stitch');
    view.show(pattern, null, 'now');
    const stitches = pattern.colors.reduce((s, c) => s + c.count, 0);
    facts.textContent = `${pattern.width} × ${pattern.height} stitches, ${stitches} in all, ${pattern.colors.length} DMC ${pattern.colors.length === 1 ? 'colour' : 'colours'}: ${pattern.colors.map((c) => c.code).join(', ')}. ${sizeOn(design, 14)} on 14-count Aida, ${sizeOn(design, 18)} on 18-count.`;
  };

  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();

  const name = () => lines.map((l) => l.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')).filter(Boolean).join('-').replace(/^-|-$/g, '') || 'noel';
  const download = (blob: Blob, file: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  root.querySelector<HTMLButtonElement>('[data-text-pdf]')?.addEventListener('click', async (e) => {
    if (!pattern) return;
    const btn = e.currentTarget as HTMLButtonElement;
    const text = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Making the PDF…';
    try {
      const { patternToPdf } = await import('../engine/export/pdf');
      const title = lines.filter((l) => l.trim()).join(' ') || 'Noel';
      download(patternToPdf(pattern, { title: `${title}: Christmas cross stitch`, paper: 'a4', colour: true, brand: 'DMC', fabricCount: 14, strands: 2, site: `${SITE_URL.replace('https://', '')}/christmas` }), `${name()}-cross-stitch-pattern.pdf`);
    } finally {
      btn.disabled = false;
      btn.textContent = text;
    }
  });

  root.querySelector<HTMLButtonElement>('[data-text-png]')?.addEventListener('click', async () => {
    if (!pattern) return;
    const { patternToPng } = await import('../engine/export/png');
    download(await patternToPng(pattern, 20, true), `${name()}-cross-stitch-chart.png`);
  });
}
