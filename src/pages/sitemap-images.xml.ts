// /sitemap-images.xml: the Christmas pattern pictures, so image search can find them by their
// descriptive names. Each pattern page lists its three renders; each category page its gallery.
import { designs } from '../data/christmas/designs';
import { categories, imagePath, patternPath, type ImageKind } from '../data/christmas/categories';
import { SITE_URL } from '../data/site';

const KINDS: ImageKind[] = ['cross-stitch-pattern', 'perler-bead-pattern', 'pixel-art'];
const image = (src: string) => `    <image:image><image:loc>${SITE_URL}${src}</image:loc></image:image>`;
const entry = (path: string, images: string[]) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n${images.join('\n')}\n  </url>`;

export function GET() {
  const urls = [
    ...designs.map((d) => entry(patternPath(d), KINDS.map((k) => image(imagePath(d, k))))),
    ...categories.map((c) => entry(`/${c.slug}`, c.designs.map((d) => image(imagePath(d, c.image))))),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
