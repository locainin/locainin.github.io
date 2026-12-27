import { renderAlgorithms } from './algorithms.mjs';
import { readFileSync } from 'node:fs';
import { articles as publicArticles } from '../../src/data/articles.mjs';
import { projects } from '../../src/data/projects.mjs';
import { renderNotificationPreview } from './notification.mjs';

// Inline the diagram so the media controller can stop the CSS loop offscreen
const witnesslaneArt = readFileSync(new URL('../../assets/images/witnesslane.svg', import.meta.url), 'utf8');
const githubBase = 'https://github.com/locainin/';

// The browser shows this HTML only when page scripts are disabled
function renderNoScriptNotice(message, className = '') {
  return `<noscript><p class="nojs-note ${className}">${escapeHtml(message)}</p></noscript>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function articleUrl(article, rootHref) {
  return `${rootHref}articles/${article.slug}/`;
}

function stackLabel(stack = []) {
  return stack.map(escapeHtml).join(' <span aria-hidden="true">/</span> ');
}

// Project animations share playback markup while keeping their own assets
function renderProjectAnimation(project, rootHref) {
  const { animation, video, type, poster, width, height, alt, description } = project.media;
  const descriptionId = `${project.slug}-description`;
  return `<figure class="project-animation" data-media-loop aria-label="${escapeHtml(alt)}" aria-describedby="${descriptionId}">
    <div class="project-media-stage">
      <video data-project-video data-video-type="${escapeHtml(type)}" src="${rootHref}${escapeHtml(video)}" width="${width}" height="${height}" muted loop playsinline preload="none" hidden aria-hidden="true"></video>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset="${rootHref}${escapeHtml(poster)}">
        <source media="(scripting: enabled)" srcset="${rootHref}${escapeHtml(poster)}">
        <img src="${rootHref}${escapeHtml(animation)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${escapeHtml(alt)}" aria-describedby="${descriptionId}">
      </picture>
    </div>
    <p class="sr-only" id="${descriptionId}">${escapeHtml(description)}</p>
    <figcaption><button type="button" data-loop-toggle hidden>Stop animation</button></figcaption>
  </figure>`;
}

function statusLabel(article) {
  if (article.status === 'draft') return 'Draft';
  if (article.status === 'coming-soon') return 'Coming soon';
  if (article.status === 'published') return 'Published';
  return '';
}

function renderSiteHeader(rootHref, section, noScriptMessage) {
  const homeHref = `${rootHref}index.html`;
  const current = (name) => section === name ? ' aria-current="page"' : '';
  return `<header class="site-header shell">
    <a class="wordmark" href="${homeHref}" aria-label="locainin home">locainin</a>
    <nav aria-label="Main navigation">
      <a href="${homeHref}"${current('home')}>Home</a>
      <a href="${rootHref}articles/"${current('articles')}>Articles</a>
      <a href="${rootHref}projects/"${current('projects')}>Projects</a>
      <a href="https://github.com/locainin">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
    <button class="theme-toggle" id="theme-toggle" type="button" role="switch" aria-label="Light theme" aria-checked="false" hidden>
      <svg class="theme-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.4 13.1A8.5 8.5 0 0 1 10.9 3.6 8.5 8.5 0 1 0 20.4 13.1Z"/></svg>
      <svg class="theme-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>
      <span data-theme-label>Dark</span>
    </button>
  </header>${section === 'home' ? '' : renderNoScriptNotice(noScriptMessage, 'shell nojs-page-note')}`;
}

// Missing article fields leave no empty paragraphs in the layout
function paragraph(className, text) {
  return text ? `<p class="${className}">${escapeHtml(text)}</p>` : '';
}

function renderHomepageArticles(rootHref, articles) {
  return `<div class="notes-index">
    ${articles.filter((article) => article.featured).map((article, index) => {
      const detail = article.status === 'published' && article.category ? article.category : statusLabel(article);
      const time = article.readingMinutes ? `<span>${article.readingMinutes} min read</span>` : '';
      return `<article class="note">
        <a class="note-link" href="${articleUrl(article, rootHref)}">
          <span class="note-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          <div class="note-copy"><p class="note-kind">${escapeHtml(detail)}${time}</p><h3>${escapeHtml(article.title)}</h3>${paragraph('note-excerpt', article.excerpt)}</div>
          <span class="note-arrow" aria-hidden="true">↗</span>
        </a>
      </article>`;
    }).join('')}
  </div>`;
}

function projectIcon(project, size) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${escapeHtml(project.iconPath)}"/></svg>`;
}

