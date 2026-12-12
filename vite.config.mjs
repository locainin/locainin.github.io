import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { ripple } from '@ripple-ts/vite-plugin';
import { staticHtml } from './scripts/static-html.mjs';

const root = new URL('./', import.meta.url);

// Include nested article pages while keeping the input order stable
const routes = ['articles', 'projects'].flatMap(directory =>
  readdirSync(new URL(directory, root), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
    .map(entry => resolve(entry.parentPath, entry.name))
    .sort()
);

export default defineConfig({
  // Relative assets support account sites and repositories with any name
  base: './',
  plugins: [ripple({ excludeRippleExternalModules: true }), staticHtml()],
  server: { host: '127.0.0.1', port: 4173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  build: {
    // The site only permits same-origin image and font files
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: [fileURLToPath(new URL('index.html', root)), ...routes],
    },
  },
});
