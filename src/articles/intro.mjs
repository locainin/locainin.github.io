const INTRO_DURATION_MS = 10_000;
const SVG_NS = 'http://www.w3.org/2000/svg';

// SVG makes the title backdrop crisp while keeping its motion on the compositor
function createIntro(document) {
  const intro = document.createElementNS(SVG_NS, 'svg');
  intro.classList.add('article-intro');
  intro.setAttribute('aria-hidden', 'true');
  intro.setAttribute('focusable', 'false');
  intro.style.setProperty('--article-intro-duration', `${INTRO_DURATION_MS}ms`);

  // Four spiral arms turn around a soft core without covering the title in a solid layer
  const arms = Array.from({ length: 4 }, (_, arm) => Array.from({ length: 32 }, (_, index) => {
    const distance = index / 31;
    const angle = distance * Math.PI * 1.9 + arm * Math.PI / 2;
    const radius = 18 + distance * 226;
    const x = 600 + Math.cos(angle) * radius;
    const y = 205 + Math.sin(angle) * radius * .42;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.1 + (1 - distance) * 1.1).toFixed(1)}" opacity="${(.28 + distance * .45).toFixed(2)}"/>`;
  }).join('')).join('');
  const stars = Array.from({ length: 65 }, (_, index) => {
    const x = (index * 137.51 + 29) % 1200;
    const y = 24 + (index * 79.13) % 356;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${index % 7 === 0 ? 2 : 1}"/>`;
  }).join('');
  // Alternating ray lengths keep the corona light at small sizes
  const rays = Array.from({ length: 32 }, (_, i) =>
    `<path d="M0-42v-${i % 4 === 0 ? 17 : i % 2 ? 5 : 10}" transform="rotate(${i * 11.25})"/>`).join('');

  intro.innerHTML = `
    <defs>
      <radialGradient id="haze"><stop stop-color="currentColor" stop-opacity=".42"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
      <radialGradient id="sunrise"><stop stop-color="#ffb35b" stop-opacity=".65"/><stop offset="1" stop-color="#ffb35b" stop-opacity="0"/></radialGradient>
      <radialGradient id="sunlight" cx=".34" cy=".23" r=".8">
        <stop stop-color="#fffbd4"/><stop offset=".44" stop-color="#ffe599"/><stop offset=".8" stop-color="#ffb458"/><stop offset="1" stop-color="#f17b4c"/>
      </radialGradient>
      <radialGradient id="moonlight" cx=".65" cy=".28" r=".8">
        <stop stop-color="#7489ca"/><stop offset=".72" stop-color="#27385f"/><stop offset="1" stop-color="#131e3b"/>
      </radialGradient>
      <linearGradient id="streak"><stop stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
      <path id="spark" d="M0-7Q.5-.5 6 0Q.5.5 0 7Q-.5.5-6 0Q-.5-.5 0-7" fill="currentColor"/>
    </defs>
    <svg class="star-field" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice">
      <g class="article-intro__stars">${stars}</g>
      <g class="article-intro__galaxy">
        <ellipse cx="600" cy="205" rx="300" ry="128" fill="url(#haze)" opacity=".25"/>
        <g fill="currentColor" opacity=".36">${arms}</g>
        <ellipse cx="600" cy="205" rx="260" ry="100" transform="rotate(-18 600 205)" fill="none" stroke="currentColor" opacity=".15"/>
        <use href="#spark" x="600" y="205"/>
      </g>
      <g class="article-intro__shooting-star"><path d="M912 83l98-59" stroke="url(#streak)"/><circle cx="912" cy="83" r="2.5"/></g>
      <g class="article-intro__shooting-star streak-two"><path d="M320 120l70-42" stroke="url(#streak)"/><circle cx="320" cy="120" r="2"/></g>
      <g class="article-intro__shooting-star streak-three"><path d="M1070 308l80-48" stroke="url(#streak)"/><circle cx="1070" cy="308" r="2"/></g>
      <g class="article-intro__spark"><use href="#spark" x="218" y="276"/><use href="#spark" x="990" y="195"/><use href="#spark" x="505" y="52"/></g>
    </svg>
    <g class="article-intro__sun">
      <circle r="96" fill="url(#sunrise)"/>
      <g class="article-intro__rays" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">${rays}</g>
      <circle r="37" fill="none" stroke="currentColor" opacity=".6"/>
      <circle class="solar-disc" r="31" fill="url(#sunlight)" stroke="#fff1b9" stroke-width="1.4"/>
      <path d="M-29 3h25m-14 6h47M-24 17h22M2 22h21" stroke="#fff7d8" stroke-width="1.4" opacity=".62"/>
      <use href="#spark" x="50" y="-46"/><use href="#spark" x="-48" y="40"/>
    </g>
    <g class="article-intro__moon">
      <circle r="95" fill="url(#haze)" opacity=".78"/>
      <ellipse rx="60" ry="18" transform="rotate(-24)" fill="none" stroke="currentColor" opacity=".48"/>
      <circle class="lunar-surface" r="34" fill="url(#moonlight)" stroke="currentColor" stroke-width=".7"/>
      <path d="M-3-34A34 34 0 1 0 33 8A30 30 0 0 1-3-34" fill="#e6eeff"/>
      <g fill="#91a7da" opacity=".54"><circle cx="-22" cy="4" r="5"/><circle cx="-20" cy="-10" r="2.5"/><circle cx="-6" cy="23" r="3"/><circle cx="6" cy="25" r="1.7"/></g>
      <path d="M-55 24a60 18-24 0 0 110-48" fill="none" stroke="currentColor" opacity=".8"/>
      <circle cx="43" cy="-6" r="2.5" fill="currentColor"/>
      <use href="#spark" x="30" y="-38"/><use href="#spark" x="-41" y="-22"/><use href="#spark" x="-24" y="46"/>
    </g>`;
  return intro;
}

export function initArticleIntro(document, browser) {
  // Archive pages keep their own media and do not get the opening scene
  const titleArea = document.querySelector('.reading-shell .article-header');
  if (!titleArea) return () => {};

  const motionPreference = browser.matchMedia('(prefers-reduced-motion: reduce)');
  // Hidden tabs and reduced motion keep the article quiet from the start
  if (motionPreference.matches || document.hidden) return () => {};

  const intro = createIntro(document);
  let active = true;
  let timeoutId;
  // End this one-shot opening when the reader scrolls past it
  const observer = browser.IntersectionObserver && new browser.IntersectionObserver(entries => {
    if (!entries.at(-1).isIntersecting) removeIntro();
  });

  // The same cleanup handles completion, preferences, and page teardown
  const removeIntro = () => {
    if (!active) return;
    active = false;
    observer?.disconnect();
    browser.clearTimeout(timeoutId);
    motionPreference.removeEventListener('change', onMotionPreferenceChange);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    intro.remove();
  };
  const onMotionPreferenceChange = () => {
    if (motionPreference.matches) removeIntro();
  };
  const onVisibilityChange = () => {
    if (document.hidden) removeIntro();
  };

  // Absolute positioning fills the title background without changing its measure
  titleArea.prepend(intro);
  observer?.observe(intro);
  motionPreference.addEventListener('change', onMotionPreferenceChange);
  document.addEventListener('visibilitychange', onVisibilityChange);
  // The timer ends with the CSS fade and releases the decorative nodes
  timeoutId = browser.setTimeout(removeIntro, INTRO_DURATION_MS);
  return removeIntro;
}
