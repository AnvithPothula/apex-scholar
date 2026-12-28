import { removeTask, syncAssignmentsToTasks } from './classAssignments';
import { loadFirestore } from '../config/firestoreLazy';
import { getMyClasses } from './classes';

jest.mock('../config/firestoreLazy', () => ({ loadFirestore: jest.fn() }));
jest.mock('./classes', () => ({ getMyClasses: jest.fn() }));
jest.mock('./ai/mcqGenerator', () => ({}));
jest.mock('./geminiService', () => ({}));

const task = (key, fields) => {
  const data = { classAssignmentKey: key, is_completed: false, ...fields };
  return { ref: key, get: (f) => data[f] };
};

test('follows a moved due date and drops the task for a deleted assignment', async () => {
  const due = '2027-01-20T23:59:00.000Z';
  const fs = {
    db: {}, collection: jest.fn(), query: jest.fn(), where: jest.fn(), serverTimestamp: jest.fn(),
    doc: jest.fn((...p) => p.slice(1).join('/')),
    getDoc: jest.fn(async (ref) => (ref.endsWith('/s1')
      ? { exists: () => false }
      : { exists: () => true, data: () => ({ ownerIds: ['teacher'] }) })),
    getDocs: jest.fn()
      // the student's synced tasks
      .mockResolvedValueOnce({ docs: [
        task('C1/a1', { name: 'Unit 3 test', deadline: { toMillis: () => Date.parse('2027-01-10T23:59:00.000Z') } }),
        task('C1/gone', { name: 'Deleted quiz' }),
        task('C1/gone2', { name: 'Old finished quiz', is_completed: true }),
      ] })
      // the class's assignments
      .mockResolvedValueOnce({ docs: [{ id: 'a1', data: () => ({ title: 'Unit 3 test', dueAt: due }) }] }),
    updateDoc: jest.fn(), deleteDoc: jest.fn(), addDoc: jest.fn(),
  };
  loadFirestore.mockResolvedValue(fs);
  getMyClasses.mockResolvedValue([{ id: 'C1', name: 'AP Bio' }]);

  await syncAssignmentsToTasks('student');

  expect(fs.updateDoc).toHaveBeenCalledWith('C1/a1', { name: 'Unit 3 test', deadline: new Date(due) });
  expect(fs.deleteDoc).toHaveBeenCalledTimes(1);
  expect(fs.deleteDoc).toHaveBeenCalledWith('C1/gone');
  expect(fs.addDoc).not.toHaveBeenCalled();
});

test('an untitled assignment is named after its unit or past question', async () => {
  const set = jest.fn();
  loadFirestore.mockResolvedValue({
    db: {}, doc: jest.fn(), serverTimestamp: jest.fn(),
    writeBatch: () => ({ set, commit: jest.fn() }),
  });
  const { saveAssignment } = jest.requireActual('./classAssignments');
  await saveAssignment('C1', { uid: 't' }, { type: 'studyPack', title: ' ', config: { pack: 'bio-2', packTitle: 'Unit 2: Cells' } });
  await saveAssignment('C1', { uid: 't' }, { type: 'pastFrq', config: { exam: { year: 2025 }, questionLabel: 'Question 4 · Conceptual Analysis' } });
  await saveAssignment('C1', { uid: 't' }, { type: 'practiceTest', config: {} });
  expect(set.mock.calls.map((c) => c[1].title)).toEqual(['Unit 2: Cells', '2025 Question 4 · Conceptual Analysis', 'Practice test']);
});

test('removed class homework is hidden, not deleted, and the sync leaves it that way', async () => {
  const fs = {
    db: {}, collection: jest.fn(), query: jest.fn(), where: jest.fn(), serverTimestamp: jest.fn(),
    doc: jest.fn((...p) => p.slice(1).join('/')),
    getDoc: jest.fn(async (ref) => (ref.endsWith('/s1') ? { exists: () => false } : { exists: () => true, data: () => ({ ownerIds: ['teacher'] }) })),
    getDocs: jest.fn()
      .mockResolvedValueOnce({ docs: [task('C1/a1', { name: 'Quiz', is_completed: true, removed: true }), task('C1/gone', { is_completed: true, removed: true })] })
      .mockResolvedValueOnce({ docs: [{ id: 'a1', data: () => ({ title: 'Quiz' }) }] }),
    updateDoc: jest.fn(), deleteDoc: jest.fn(), addDoc: jest.fn(),
  };
  loadFirestore.mockResolvedValue(fs);
  getMyClasses.mockResolvedValue([{ id: 'C1', name: 'AP Bio' }]);

  await removeTask('s1', { id: 't1', classAssignmentKey: 'C1/a1' });
  await removeTask('s1', { id: 't2' });
  expect(fs.updateDoc).toHaveBeenCalledWith('users/s1/tasks/t1', { removed: true });
  expect(fs.deleteDoc.mock.calls).toEqual([['users/s1/tasks/t2']]);

  await syncAssignmentsToTasks('s1');
  expect(fs.addDoc).not.toHaveBeenCalled();
  expect(fs.deleteDoc).toHaveBeenLastCalledWith('C1/gone'); // the teacher deleted it: nothing left to remember
});
