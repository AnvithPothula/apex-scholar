import { visibleRows } from './classes';

const rows = [{ uid: 'teacher' }, { uid: 'amy' }, { uid: 'ben' }];

test('everyone sees the full leaderboard unless the teacher hides it', () => {
  expect(visibleRows(rows, { ownerIds: ['teacher'] }, 'amy')).toHaveLength(3);
});

test('a hidden leaderboard shows a student only their own row; owners still see all', () => {
  const klass = { ownerIds: ['teacher'], leaderboardHidden: true };
  expect(visibleRows(rows, klass, 'amy')).toEqual([{ uid: 'amy' }]);
  expect(visibleRows(rows, klass, 'teacher')).toHaveLength(3);
  expect(visibleRows(rows, { ownerId: 'teacher', leaderboardHidden: true }, 'ben')).toEqual([{ uid: 'ben' }]);
});
