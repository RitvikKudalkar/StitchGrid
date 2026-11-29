// A Christmas pattern page: draws the chart from the pattern data on the page, switches between
// colour, symbols and stitched views, lights a colour when its key row is hovered, and makes the
// PDF and image downloads in the browser.

import type { Pattern } from '../engine/pattern';
import { ChartView, type ChartMode } from './chart-view';
import { SITE_URL } from '../data/site';

type Stored = Omit<Pattern, 'cells'> & { cells: number[] };
interface PageData {
  title: string;
  slug: string;
  patterns: Record<'cross-stitch' | 'perler' | 'pixel', Stored>;
}

const download = (blob: Blob, name: string) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};

const toPattern = (s: Stored): Pattern => ({ ...s, cells: Uint16Array.from(s.cells) });

/** Runs a download behind a busy label, so a slow PDF doesn't look like a dead button. */
function busy(btn: HTMLButtonElement, label: string, work: () => Promise<void>) {
  btn.addEventListener('click', async () => {
    const text = btn.textContent;
    btn.disabled = true;
    btn.textContent = label;
    try {
      await work();
    } finally {
      btn.disabled = false;
      btn.textContent = text;
    }
  });
}

const dataEl = document.getElementById('pattern-data');
if (dataEl) {
  const data = JSON.parse(dataEl.textContent!) as PageData;
  const cross = toPattern(data.patterns['cross-stitch']);

  const canvas = document.querySelector<HTMLCanvasElement>('[data-chart]');
  if (canvas) {
    const view = new ChartView(canvas);
    view.maxHeight = Math.min(720, window.innerHeight * 0.8);
    view.show(cross, null, 'now');

    const modes = document.querySelectorAll<HTMLButtonElement>('[data-mode]');
    modes.forEach((btn) =>
      btn.addEventListener('click', () => {
        view.setMode(btn.dataset.mode as ChartMode);
        modes.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      }),
    );

    document.querySelectorAll<HTMLElement>('[data-key-row]').forEach((row) => {
      const index = Number(row.dataset.keyRow);
      row.addEventListener('pointerenter', () => view.setHighlight(index));
      row.addEventListener('pointerleave', () => view.setHighlight(null));
    });
  }

  const pdfBtn = document.querySelector<HTMLButtonElement>('[data-download="pdf"]');
  if (pdfBtn) {
    busy(pdfBtn, 'Making the PDF…', async () => {
      const { patternToPdf } = await import('../engine/export/pdf');
      const paper = (document.querySelector<HTMLSelectElement>('[data-paper]')?.value ?? 'a4') as 'a4' | 'letter';
      const blob = patternToPdf(cross, { title: data.title, paper, colour: true, brand: 'DMC', fabricCount: 14, strands: 2, site: `${SITE_URL.replace('https://', '')}/christmas` });
      download(blob, `${data.slug}-cross-stitch-pattern.pdf`);
    });
  }

  document.querySelectorAll<HTMLButtonElement>('[data-download-png]').forEach((btn) => {
    const craft = btn.dataset.downloadPng as keyof PageData['patterns'];
    busy(btn, 'Making the image…', async () => {
      const { patternToPng } = await import('../engine/export/png');
      const p = toPattern(data.patterns[craft]);
      // Charts get a grid; pixel art is a crisp picture without one.
      const blob = await patternToPng(p, craft === 'pixel' ? 32 : 24, craft !== 'pixel');
      download(blob, `${data.slug}-${craft === 'pixel' ? 'pixel-art' : craft === 'perler' ? 'perler-bead-chart' : 'cross-stitch-chart'}.png`);
    });
  });
}
