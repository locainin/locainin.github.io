const sizeKey = 'article-text-size';

function addSizeControls(document, browser, body, byline) {
  const row = document.createElement('div');
  row.className = 'article-meta';
  row.innerHTML = `
    <div class="reading-size" role="group" aria-label="Article text size">
      <button type="button" aria-label="Decrease text size" title="Decrease text size">A−</button>
      <button type="button" aria-label="Reset text size" title="Reset text size"><span aria-live="polite"></span></button>
      <button type="button" aria-label="Increase text size" title="Increase text size">A+</button>
    </div>`;
  byline.replaceWith(row);
  row.prepend(byline);
  const [smaller, reset, larger] = row.querySelectorAll('button');
  const label = reset.querySelector('span');
  let size = 100;

  function render() {
    body.style.setProperty('--reading-scale', size / 100);
    label.textContent = size + '%';
    smaller.disabled = size === 90;
    larger.disabled = size === 140;
  }

  // Persist just the reader's preference, and stay usable with storage disabled
  function change(next) {
    size = next;
    render();
    try { browser.localStorage.setItem(sizeKey, String(size)); } catch {}
  }
  try {
    const saved = Number(browser.localStorage.getItem(sizeKey));
    if (saved >= 90 && saved <= 140 && saved % 10 === 0) size = saved;
  } catch {}
  smaller.addEventListener('click', () => change(size - 10));
  reset.addEventListener('click', () => change(100));
  larger.addEventListener('click', () => change(size + 10));
  render();
  return () => {
    row.replaceWith(byline);
    body.style.removeProperty('--reading-scale');
  };
}

// Keep the cited line visible even when a long entry needs its own scroll area
function positionPreview(card, link, body, browser) {
  const anchor = link.getBoundingClientRect();
  const right = body.getBoundingClientRect().right;
  const viewport = browser.document.documentElement.clientWidth;
  const gap = 12;
  // Use the right margin for a side note when it fits beside the reading column
  card.style.maxWidth = '';
  card.style.maxHeight = '';
  if (viewport - right >= 288) {
    card.style.left = right + 28 + 'px';
    card.style.maxWidth = viewport - right - 48 + 'px';
    card.style.maxHeight = browser.innerHeight - 2 * gap + 'px';
    const limit = browser.innerHeight - card.offsetHeight - gap;
    card.style.top = Math.max(gap, Math.min(anchor.top - 20, limit)) + 'px';
    return;
  }

  const above = anchor.top - gap;
  const below = browser.innerHeight - anchor.bottom - gap;
  const center = anchor.left + anchor.width / 2;
  const left = Math.min(center - card.offsetWidth / 2, viewport - card.offsetWidth - gap);
  card.style.left = Math.max(gap, left) + 'px';
  const upward = below < card.scrollHeight + gap && above > below;
  card.style.maxHeight = Math.max(0, (upward ? above : below) - gap) + 'px';
  card.style.top = (upward ? above - card.offsetHeight : anchor.bottom + gap) + 'px';
}

function addSourcePreviews(document, browser, body, signal) {
  const card = document.createElement('div');
  if (!card.showPopover || !body.querySelector('[role="doc-noteref"]')) return;
  card.className = 'source-preview';
  card.popover = 'auto';
  card.tabIndex = -1;
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-labelledby', 'source-label');
  card.innerHTML = `
    <span class="eyebrow" id="source-label"></span>
    <p></p>
    <a class="source-jump">View in references <span aria-hidden="true">↓</span></a>
    <button type="button" aria-label="Close preview">×</button>`;
  document.body.append(card);
  const jump = card.querySelector('.source-jump');
  let current;
  let openY;

  // Keep modified clicks, missing entries and browsers without popovers on native links
  body.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[role="doc-noteref"]');
    if (!link) return;
    const reference = document.getElementById(link.hash.slice(1));
    if (!reference?.matches('.article-references li')) return;
    event.preventDefault();
    if (current) card.hidePopover();

    // Reuse the full entry including secondary sources, leaving return links in the list
    const copy = reference.cloneNode(true);
    for (const back of copy.querySelectorAll('[role="doc-backlink"]')) back.remove();
    card.querySelector('p').replaceChildren(...copy.childNodes);
    card.querySelector('#source-label').textContent = link.getAttribute('aria-label') || link.textContent;
    jump.href = link.hash;
    current = link;
    openY = browser.scrollY;
    link.setAttribute('aria-expanded', 'true');
    card.showPopover({ source: link });
    positionPreview(card, link, body, browser);
    card.scrollTop = 0;
    card.focus({ preventScroll: true });
  }, { signal });

  // The browser handles Escape and outside clicks, including keyboard focus restoration
  card.addEventListener('beforetoggle', event => {
    if (event.newState !== 'closed') return;
    current.removeAttribute('aria-expanded');
    current = null;
  });
  const dismiss = () => { if (current) card.hidePopover(); };
  card.querySelector('button').addEventListener('click', dismiss);
  jump.addEventListener('click', dismiss);
  browser.addEventListener('resize', dismiss, { signal });
  browser.addEventListener('scroll', () => {
    // A scroll queued before a tap can arrive after the preview opens
    if (current && browser.scrollY !== openY) dismiss();
  }, { signal, passive: true });
  return () => {
    dismiss();
    card.remove();
  };
}

export function initReader(document, browser) {
  const body = document.querySelector('.article-body');
  if (!body) return () => {};
  const controller = new browser.AbortController();
  const byline = document.querySelector('.article-byline');
  const removeSizeControls = byline && addSizeControls(document, browser, body, byline);
  const removePreview = addSourcePreviews(document, browser, body, controller.signal);
  return () => {
    controller.abort();
    removeSizeControls?.();
    removePreview?.();
  };
}
