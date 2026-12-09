import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { SITE_URL, SITE_DESCRIPTION, ROUTE_TITLES, canonicalUrl } from '../src/site/siteConfig.ts';
import { DRAGON_MODEL_ASSET } from '../src/dragon/modelAsset.ts';
export { ROUTE_TITLES };
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
export async function writeRouteShells(directory = 'dist') {
  const template = await readFile(`${directory}/index.html`, 'utf8');
  const assetBase = template.match(/<script[^>]*src="([^"]*)assets\//)?.[1] || '/';
  const shell = (route, label, notFound = false) => {
    const title = route ? `${label} | SUPRAGNA 2K27` : label;
    const url = canonicalUrl(route);
    const preload = route ? '' : `<link rel="preload" as="image" href="${assetBase}images/intro/torii.webp" fetchpriority="high"><link rel="preload" as="image" href="${assetBase}images/japanese-v2/logo.webp" imagesrcset="${assetBase}images/japanese-v2/logo-620.webp 620w, ${assetBase}images/japanese-v2/logo.webp 1774w" imagesizes="(max-width: 760px) min(620px, calc(100vw - 40px)), (max-width: 1265px) 49vw, 620px" fetchpriority="low">`;
    const head = `${preload}<title data-static-metadata>${escape(title)}</title><meta data-static-metadata name="description" content="${escape(SITE_DESCRIPTION)}">${notFound ? '<meta data-static-metadata name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}`;
    // Only entry routes that display the dragon need the model before JavaScript runs.
    const modelPreload = ['', 'events', 'schools', 'aboutus'].includes(route)
      ? `<link rel="preload" as="fetch" href="${assetBase}${DRAGON_MODEL_ASSET}" crossorigin="anonymous" fetchpriority="low">` : '';
    return template.replace('</head>', `${modelPreload}${head}</head>`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(title)}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
      .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${escape(title)}`)
      .replace(/(<meta name="twitter:url" content=")[^"]*/, `$1${url}`);
  };
  for (const [route, label] of Object.entries(ROUTE_TITLES)) {
    const folder = route ? `${directory}/${route}` : directory;
    await mkdir(folder, { recursive: true });
    await writeFile(`${folder}/index.html`, shell(route, label));
  }
  await writeFile(`${directory}/404.html`, shell('404', 'Not found', true));
  await writeFile(`${directory}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  const urls = Object.keys(ROUTE_TITLES).map(route => `  <url><loc>${canonicalUrl(route)}</loc></url>`).join('\n');
  await writeFile(`${directory}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
if (process.argv[1]?.endsWith('route-shells.mjs')) await writeRouteShells();
