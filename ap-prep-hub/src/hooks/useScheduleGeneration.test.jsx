/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { updateDoc } from 'firebase/firestore';
import useScheduleGeneration from './useScheduleGeneration';

const mockToast = { info: jest.fn(), warning: jest.fn(), error: jest.fn() };
jest.mock('../contexts/ToastContext', () => ({ useToast: () => ({ toast: mockToast, removeToast: () => {} }) }));
jest.mock('../config/firestore', () => ({ db: {} }));
jest.mock('../services/classAssignments', () => ({ removeTask: jest.fn() }));
jest.mock('firebase/firestore', () => ({ doc: (...p) => p.slice(1).join('/'), increment: (n) => ({ plus: n }), updateDoc: jest.fn(async () => {}), Timestamp: {} }));

const hour = (h) => new Date(Date.now() + h * 3600e3);
const item = (taskId, h) => ({ taskId, taskName: taskId, startTime: hour(h), endTime: hour(h + 1), date: '2030-01-01' });
const user = { uid: 'u' };

describe('useScheduleGeneration', () => {
  let root, hook, scheduler, setAiSchedule, save;
  const render = async (tasks, aiSchedule) => {
    const Probe = () => {
      hook = useScheduleGeneration({ tasks, aiSchedule, scheduler, setAiSchedule, user, setTasks: jest.fn(), isModalOpen: false, saveAiScheduleToFirebase: save });
      return null;
    };
    await act(async () => root.render(<Probe />));
  };
  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    Object.values(mockToast).forEach((f) => f.mockClear());
    setAiSchedule = jest.fn();
    save = jest.fn(async () => {});
    scheduler = { generateWeeklySchedule: jest.fn(() => ({ schedule: { '2030-01-01': [item('a', 5)] }, blackoutConflicts: [], unscheduled: [] })) };
    root = createRoot(document.createElement('div'));
  });
  afterEach(() => act(() => root.unmount()));

  it('says nothing after the last task is deleted, and explains when asked', async () => {
    await render([], []);
    await act(() => hook.generateIntelligentSchedule({ quiet: true }));
    expect(mockToast.info).not.toHaveBeenCalled();
    await act(() => hook.generateIntelligentSchedule());
    expect(mockToast.info).toHaveBeenCalledTimes(1);
  });

  it('previews what "Plan my week" changes, and applies a quiet follow-up directly', async () => {
    await render([{ id: 'a', deadline: hour(50) }], [item('b', 2)]);
    await act(() => hook.generateIntelligentSchedule());
    expect(hook.schedulePreview.newSchedule).toHaveLength(1);
    expect(save).not.toHaveBeenCalled();
    await act(() => hook.generateIntelligentSchedule({ quiet: true }));
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('a rebuild that is stopped or finds no time keeps the old plan', async () => {
    await render([{ id: 'a', deadline: hour(-5) }], [item('a', 2)]);
    await act(() => hook.generateIntelligentSchedule({ rebuild: true }));
    expect(scheduler.generateWeeklySchedule).not.toHaveBeenCalled(); // overdue
    scheduler.generateWeeklySchedule.mockReturnValue({ schedule: {}, blackoutConflicts: [], unscheduled: [] });
    await render([{ id: 'a', deadline: hour(50) }], [item('a', 2)]);
    await act(() => hook.generateIntelligentSchedule({ rebuild: true }));
    expect(setAiSchedule).not.toHaveBeenCalled();
    expect(mockToast.warning).toHaveBeenCalledTimes(2);
  });

  it('asks about blocked times once per task, then plans with every answer', async () => {
    scheduler.generateWeeklySchedule.mockReturnValueOnce({ schedule: {}, blackoutConflicts: [{ taskId: 'a' }, { taskId: 'b' }] });
    await render([{ id: 'a', deadline: hour(9) }, { id: 'b', deadline: hour(9) }], [item('c', 2)]);
    await act(() => hook.generateIntelligentSchedule());
    expect(hook.blackoutConflicts).toHaveLength(2);
    await act(async () => hook.answerBlackouts(['a'], true));
    expect(hook.blackoutConflicts).toEqual([{ taskId: 'b' }]);
    await act(async () => hook.answerBlackouts(['b'], false));
    expect(scheduler.generateWeeklySchedule.mock.calls[1][2]).toEqual([{ taskId: 'a', approved: true }, { taskId: 'b', approved: false }]);
    expect(hook.blackoutConflicts).toEqual([]);
    expect(hook.schedulePreview).not.toBeNull();
  });

  it('adds the time of a session the student did, and undoes it if that fails', async () => {
    const past = item('a', -3);
    await render([{ id: 'a', name: 'A', deadline: hour(50), timeRequired: 3 }], [past, item('a', 2), item('a', 4)]);
    await act(() => hook.answerSessions([past], true));
    expect(updateDoc).toHaveBeenCalledWith('users/u/tasks/a', { timeSpent: { plus: 1 } });
    expect(save.mock.calls[0][0].map((i) => i.completed)).toEqual([true, undefined, undefined]);
    expect(scheduler.generateWeeklySchedule).not.toHaveBeenCalled();

    updateDoc.mockRejectedValueOnce(new Error('offline'));
    await act(() => hook.answerSessions([past], true));
    expect(save).toHaveBeenCalledTimes(1);
    expect(setAiSchedule.mock.lastCall[0][0].completed).toBeUndefined();
    expect(mockToast.error).toHaveBeenCalledTimes(1);
  });

  it('ended sessions are a record, not a plan: the first plan is still made, and a failed rebuild keeps what is coming', async () => {
    const ended = item('a', -3);
    await render([{ id: 'a', deadline: hour(50) }], [ended]);
    await act(() => hook.generateIntelligentSchedule({ auto: true }));
    expect(save).toHaveBeenCalledTimes(1);
    scheduler.generateWeeklySchedule.mockReturnValue({ schedule: { '2030-01-01': [ended] }, blackoutConflicts: [], unscheduled: [] });
    await render([{ id: 'a', deadline: hour(50) }], [ended, item('a', 2)]);
    await act(() => hook.generateIntelligentSchedule({ rebuild: true }));
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('makes one plan for quick answers, after a plan still being saved', async () => {
    jest.useFakeTimers();
    const [a, b] = [item('a', -4), item('b', -3)];
    const tasks = [{ id: 'a', deadline: hour(50), timeRequired: 2 }, { id: 'b', deadline: hour(50), timeRequired: 2 }];
    await render(tasks, [a, b, item('a', 5), item('b', 7)]);
    let saved;
    save.mockReturnValueOnce(new Promise((r) => { saved = r; }));
    let planning;
    await act(async () => { planning = hook.generateIntelligentSchedule({ rebuild: true }); });
    await act(() => hook.answerSessions([a], false));
    await act(() => hook.answerSessions([b], false));
    await act(async () => { jest.advanceTimersByTime(600); });
    expect(scheduler.generateWeeklySchedule).toHaveBeenCalledTimes(1);
    await act(async () => { saved(); await planning; });
    await act(async () => { jest.advanceTimersByTime(600); });
    expect(scheduler.generateWeeklySchedule).toHaveBeenCalledTimes(2);
    expect(scheduler.generateWeeklySchedule.mock.lastCall[0].map((t) => t.replan)).toEqual([true, true]);
    jest.useRealTimers();
  });

  it('says the time is done, not that there is none free', async () => {
    await render([{ id: 'a', deadline: hour(50), timeRequired: 1, timeSpent: 1 }], []);
    await act(() => hook.generateIntelligentSchedule());
    expect(scheduler.generateWeeklySchedule).not.toHaveBeenCalled();
    expect(mockToast.info.mock.lastCall[0]).toMatch(/done all the time you planned/);
  });
});
