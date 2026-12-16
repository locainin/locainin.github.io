// Give the last car through amber three more seconds before cross traffic moves
export const HALF_CYCLE = 20;
const BRAKE = 25;
const ACCELERATION = 17;

export function signal(seconds) {
  const phase = seconds % (2 * HALF_CYCLE);
  return phase < 14 ? 'green' : phase < 17 ? 'amber' : 'red';
}

export function advance(lane, seconds, dt) {
  // Cars are ordered front to back in the direction of travel
  let lead;
  // Each following car can only be approaching the same stop or an earlier one
  let next = lane.crossings.length;
  for (const car of lane.cars) {
    while (next > 0 && lane.crossings[next - 1].stop >= car.position) next--;
    const crossing = lane.crossings[next];
    let gap = Infinity;
    const speed = car.speed;
    if (crossing) {
      const color = signal(seconds + crossing.phase);
      const distance = crossing.stop - car.position;
      // Decide once on amber so a braking car cannot change its mind near the line
      if (color === 'amber' && car.amber !== crossing) {
        car.amber = crossing;
        car.committed = distance < speed ** 2 / (2 * BRAKE);
      }
      if (color !== 'amber') car.amber = null;
      if (color === 'red' || (color === 'amber' && !car.committed)) gap = distance;
    }

    let target = Math.min(lane.speed, Math.sqrt(2 * BRAKE * gap));
    if (lead) {
      // Leave space for reaction time at speed and let the queue open up in stages
      const room = Math.max(0, lead.position - car.position - 34);
      gap = Math.min(gap, room);
      target = Math.min(target, Math.sqrt(lead.speed ** 2 + 2 * BRAKE * Math.max(0, room - .55 * lead.speed)));
      if (speed === 0 && room < 4) target = 0;
    }
    car.speed = Math.max(0, Math.min(target, speed + ACCELERATION * dt));
    if (car.speed * dt >= gap) {
      car.position += gap;
      car.speed = 0;
    } else {
      car.position += car.speed * dt;
    }
    car.braking = car.speed < 1 || car.speed < speed - dt;
    lead = car;
  }

  // Keep the entrance clear when a group leaves the road together
  if (lane.cars[0].position > lane.length + 40) {
    const car = lane.cars.shift();
    car.position = Math.min(-40, (lane.cars.at(-1)?.position ?? 0) - 112);
    lane.cars.push(car);
  }
}
