import plan from './city.json';
import { advance, HALF_CYCLE, signal } from './traffic.mjs';

const { streets, avenues, boulevard, size, width, height, angle } = plan;

// Paint halos once instead of blurring hundreds of small lights on each frame
function sprite(paint) {
  const image = document.createElement('canvas');
  image.width = 64;
  image.height = 40;
  const brush = image.getContext('2d');
  brush.translate(32, 20);
  paint(brush);
  return image;
}

// Keep headlights on and brighten only the rear lamps under braking
function vehicle(color, length) {
  function paint(braking) {
    return sprite(brush => {
      brush.fillStyle = color;
      brush.fillRect(-length, -5, length * 2, 10);
      brush.fillStyle = '#13182b';
      brush.fillRect(length - 7, -4, 4, 8);
      brush.fillRect(2 - length, -4, 3, 8);
      const beam = brush.createLinearGradient(length, 0, 32, 0);
      beam.addColorStop(0, '#ffe5b553');
      beam.addColorStop(1, '#ffe5b500');
      brush.fillStyle = beam;
      brush.beginPath();
      brush.moveTo(length, -5);
      brush.lineTo(32, -10);
      brush.lineTo(32, 10);
      brush.lineTo(length, 5);
      brush.fill();
      brush.shadowBlur = 6;
      for (const y of [-5, 1]) {
        brush.shadowColor = brush.fillStyle = '#ffebc4';
        brush.fillRect(length - 1, y, 4, 4);
        brush.shadowColor = brush.fillStyle = braking ? '#ff4836' : '#ae3932';
        brush.fillRect(-length - 1, y, braking ? 5 : 3, 4);
      }
    });
  }
  return { cruise: paint(false), brake: paint(true) };
}

function createScene() {
  const lanes = [];
  const junctions = [];
  for (const [row, y] of avenues.entries()) {
    for (const [column, x] of streets.entries()) {
      // Stagger adjacent lights so traffic flows across the district in waves
      junctions.push({ x, y, phase: column * 9 + row * 11 });
    }
  }

  function addRoad(center, vertical) {
    const length = size[vertical ? 1 : 0];
    const main = !vertical && center === boulevard;
    const offsets = main ? [14, 39] : [16];
    for (const direction of [-1, 1]) {
      const crossings = junctions.filter(j => (vertical ? j.x : j.y) === center).map(j => {
        const distance = vertical ? j.y : j.x;
        const half = vertical && j.y === boulevard ? 54 : 34;
        return {
          stop: (direction > 0 ? distance : length - distance) - half - 36,
          phase: j.phase + (vertical ? HALF_CYCLE : 0),
        };
      }).sort((a, b) => a.stop - b.stop);
      for (const offset of offsets) {
        const cars = [];
        // Quieter side streets feed a slightly faster, busier boulevard
        const speed = (main ? 46 : 38) + (lanes.length * 7) % 8;
        for (let position = length - center % speed; position > 0; position -= (main ? 110 : 156) + Math.random() * 168) {
          cars.push({ position, speed, vehicle: vehicles[Math.floor(Math.random() * vehicles.length)] });
        }
        lanes.push({ center, vertical, length, direction, offset, crossings, speed, cars });
      }
    }
  }

  const vehicles = [
    vehicle('#9696a4', 10), vehicle('#49516b', 9), vehicle('#73515b', 10),
    vehicle('#394359', 11), vehicle('#808290', 14), vehicle('#646677', 9),
  ];
  streets.forEach(x => addRoad(x, true));
  avenues.forEach(y => addRoad(y, false));

  const lamps = {};
  for (const [name, color] of Object.entries({ green: '#53ffbd', amber: '#ffb241', red: '#ff4236' })) {
    lamps[name] = sprite(brush => {
      brush.shadowBlur = 10;
      brush.shadowColor = brush.fillStyle = color;
      brush.beginPath();
      brush.arc(0, 0, 6, 0, 2 * Math.PI);
      brush.fill();
      brush.fill();
    });
  }
  return { lanes, junctions, lamps };
}

