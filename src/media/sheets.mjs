// Only the URLs enter the main bundle. Load the image and its timing data on demand
const images = import.meta.glob('../../assets/frames/*.webp', { eager: true, query: '?url', import: 'default' });
const timelines = import.meta.glob('../../assets/frames/*.json', { import: 'default' });

export function playSheet(picture, fallback) {
  const slug = picture.closest('[data-project]').dataset.project;
  const path = '../../assets/frames/' + slug;
  const load = timelines[path + '.json'];
  const url = images[path + '.webp'];
  if (!load || !url || !window.createImageBitmap) return;

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) return;
  canvas.setAttribute('aria-hidden', 'true');
  const sheet = new Image();
  sheet.src = url;
  let stopped = false;
  let timer;
  let bitmap;

  Promise.all([sheet.decode(), load()]).then(async ([, frames]) => {
    if (stopped) return;
    bitmap = await createImageBitmap(sheet);
    sheet.removeAttribute('src');
    if (stopped) {
      bitmap.close();
      return;
    }
    // Each loop must end with a hold so the draw loop always yields
    if (!(frames.at(-1)?.[0] > 0)) throw new Error('Missing frame duration');
    // The first patch covers the entire stage and resets it on every loop
    canvas.width = frames[0][3];
    canvas.height = frames[0][4];
    let index = 0;
    let deadline = performance.now();
    function paint() {
      // A timer rounding down must not split a single frame across paints
      const now = Math.max(deadline, performance.now());
      // Apply missed deltas together after a long task, without queuing stale timers
      if (now - deadline > 500) deadline = now;
      // Zero-delay entries are disjoint patches belonging to the same frame
      do {
        const [duration, x, y, width, height, left, top] = frames[index];
        context.drawImage(bitmap, x, y, width, height, left, top, width, height);
        deadline += duration;
        index = (index + 1) % frames.length;
      } while (deadline <= now);
      timer = setTimeout(paint, deadline - performance.now());
    }
    paint();
    picture.before(canvas);
    picture.hidden = true;
  }).catch(() => {
    if (!stopped) fallback();
  });

  return () => {
    stopped = true;
    clearTimeout(timer);
    bitmap?.close();
    sheet.removeAttribute('src');
    canvas.remove();
    canvas.width = 0;
    picture.hidden = false;
  };
}
