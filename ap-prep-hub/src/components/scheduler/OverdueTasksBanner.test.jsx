/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import OverdueTasksBanner from './OverdueTasksBanner';

jest.mock('../../contexts/ConfirmContext', () => ({ useConfirm: () => async () => true }));

const task = { id: 't1', name: 'Lab report', subject: 'AP Biology', deadline: new Date(Date.now() - 86400000) };

// React tracks an input's value, so set it through the native setter or the
// change event is ignored.
const typeInto = (input, value) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

describe('OverdueTasksBanner', () => {
  let container;
  let root;
  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('opens from a real button and only moves to a future time, when asked', () => {
    const onReschedule = jest.fn();
    act(() => root.render(<OverdueTasksBanner tasks={[task]} onReschedule={onReschedule} onDelete={jest.fn()} onDismiss={jest.fn()} />));

    const toggle = container.querySelector('button[aria-expanded]');
    expect(toggle.textContent).toMatch(/1 overdue task/);
    act(() => toggle.click());
    const input = container.querySelector('input[aria-label="New due date for Lab report"]');

    // A typed year mid-edit ("0002") or any past time must not move the task.
    const move = container.querySelector('button[aria-label="Move Lab report to the new due date"]');
    act(() => typeInto(input, '0002-12-15T10:00'));
    expect(move.disabled).toBe(true);

    const next = new Date(Date.now() + 2 * 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const future = `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(next.getDate())}T10:00`;
    act(() => typeInto(input, future));
    expect(onReschedule).not.toHaveBeenCalled(); // the time may still change
    act(() => move.click());
    expect(onReschedule).toHaveBeenCalledWith(task, future);
    expect(container.querySelector('button[aria-label="Delete Lab report"]')).not.toBeNull();
  });
});
