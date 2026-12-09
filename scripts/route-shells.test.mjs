import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROUTE_TITLES, writeRouteShells } from './route-shells.mjs';
import { DRAGON_MODEL_ASSET } from '../src/dragon/modelAsset.ts';

test('each public route has crawler metadata and retains prefixed production assets', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'supragna-shell-'));
  try {
    await writeFile(join(directory, 'index.html'), '<html><head><meta property="og:title" content="old"><meta property="og:url" content="old"></head><body><script src="/supragna2k27-website/assets/app.js"></script></body></html>');
    await writeRouteShells(directory);
    for (const route of Object.keys(ROUTE_TITLES)) {
      const html = await readFile(join(directory, route, 'index.html'), 'utf8');
      assert(html.includes(`rel="canonical" href="https://supragna.in/${route ? `${route}/` : ''}"`));
      assert(html.includes('<title data-static-metadata>'));
      assert(html.includes('/supragna2k27-website/assets/app.js'));
      assert(!html.includes('content="old"'));
      assert.equal(html.includes('rel="preload" as="image"'), route === '');
      assert.equal(html.includes('rel="preload" as="fetch"'), ['', 'events', 'schools', 'aboutus'].includes(route));
      if (['', 'events', 'schools', 'aboutus'].includes(route)) {
        assert(html.includes(`href="/supragna2k27-website/${DRAGON_MODEL_ASSET}" crossorigin="anonymous" fetchpriority="low"`));
        assert.equal(html.split(DRAGON_MODEL_ASSET).length - 1, 1);
      }
      if (!route) {
        assert(html.includes('/supragna2k27-website/images/intro/torii.webp'));
        assert(html.includes('imagesrcset="/supragna2k27-website/images/japanese-v2/logo-620.webp 620w'));
      }
    }
    const missing = await readFile(join(directory, '404.html'), 'utf8');
    assert(missing.includes('name="robots" content="noindex"'));
    assert(!missing.includes('rel="canonical"'));
    assert(!missing.includes(DRAGON_MODEL_ASSET));
    const sitemap = await readFile(join(directory, 'sitemap.xml'), 'utf8');
    assert(sitemap.includes('https://supragna.in/schools/'));
    assert(!sitemap.includes('/gallery'));
  } finally { await rm(directory, { recursive: true, force: true }); }
});
