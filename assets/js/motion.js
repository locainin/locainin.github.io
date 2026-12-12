// Small motion targets sleep independently as they leave the viewport
if ('IntersectionObserver' in window) {
  const visible = new Set();
  const update = element => element.classList.toggle('is-visible', !document.hidden);
  const observer = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= .2) {
        visible.add(target);
        update(target);
      } else {
        visible.delete(target);
        target.classList.remove('is-visible');
      }
    }
  }, { threshold: .2 });
  for (const element of document.querySelectorAll('.clouds, .meteor, .spark, .flight, .reveal')) observer.observe(element);
  document.addEventListener('visibilitychange', () => visible.forEach(update));
}

// Share just the selected icon with its destination, including keyboard navigation
window.addEventListener('pageswap', event => {
  const transition = event.viewTransition;
  if (!transition) return;
  const link = Array.from(document.querySelectorAll('.project-shortcut a'))
    .find(anchor => anchor.href === event.activation?.entry.url);
  if (!link) {
    // Skipping a normal navigation rejects the browser's ready promise
    transition.ready.catch(error => { if (error.name !== 'AbortError') throw error; });
    transition.skipTransition();
    return;
  }
  link.classList.add('departing');
  transition.finished.finally(() => link.classList.remove('departing'));
});