function renderProjectCopy(project, index) {
  const label = `${String(index + 1).padStart(2, '0')} / ${project.category}`;
  return `<a class="project-copy" href="${githubBase}${encodeURIComponent(project.repository)}">
    <span class="project-index">
      ${projectIcon(project, 17)}
      ${escapeHtml(label)}
    </span>
    <h2>${escapeHtml(project.title)}</h2>
    <p>${escapeHtml(project.description)}</p>
    <span class="project-stack">${stackLabel(project.stack)}</span>
    <span class="repository-link">View repository <span aria-hidden="true">↗</span></span>
  </a>`;
}

function renderProjectPreview(project, rootHref) {
  if (project.slug === 'witnesslane') {
    return `<figure class="witnesslane-preview" data-media-loop>
      <a class="witnesslane-demo" href="${rootHref}witnesslane/" aria-label="Click for live demo — WitnessLane" aria-describedby="wl-description">
        ${witnesslaneArt}
        <span>Click for live demo</span>
      </a>
      <button type="button" data-loop-toggle hidden>Stop animation</button>
      <button type="button" data-next-trace aria-label="Next replay example" title="Next replay example" hidden>
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l9 6-9 6zM16 4v12"/></svg>
      </button>
    </figure>`;
  }
  if (project.slug === 'unixnotis') return renderNotificationPreview();
  if (project.media) return renderProjectAnimation(project, rootHref);
  if (project.slug === 'data-structures-and-algorithms') {
    return `<figure class="algorithms" data-media-loop aria-label="Tree search, linear search, merge sort and binary search">
      ${renderAlgorithms()}
      <figcaption>
        <button type="button" data-next-trace hidden>Next algorithm →</button>
        <button type="button" data-loop-toggle hidden>Stop animation</button>
      </figcaption>
    </figure>`;
  }
  return '';
}

function renderHomepageProjects(rootHref) {
  return `<ul class="project-links">${projects.filter(project => project.home).map(project => `
    <li class="project-shortcut">
      <a href="${rootHref}projects/#${escapeHtml(project.slug)}">
        ${projectIcon(project, 28)}
        <strong>${escapeHtml(project.title)}</strong>
        <span>${escapeHtml(project.category)}</span>
      </a>
      ${project.slug === 'witnesslane' ? `<a class="demo-link" aria-label="Live demo of WitnessLane" href="${rootHref}witnesslane/">Live demo</a>` : ''}
    </li>`).join('')}</ul>`;
}

function renderArticleSummary(articles) {
  const groups = [
    [['coming-soon', 'draft'], 'In progress'],
    [['published'], 'Published'],
  ];
  return `<div class="archive-counts" aria-label="Article archive counts">${groups.map(([statuses, label]) => {
    const count = articles.filter(article => statuses.includes(article.status)).length;
    return count ? `<span><strong>${String(count).padStart(2, '0')}</strong><span>${label}</span></span>` : '';
  }).join('')}</div>`;
}

function articleArt(article, rootHref) {
  return article.art
    ? `<img class="article-art" src="${rootHref}assets/images/${escapeHtml(article.art)}" width="84" height="84" alt="">`
    : '';
}

function articleStatus(article) {
  const time = article.readingMinutes ? ` · ${article.readingMinutes} min read` : '';
  return statusLabel(article) + time;
}

function renderArticleArchive(rootHref, articles) {
  return articles.map((article, index) => {
    return `<article class="archive-article">
      <a class="archive-article-link" href="${articleUrl(article, rootHref)}">
        <span class="archive-article-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        ${articleArt(article, rootHref)}
        <div class="archive-article-copy">${paragraph('archive-article-label', article.category)}<h2>${escapeHtml(article.title)}</h2>${paragraph('archive-excerpt', article.excerpt)}</div>
        <div class="archive-article-meta"><span>${escapeHtml(articleStatus(article))}</span><span class="archive-arrow" aria-hidden="true">↗</span></div>
      </a>
    </article>`;
  }).join('');
}

