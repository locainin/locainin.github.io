// Crawlers need the public URL even when a page is built or viewed locally
const origin = 'https://locainin.github.io';
const images = {
  home: 'The locainin terminal and off-the-clock video under a night sky.',
  projects: 'WitnessLane replay and ProtonInformer on the projects page.',
  articles: 'Articles and other tangents, with a taped photograph against the clouds.',
  'articles/pacing-the-frontier': 'Pacing the Frontier with an illustration of an AI processor.',
  'articles/codebreaker-2026': 'NSA Codebreaker 2026 with the National Security Agency seal.',
  witnesslane: 'WitnessLane showing a recorded data race across C and Rust threads.',
};

export function addSharing(html, route) {
  // Read the rendered head so previews follow edits to titles and descriptions
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1].replaceAll('"', '&quot;');
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!title || !description) throw new Error(`Missing preview title or description for ${route}`);

  const article = route.startsWith('/articles/') && route !== '/articles/';
  const path = route.slice(1, -1) || 'home';
  // New articles can use the archive card until they have their own artwork
  const key = Object.hasOwn(images, path) ? path : 'articles';
  const image = `${origin}/share/${key}.jpg`;
  const url = origin + route;
  const tags = `<link rel="canonical" href="${url}">
  <meta property="og:site_name" content="locainin">
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${images[key]}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${images[key]}">`;
  return html.replace('</title>', () => `</title>\n  ${tags}`);
}