function start(canvas) {
  let ctx;
  let scene;
  let camera;
  let signals;
  let seconds = 0;
  let frame;
  let last;
  let visible = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Test the center plus the full rotated sprite radius against the unmasked crop
  let fadeStart;
  let scale;
  function inFrame(matrix, x, y, radius) {
    const u = matrix.a * x + matrix.c * y + matrix.e;
    const v = matrix.b * x + matrix.d * y + matrix.f;
    const pad = radius * scale;
    return u >= -pad && u <= canvas.width + pad && v >= fadeStart - pad && v <= canvas.height + pad;
  }

  function draw() {
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const lane of scene.lanes) {
      ctx.setTransform(lane.transform);
      for (const car of lane.cars) {
        if (!inFrame(lane.transform, car.position, lane.offset, 40)) continue;
        ctx.drawImage(car.braking ? car.vehicle.brake : car.vehicle.cruise, car.position - 32, lane.offset - 20);
      }
    }
    ctx.setTransform(camera);
    const { lamps } = scene;
    for (const { x, y, phase } of signals) {
      const edge = y === boulevard ? 61 : 41;
      const horizontal = lamps[signal(seconds + phase)];
      const vertical = lamps[signal(seconds + phase + HALF_CYCLE)];
      for (let side = -1; side <= 1; side += 2) {
        ctx.drawImage(horizontal, x - side * 48 - 32, y + side * edge - 20);
        ctx.drawImage(vertical, x - side * 41 - 32, y - side * edge - 20);
      }
    }
  }

  function step(dt) {
    seconds += dt;
    for (const lane of scene.lanes) advance(lane, seconds, dt);
  }

  function tick(now) {
    // Carry fractional frame time forward on displays that do not divide evenly into 30 fps
    const interval = 1000 / 30;
    const elapsed = Math.min(now - last, 100);
    if (elapsed >= interval) {
      const steps = Math.floor(elapsed / interval);
      for (let i = 0; i < steps; i++) step(1 / 30);
      last = now - (elapsed - steps * interval);
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  const list = document.querySelector('.writing-archive');
  const city = canvas.parentElement;
  const resize = new ResizeObserver(layout);

  function layout() {
    const bounds = city.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      // Light mode hides the city. Retain the simulation but release its large bitmap
      canvas.width = canvas.height = 0;
      return;
    }
    // Anchor the fade to the last row even after wrapping, font swaps or new articles
    const overlap = Math.max(0, list.getBoundingClientRect().bottom - bounds.top);
    city.style.setProperty('--clear', `${100 * overlap / bounds.height}%`);
    // Match the background's cover scale and focus without allocating the hidden panorama
    const cover = Math.max(bounds.width / width, bounds.height / height);
    const focus = parseFloat(getComputedStyle(city).getPropertyValue('--focus')) / 100;
    const density = Math.min(devicePixelRatio, 1 / cover);
    const w = Math.round(bounds.width * density);
    const h = Math.round(bounds.height * density);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    scale = cover * density;
    fadeStart = overlap * density;
    const firstLayout = !camera;
    ctx.resetTransform();
    ctx.translate(width * scale / 2 + (w - width * scale) * focus, h / 2);
    ctx.scale(scale, scale);
    ctx.rotate(-angle * Math.PI / 180);
    ctx.translate(-size[0] / 2, -size[1] / 2);
    camera = ctx.getTransform();

    // Cache lane transforms until the camera changes, leaving only the cars to move
    for (const lane of scene.lanes) {
      ctx.setTransform(camera);
      if (lane.vertical) ctx.rotate(Math.PI / 2);
      ctx.translate(lane.direction > 0 ? 0 : lane.length, lane.vertical ? -lane.center : lane.center);
      ctx.scale(lane.direction, lane.direction);
      lane.transform = ctx.getTransform();
    }
    // Include all four lamp halos when a junction straddles the crop
    signals = scene.junctions.filter(j => inFrame(camera, j.x, j.y, 120));
    draw();
    if (firstLayout) update();
  }

  function update() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (!scene) {
      ctx = canvas.getContext('2d');
      if (!ctx) return;
      scene = createScene();
      // Form queues only once, when the city first enters view
      for (let i = 0; i < 400; i++) step(.05);
      resize.observe(city);
      resize.observe(list);
    }
    if (camera && !reduced.matches) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  if (import.meta.hot) import.meta.hot.dispose(() => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    document.removeEventListener('visibilitychange', update);
    reduced.removeEventListener('change', update);
  });
}

start(document.querySelector('.archive-city canvas'));
