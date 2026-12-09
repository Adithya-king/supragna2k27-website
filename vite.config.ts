import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL, SITE_DESCRIPTION } from './src/site/siteConfig';
import { META_CSP } from './src/security/policy';

const pages = process.env.GITHUB_PAGES === 'true';
// Repository Pages needs its prefix; a Pages custom domain needs '/'.
const base = process.env.SITE_BASE || (pages ? '/supragna2k27-website/' : '/');

// https://vite.dev/config/
export default defineConfig({
  base,
  // One official origin supplies HTML metadata as well as React and generated route shells.
  envPrefix: ['VITE_'],
  define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(SITE_URL) },
  plugins: [react(), {
    name: 'official-site-html-metadata',
    transformIndexHtml(html) {
      return html.replaceAll('__OFFICIAL_SITE_URL__', SITE_URL)
        .replace(/(<meta\s+(?:property="og:description"|name="twitter:description")\s+content=")[^"]*/, `$1${SITE_DESCRIPTION}`);
    },
  }, {
    name: 'production-content-security-policy',
    apply: 'build',
    transformIndexHtml() {
      return [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: META_CSP }, injectTo: 'head-prepend' }];
    },
  }, {
    name: 'github-pages-public-assets',
    apply: 'build',
    renderChunk(code) {
      if (!pages) return null;
      // Public asset strings in Three.js and JSX are not rewritten by Vite's HTML/CSS handling.
      return {
        code: code.replace(/(["'`])\/(images|models|fonts|sounds|videos|svgs|assets)\//g, `$1${base}$2/`)
          .replace(/(["'`])\/(logo2?\.png|favicon\.png)/g, `$1${base}$2`),
        map: null,
      };
    },
  }],
  server: {
    host: "127.0.0.1",
    fs: {
      strict: true,
      deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx}', '**/.git/**', '**/.secrets', '**/.secrets/**', '**/.dev.vars*'],
    },
    hmr: {
      overlay: false
    },
    watch: {
      ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**']
    }
  }
})
