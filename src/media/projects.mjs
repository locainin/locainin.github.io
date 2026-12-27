import { playSheet } from './sheets.mjs';
import { initMedia } from './controller.mjs';

const dispose = initMedia(document, window, playSheet);
for (const next of document.querySelectorAll('[data-next-trace]')) {
  // Only the visible trace runs its CSS cycle
  const scenes = [...next.closest('figure').querySelectorAll('[data-trace]')];
  const advance = () => {
    const current = scenes.findIndex(scene => !scene.hasAttribute('display'));
    scenes[current].setAttribute('display', 'none');
    scenes[(current + 1) % scenes.length].removeAttribute('display');
  };
  const handoff = event => {
    if (event.target === event.currentTarget) advance();
  };
  // The scene fades out before the handoff and stops ticking offscreen
  for (const scene of scenes) scene.addEventListener('animationiteration', handoff);
  next.addEventListener('click', advance);
  next.hidden = false;
  if (import.meta.hot) import.meta.hot.dispose(() => {
    for (const scene of scenes) scene.removeEventListener('animationiteration', handoff);
    next.removeEventListener('click', advance);
  });
}
// Development updates release players and listeners before starting again
if (import.meta.hot) import.meta.hot.dispose(dispose);
