// A visible tab can still have the whole terminal above the viewport
export function observeTerminal(browser, terminal, update) {
  let visible = !browser.IntersectionObserver;
  const sync = () => update(visible && !browser.document.hidden);
  const observer = browser.IntersectionObserver && new browser.IntersectionObserver(entries => {
    visible = entries.at(-1).isIntersecting;
    sync();
  });
  observer?.observe(terminal);
  browser.document.addEventListener('visibilitychange', sync);
  sync();
  return () => {
    observer?.disconnect();
    browser.document.removeEventListener('visibilitychange', sync);
  };
}
