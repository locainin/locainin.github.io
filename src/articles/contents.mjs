export function initContents(document, browser) {
  const menu = document.querySelector('.article-contents');
  if (!menu) return () => {};

  const summary = menu.querySelector('summary');
  const nav = menu.querySelector('nav');
  if (!nav) return () => {};
  const sections = [...nav.querySelectorAll('a')].map(link => ({
    link, target: document.getElementById(link.hash.slice(1)),
  })).filter(item => item.target);
  if (!sections.length) return () => {};
  const wide = browser.matchMedia('(min-width: 78rem)');
  const controller = new browser.AbortController();
  const { signal } = controller;
  let current;

  const body = menu.closest('.article-body');
  const references = body?.querySelector('#references');
  const progress = document.createElement('progress');
  progress.max = 100;
  progress.setAttribute('aria-label', 'Reading progress');
  if (body) summary.append(progress);

  // Finish when the last paragraph is in view, regardless of the bibliography length
  function measureProgress() {
    const bounds = body.getBoundingClientRect();
    const end = references?.getBoundingClientRect().top ?? bounds.bottom;
    const distance = Math.max(1, end - bounds.top - browser.innerHeight);
    const percent = Math.min(100, Math.max(0, Math.floor(-100 * bounds.top / distance)));
    if (progress.value === percent && summary.hasAttribute('data-progress')) return;
    progress.value = percent;
    summary.dataset.progress = percent + '%';
  }

  // Scroll only the outline so the reader's place in the article stays fixed
  function revealCurrent() {
    if (!menu.open || !current || nav.scrollHeight <= nav.clientHeight) return;
    const bounds = nav.getBoundingClientRect();
    const link = current.link.getBoundingClientRect();
    if (link.top < bounds.top) nav.scrollTop += link.top - bounds.top;
    else if (link.bottom > bounds.bottom) nav.scrollTop += link.bottom - bounds.bottom;
  }

  // Only change the active link when the reader crosses a heading
  function locate(event) {
    if (body) measureProgress();
    const line = browser.innerHeight * 0.25;
    const section = sections.findLast(item => item.target.getBoundingClientRect().top <= line) ?? sections[0];
    if (current === section) {
      if (event?.type === 'resize') revealCurrent();
      return;
    }
    current?.link.removeAttribute('aria-current');
    section.link.setAttribute('aria-current', 'location');
    summary.dataset.current = section.link.textContent;
    current = section;
    revealCurrent();
  }

  // On a narrow screen, clear the reading area after following a link
  menu.open = wide.matches;
  menu.addEventListener('toggle', revealCurrent, { signal });
  wide.addEventListener('change', () => { menu.open = wide.matches; }, { signal });
  document.addEventListener('click', event => {
    if (!wide.matches && menu.open && (!menu.contains(event.target) || event.target.closest('a'))) {
      menu.open = false;
    }
  }, { signal });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  }, { signal });
  browser.addEventListener('scroll', locate, { passive: true, signal });
  browser.addEventListener('resize', locate, { signal });
  // Web fonts and text-size changes can move headings without a window resize
  const observer = body && new browser.ResizeObserver(locate);
  if (body) observer.observe(body);
  locate();
  return () => {
    controller.abort();
    observer?.disconnect();
    progress.remove();
    delete summary.dataset.progress;
  };
}
