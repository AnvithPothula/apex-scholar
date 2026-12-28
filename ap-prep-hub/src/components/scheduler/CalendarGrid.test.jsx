/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { format } from 'date-fns';
import { getDoc } from 'firebase/firestore';
import CalendarGrid from './CalendarGrid';
import CalendarHeader from './CalendarHeader';

let mockUser = null;
let mockExams = [];
jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ user: mockUser })
}));

jest.mock('../../config/firestore', () => ({
  db: {}
}));

jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  getDoc: jest.fn()
}));

jest.mock('../../constants/apExamDates', () => ({
  getUpcomingExamsSync: () => mockExams
}));

describe('CalendarGrid', () => {
  let container;
  let root;

  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    document.body.removeChild(container);
  });

  it('renders week tasks that use SmartScheduler startTime/endTime fields', () => {
    const taskDate = new Date(2026, 4, 13, 9, 0, 0);
    const taskEnd = new Date(2026, 4, 13, 10, 0, 0);
    const taskDateKey = format(taskDate, 'yyyy-MM-dd');

    act(() => {
      root.render(
        <CalendarGrid
          currentDate={taskDate}
          viewMode="week"
          tasks={[]}
          onTaskClick={jest.fn()}
          getTasksForDate={(day) => (
            format(day, 'yyyy-MM-dd') === taskDateKey
              ? [{
                  id: 'session-1',
                  taskId: 'task-1',
                  name: 'Calculus Review',
                  subject: 'AP Calculus',
                  startTime: taskDate.toISOString(),
                  endTime: taskEnd.toISOString(),
                  difficulty: 'Medium'
                }]
              : []
          )}
        />
      );
    });

    expect(container.textContent).toContain('Calculus Review');
    expect(container.textContent).toContain('AP Calculus');
  });

  it('steps to a Monday, and opens an empty day at the first session of its week', () => {
    const onDateChange = jest.fn();
    act(() => root.render(<CalendarHeader currentDate={new Date(2026, 4, 9)} viewMode="week" onDateChange={onDateChange} onViewModeChange={jest.fn()} />));
    act(() => container.querySelector('[aria-label="Next week"]').click());
    const monday = onDateChange.mock.calls[0][0];
    expect(format(monday, 'yyyy-MM-dd')).toBe('2026-05-11');

    const start = new Date(2026, 4, 13, 15);
    const session = { id: 's', taskId: 't', name: 'Review', subject: 'AP Calculus', startTime: start.toISOString(), endTime: new Date(2026, 4, 13, 16).toISOString() };
    act(() => root.render(
      <CalendarGrid currentDate={monday} viewMode="week" tasks={[]} onTaskClick={jest.fn()}
        getTasksForDate={(day) => (day.getDate() === 13 ? [session] : [])} />
    ));
    // 2 PM at 4rem an hour: an hour above the 3 PM session, not the default 8 AM.
    const scrolled = [...container.querySelectorAll('div')].map((d) => d.scrollTop).filter(Boolean);
    expect(scrolled).toEqual([14 * 4 * 16]);
  });

  it('draws a break block between two sessions that have a real gap', () => {
    // The scheduler leaves a 15-minute buffer after every session and it was
    // invisible on the calendar. This is that buffer, made visible.
    const day = new Date(2026, 4, 13, 9, 0, 0);
    const key = format(day, 'yyyy-MM-dd');
    const at = (h, m) => new Date(2026, 4, 13, h, m, 0);

    act(() => {
      root.render(
        <CalendarGrid
          currentDate={day}
          viewMode="week"
          tasks={[]}
          onTaskClick={jest.fn()}
          getTasksForDate={(d) => (format(d, 'yyyy-MM-dd') === key
            ? [
                { id: 's1', name: 'Calc review', startTime: at(9, 0), endTime: at(10, 0) },
                { id: 's2', name: 'Bio reading', startTime: at(10, 15), endTime: at(11, 0) },
              ]
            : [])}
          onDateClick={jest.fn()}
        />
      );
    });

    expect(container.textContent).toContain('15 minute break');
    expect(container.textContent).toContain('Calc review');
    expect(container.textContent).toContain('Bio reading');
  });

  it('does not draw a break across a gap that is not a break', () => {
    // A five-hour hole is the school day, not a rest. Labelling it would be
    // worse than leaving it blank.
    const day = new Date(2026, 4, 13, 9, 0, 0);
    const key = format(day, 'yyyy-MM-dd');
    const at = (h, m) => new Date(2026, 4, 13, h, m, 0);

    act(() => {
      root.render(
        <CalendarGrid
          currentDate={day}
          viewMode="week"
          tasks={[]}
          onTaskClick={jest.fn()}
          getTasksForDate={(d) => (format(d, 'yyyy-MM-dd') === key
            ? [
                { id: 's1', name: 'Morning block', startTime: at(9, 0), endTime: at(10, 0) },
                { id: 's2', name: 'Evening block', startTime: at(15, 0), endTime: at(16, 0) },
              ]
            : [])}
          onDateClick={jest.fn()}
        />
      );
    });

    expect(container.textContent).toContain('Morning block');
    expect(container.textContent).not.toContain('break');
  });

  it('does not make a break clickable — there is no task behind it', () => {
    const day = new Date(2026, 4, 13, 9, 0, 0);
    const key = format(day, 'yyyy-MM-dd');
    const at = (h, m) => new Date(2026, 4, 13, h, m, 0);
    const onTaskClick = jest.fn();

    act(() => {
      root.render(
        <CalendarGrid
          currentDate={day}
          viewMode="week"
          tasks={[]}
          onTaskClick={onTaskClick}
          getTasksForDate={(d) => (format(d, 'yyyy-MM-dd') === key
            ? [
                { id: 's1', name: 'A', startTime: at(9, 0), endTime: at(10, 0) },
                { id: 's2', name: 'B', startTime: at(10, 20), endTime: at(11, 0) },
              ]
            : [])}
          onDateClick={jest.fn()}
        />
      );
    });

    const breakEl = [...container.querySelectorAll('[aria-label]')]
      .find((el) => el.getAttribute('aria-label') === '20 minute break');
    expect(breakEl).toBeTruthy();
    expect(breakEl.getAttribute('role')).toBeNull();
    act(() => { breakEl.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    expect(onTaskClick).not.toHaveBeenCalled();
  });

  it('shows every exam on a day, and portfolio deadlines, in the month view', async () => {
    mockUser = { uid: 'u1' };
    getDoc.mockResolvedValue({ exists: () => true, data: () => ({ subjects: [] }) });
    mockExams = [
      { subject: 'AP Biology', time: '12:00 PM', examDate: new Date(2027, 4, 3), submission: null },
      { subject: 'AP Human Geography', time: '8:00 AM', examDate: new Date(2027, 4, 3), submission: null },
      { subject: 'AP Computer Science Principles', time: '8:00 AM', examDate: new Date(2027, 4, 14),
        submission: { label: 'Create performance task', time: '11:59 PM', dueDate: new Date(2027, 3, 30) } },
    ];
    await act(async () => {
      root.render(
        <CalendarGrid currentDate={new Date(2027, 4, 1)} viewMode="month" tasks={[]} onTaskClick={jest.fn()} getTasksForDate={() => []} />
      );
    });
    expect(container.textContent).toContain('Biology Exam');
    expect(container.textContent).toContain('Human Geography Exam'); // .find() used to drop one
    expect(container.textContent).toContain('Computer Science Principles: Create performance task');
    expect(container.querySelector('[aria-label="Open the week of May 3, 2 AP exams"]')).not.toBeNull();
    mockUser = null;
    mockExams = [];
  });
});
