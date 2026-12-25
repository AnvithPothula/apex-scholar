import { TEXTURES, texture } from './SoilLab';
import { belt } from './WindsLab';
import { sunlight } from './SunAngleLab';
import { cross } from './RainShadowLab';
import { phase } from './EnsoLab';

// Which drawn region holds the point (sand, clay)? Ray casting.
const inside = ([x, y], corners) => corners.reduce((hit, [x1, y1], i) => {
  const [x2, y2] = corners[(i + 1) % corners.length];
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !hit : hit;
}, false);

it('soil-lab: the drawn regions match the texture rules and fill the triangle', () => {
  const wrong = [];
  for (let sand = 0.3; sand < 100; sand += 1) {
    for (let clay = 0.4; sand + clay < 100; clay += 1) {
      const drawn = Object.keys(TEXTURES).filter((n) => inside([sand, clay], TEXTURES[n].corners));
      if (drawn.length !== 1 || drawn[0] !== texture(sand, clay)) wrong.push([sand, clay, drawn, texture(sand, clay)]);
    }
  }
  expect(wrong).toEqual([]);
  expect([[40, 20], [95, 3], [15, 70], [10, 8]].map((s) => texture(...s))).toEqual(['Loam', 'Sand', 'Clay', 'Silt']);
});

it('winds-lab: belts and wind names in both hemispheres', () => {
  expect([0, 15, 30, 45, 60, 75, 90].map((l) => belt(l, true).air.split(' ')[0])).toEqual(['rises', 'moves', 'sinks', 'moves', 'rises', 'moves', 'sinks']);
  expect([15, 45, 75, -15, -45, -75].map((l) => belt(l, true).from)).toEqual(['northeast', 'southwest', 'northeast', 'southeast', 'northwest', 'southeast']);
  expect([belt(30, false).air, belt(30, false).from]).toEqual(['moves toward the equator', undefined]);
});

it('sun-angle-lab: noon height and day length', () => {
  const june = sunlight(40, 6);
  expect([june.height, june.hours].map((v) => Math.round(v * 10) / 10)).toEqual([73.4, 14.8]);
  expect(sunlight(40, 12).height).toBeCloseTo(26.6);
  expect([sunlight(90, 6).hours, sunlight(-90, 6).hours, sunlight(70, 12).hours, sunlight(0, 6).hours].map(Math.round)).toEqual([24, 0, 0, 12]);
  expect([sunlight(50, 6, 0), sunlight(50, 12, 0)].map((s) => [s.height, s.hours])).toEqual([[40, 12], [40, 12]]);
});

it('rain-shadow-lab: higher mountains give a drier, warmer far side', () => {
  const low = cross(1, 70);
  const high = cross(4, 70);
  expect(cross(1, 30).cloud).toBe(false);
  expect(high.farHumidity).toBeLessThan(low.farHumidity);
  expect(high.far).toBeGreaterThan(low.far);
  expect(high.far - 25).toBeCloseTo(4 * (4 - high.base));
  // Just above the cloud base almost no rain falls, so humidity barely changes.
  expect(Math.abs(cross(low.base + 0.01, 70).farHumidity - 70)).toBeLessThan(4);
});

it('enso-lab: weak winds give El Niño, strong winds La Niña', () => {
  expect([0, 30, 35, 75, 80, 100].map(phase)).toEqual(['nino', 'nino', 'normal', 'normal', 'nina', 'nina']);
});
