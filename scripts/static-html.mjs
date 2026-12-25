import { createHash, randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'ripple/compiler';
import { prerender } from 'ripple/server';
import { articles } from '../src/data/articles.mjs';
import { projects } from '../src/data/projects.mjs';
import { assertSafeOutput } from './content/artifact.mjs';
import { addSharing } from './content/sharing.mjs';
import { renderContentMarkers } from './content/render.mjs';
import { assertNoGeneratedMarkers, validateContent } from './content/validate.mjs';

const component = new URL('../src/terminal/TerminalIntro.tsrx', import.meta.url);
const theme = new URL('../assets/js/theme.js', import.meta.url);
const siteRoot = fileURLToPath(new URL('../', import.meta.url));

// Draft modules stay outside the public repository and the browser's module graph
async function loadDrafts(server) {
  return Promise.all(articles.map(async article => {
    if (article.status !== 'coming-soon') return article;
    const path = `drafts/${article.slug}.mjs`;
    if (!existsSync(resolve(siteRoot, path))) return article;
    const { default: draft } = await server.ssrLoadModule('/' + path);
    return { ...article, ...draft, status: 'draft' };
  }));
}

function relativeSiteRoot(filename) {
  const path = relative(dirname(filename), siteRoot).split(sep).join('/');
  return path ? `${path}/` : '';
}

async function compileTerminal() {
  const source = await readFile(component, 'utf8');
  const compiled = compile(source, fileURLToPath(component), { mode: 'server' });
  if (compiled.errors.length) throw new Error(compiled.errors.map((error) => error.message).join('\n'));
  // A sibling module keeps relative imports intact without leaving build files behind
  const temporary = new URL(`.terminal-ssr-${randomUUID()}.mjs`, component);
  await writeFile(temporary, compiled.code);
  try {
    return await import(temporary.href);
  } finally {
    await rm(temporary, { force: true });
  }
}

// Vite copies the standalone demo from public without versioning its assets
async function versionDemoAssets(directory) {
  const page = resolve(directory, 'witnesslane/index.html');
  if (!existsSync(page)) return;
  let html = await readFile(page, 'utf8');
  for (const file of ['app.js', 'styles.css', 'theme-init.js']) {
    const bytes = await readFile(resolve(dirname(page), file));
    const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    html = html.replace(`"./${file}"`, `"./${file}?v=${version}"`);
  }
  await writeFile(page, addSharing(html, '/witnesslane/'));
}

export function staticHtml() {
  let routeFiles;
  let outputDirectory;
  let wroteBundle = false;
  return {
    name: 'locainin-static-html',
    configResolved(config) {
      // Use the resolved inputs so validation follows the routes Vite will build
      const input = config.build.rolldownOptions.input;
      routeFiles = Array.isArray(input) ? input : typeof input === 'string' ? [input] : Object.values(input || {});
      if (config.command === 'build' && config.build.write) outputDirectory = resolve(config.root, config.build.outDir);
    },
    async buildStart() {
      await validateContent({ root: siteRoot, routeFiles, articleRecords: articles, projectRecords: projects });
    },
    writeBundle() {
      wroteBundle = true;
    },
    async closeBundle() {
      // Check the final files after every output hook has finished
      if (!wroteBundle || !outputDirectory) return;
      await assertSafeOutput(outputDirectory);
      await versionDemoAssets(outputDirectory);
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, context) {
        // Directory-relative links keep each generated page below any repository prefix
        const route = '/' + relative(siteRoot, context.filename).split(sep).join('/').replace(/index\.html$/, '');
        const section = route.split('/')[1] || 'home';
        html = renderContentMarkers(html, {
          rootHref: relativeSiteRoot(context.filename),
          section,
          articles: context.server?.ssrLoadModule ? await loadDrafts(context.server) : articles,
        });
        // Keep the inline bytes consistent with HTML's newline normalization
        const themeSource = (await readFile(theme, 'utf8')).replace(/\r\n?/g, '\n');
        // Inline the shared theme script so saved preferences apply before painting
        html = html.replace('<!-- theme-init -->', `<script>${themeSource}</script>`);
        if (!context.server) {
          // The hash permits this one inline script while other code stays blocked
          const hash = createHash('sha256').update(themeSource).digest('base64');
          const policy = `default-src 'none'; base-uri 'none'; object-src 'none'; script-src 'self' 'sha256-${hash}'; style-src 'self'; img-src 'self'; font-src 'self'; media-src 'self'; connect-src 'none'; form-action 'self'`;
          if (!html.includes('<head>')) throw new Error('Cannot add the content security policy without a head');
          // Enforce the policy before browsers see any scripts or resource links
          html = html.replace('<head>', `<head>\n  <meta http-equiv="Content-Security-Policy" content="${policy}">`);
        }
        if (html.includes('<!-- terminal-intro -->')) {
          const { TerminalIntro } = context.server
            ? await context.server.ssrLoadModule('/src/terminal/TerminalIntro.tsrx')
            : await compileTerminal();
          const output = await prerender(() => TerminalIntro({ animate: false }));
          if (output.topLevelError) throw output.topLevelError;
          html = html.replace('<!-- terminal-intro -->', output.body);
        }
        // A leftover marker would otherwise publish incomplete page content
        assertNoGeneratedMarkers(html);
        return context.server ? html : addSharing(html, route);
      },
    },
  };
}
