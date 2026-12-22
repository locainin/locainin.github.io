// Apply the preferred palette before the page paints
(() => {
  const root = document.documentElement;
  // Use local midnight and keep the seasonal palette independent of the saved theme
  const finish = new Date(2027, 0, 1);
  function updateChristmas() {
    const now = new Date();
    if (now < new Date(2026, 11, 1) || now >= finish) {
      delete root.dataset.christmas;
      return;
    }
    root.dataset.christmas = '';
    // A full December exceeds the maximum browser timeout
    setTimeout(updateChristmas, Math.min(finish - now, 86_400_000));
  }
  updateChristmas();

  let saved;
  try {
    saved = localStorage.getItem('theme');
  } catch {
    // Reading can be blocked by browser privacy settings
  }
  let explicit = saved === 'light' || saved === 'dark';
  const systemTheme = window.matchMedia?.('(prefers-color-scheme: light)');
  root.dataset.theme = explicit ? saved : systemTheme?.matches ? 'light' : 'dark';

  let button;
  const updateLabel = () => {
    if (!button) return;
    const light = root.dataset.theme === 'light';
    button.setAttribute('aria-checked', String(light));
    button.querySelector('[data-theme-label]').textContent = light ? 'Light' : 'Dark';
  };

  // Follow system changes only until a theme is chosen
  systemTheme?.addEventListener?.('change', (event) => {
    if (explicit) return;
    root.dataset.theme = event.matches ? 'light' : 'dark';
    updateLabel();
  });

  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme-toggle');
    if (!button) return;
    button.hidden = false;
    updateLabel();

    button.addEventListener('click', () => {
      // Keep this choice for the page even if storage is blocked
      explicit = true;
      const toggle = () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        updateLabel();
        try {
          localStorage.setItem('theme', root.dataset.theme);
        } catch {
          // Theme switching still works when saving is unavailable
        }
      };
      // Capture only explicit toggles, never the first paint or system changes
      if (document.startViewTransition && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        document.startViewTransition(toggle);
      } else toggle();
    });
  });
})();
