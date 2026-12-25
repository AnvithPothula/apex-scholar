import { project } from './PerspectiveLab';

const eye = { eyeX: 1, eyeY: 1.6, away: 5 };

test('things on the picture keep their size, and everything far away meets at eye level', () => {
  expect(project([-3, 0, 0], eye)).toEqual([-3, 0]);
  const [x, y] = project([-3, 0, 1e7], eye);
  expect(x).toBeCloseTo(1, 4);
  expect(y).toBeCloseTo(1.6, 4);
});

test('a person as far behind the picture as you are in front is half size, and eyes level with yours stay on the horizon', () => {
  const [head, foot] = [project([0, 1.7, 5], eye), project([0, 0, 5], eye)];
  expect(head[1] - foot[1]).toBeCloseTo(0.85);
  [1, 4, 9].forEach((z) => expect(project([0, 1.6, z], eye)[1]).toBeCloseTo(1.6));
});