// The index and homepage shortcuts share the gallery's permanent fragment IDs
function renderProjectArchive(rootHref) {
  return `<nav class="project-jumps" aria-label="Project index">${projects.map(project => `
    <a href="#${escapeHtml(project.slug)}" data-project="${escapeHtml(project.slug)}">${projectIcon(project, 16)}${escapeHtml(project.title)}</a>`).join('')}
  </nav>
  <div class="project-features" id="projects">${projects.map((project, index) => `
    <article class="project" id="${escapeHtml(project.slug)}" data-project="${escapeHtml(project.slug)}">
      ${renderProjectCopy(project, index)}
      ${renderProjectPreview(project, rootHref)}
    </article>`).join('')}</div>`;
}

function renderByline(article) {
  if (article.status !== 'published' || !article.publishedOn) {
    return article.readingMinutes ? paragraph('article-byline', articleStatus(article)) : '';
  }
  // Calendar dates should be identical on the local machine and the Pages runner
  const date = new Date(article.publishedOn).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  const duration = article.readingMinutes ? ` <span aria-hidden="true">·</span> ${escapeHtml(article.readingMinutes)} min read` : '';
  return `<p class="article-byline"><time datetime="${escapeHtml(article.publishedOn)}">${date}</time>${duration}</p>`;
}

function renderArticleHeader(article, rootHref) {
  const byline = renderByline(article);
  const deck = article.status === 'coming-soon' ? statusLabel(article) : article.deck;
  return `<header class="article-header"><a class="back-link" href="${rootHref}articles/">← All articles</a>${paragraph('eyebrow', article.category)}<h1>${escapeHtml(article.title)}</h1>${paragraph('article-deck', deck)}${byline}</header>`;
}

function renderArticleDetail(article, rootHref, articles) {
  const hasBody = article.status !== 'coming-soon';
  if (hasBody && (typeof article.body !== 'string' || !article.body.trim())) {
    throw new Error(`${statusLabel(article)} article requires authored body markup: ${article.slug}`);
  }
  const body = hasBody ? `<div class="article-body">${article.body}</div>` : '';
  // Keep the index link above the title and use the end of the page for the next entry
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  const more = next === article ? '' : `<a class="article-next" href="${articleUrl(next, rootHref)}">
    ${articleArt(next, rootHref)}
    <span><span class="eyebrow">Next · ${statusLabel(next)}</span><strong>${escapeHtml(next.title)}</strong></span>
    <span aria-hidden="true">↗</span>
  </a>`;
  return `<article>
    ${renderArticleHeader(article, rootHref)}
    ${body}
  </article>
  ${more}`;
}

export function renderContentMarkers(html, { rootHref, section, articles = publicArticles }) {
  const articleMarker = html.match(/<!-- article-detail:([a-z0-9-]+) -->/);
  const article = articleMarker ? articles.find((item) => item.slug === articleMarker[1]) : null;
  const pageNote = article
    ? `${article.title}, without the extra motion. no javascript needed :)`
    : section === 'projects'
      ? 'no javascript? the projects and their source links are still here :)'
      : 'no javascript, just the article index. browse at your own pace :)';
  html = html.replace('<!-- shared-header -->', () => renderSiteHeader(rootHref, section, pageNote));
  html = html.replace('<!-- no-script-note -->', () => renderNoScriptNotice('no javascript? fair enough :) the video still plays with its own controls.', 'nojs-media-note'));
  html = html.replace('<!-- homepage-writing -->', () => renderHomepageArticles(rootHref, articles));
  html = html.replace('<!-- homepage-projects -->', () => renderHomepageProjects(rootHref));
  html = html.replace('<!-- writing-summary -->', () => renderArticleSummary(articles));
  html = html.replace('<!-- writing-archive -->', () => renderArticleArchive(rootHref, articles));
  html = html.replace('<!-- projects-archive -->', () => renderProjectArchive(rootHref));

  if (articleMarker) {
    const slug = articleMarker[1];
    if (!article || !['coming-soon', 'draft', 'published'].includes(article.status)) {
      throw new Error(`Unknown article template: ${slug}`);
    }
    html = html.replace(articleMarker[0], () => renderArticleDetail(article, rootHref, articles));
    html = html.replace('__PAGE_TITLE__', () => `${escapeHtml(article.title)} — locainin`);
    html = html.replace('__PAGE_DESCRIPTION__', () => escapeHtml(article.description));
  }

  return html;
}
