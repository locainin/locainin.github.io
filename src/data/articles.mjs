import { articleIndex } from './article-index.mjs';

// Only the static renderer needs the full text of published articles
export const articles = await Promise.all(articleIndex.map(async article => {
  if (article.status !== 'published') return article;
  const path = new URL(`./articles/${article.slug}.mjs`, import.meta.url);
  const { default: content } = await import(path.href);
  return { ...content, ...article };
}));
