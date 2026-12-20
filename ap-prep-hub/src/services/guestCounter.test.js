import { markGuestActive, markGuestConverted } from './guestCounter';
import { record } from '../../netlify/functions/guest-ping';

const STATE = 'apex.guestCounted.v1';
const setHost = (hostname) => { delete window.location; window.location = { hostname }; };
const realLocation = window.location;
// jsdom here has no crypto.getRandomValues; Node's does the same job.
if (!window.crypto?.getRandomValues) Object.defineProperty(window, 'crypto', { value: require('crypto').webcrypto });

describe('guest counter (client)', () => {
  beforeEach(() => { localStorage.clear(); global.fetch = jest.fn(() => Promise.resolve({ ok: true })); setHost('apex-scholar.com'); });
  afterAll(() => { window.location = realLocation; });

  it('pings once per device, then never again', async () => {
    await markGuestActive();
    await markGuestActive();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetch.mock.calls[0][1].body).guestId).toMatch(/^[0-9a-f]{24}$/);
    expect(localStorage.getItem(STATE)).toBe('seen');
  });

  it('retries a failed ping on the next action', async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await markGuestActive();
    expect(localStorage.getItem(STATE)).toBeNull();
    await markGuestActive();
    expect(localStorage.getItem(STATE)).toBe('seen');
  });

  it('a counted device sends a signed conversion; a never-counted one just stops counting', async () => {
    await markGuestActive();
    await markGuestConverted(() => Promise.resolve('tok'));
    expect(fetch).toHaveBeenLastCalledWith('/.netlify/functions/guest-ping', expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer tok' }) }));
    expect(localStorage.getItem(STATE)).toBe('converted');

    localStorage.clear(); fetch.mockClear();
    await markGuestConverted(() => Promise.resolve('tok'));
    await markGuestActive(); // signed out later on the same device
    expect(fetch).not.toHaveBeenCalled();
  });

  it('local dev never counts', async () => {
    setHost('localhost');
    await markGuestActive();
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe('guest-ping record()', () => {
  const FieldValue = { serverTimestamp: () => 'ts' };
  function fakeDb() {
    const docs = {};
    const ref = { id: 'abc' };
    const tx = {
      get: async () => ({ exists: 'abc' in docs, data: () => docs.abc }),
      set: (_, v) => { docs.abc = v; },
      update: (_, v) => { docs.abc = { ...docs.abc, ...v }; },
    };
    return { docs, collection: () => ({ doc: () => ref }), runTransaction: (fn) => fn(tx) };
  }

  it('creates a guest once and converts it once', async () => {
    const db = fakeDb();
    await record(db, FieldValue, 'abc', true); // never counted: nothing to convert
    expect(db.docs.abc).toBeUndefined();
    await record(db, FieldValue, 'abc', false);
    await record(db, FieldValue, 'abc', false);
    expect(db.docs.abc).toEqual({ converted: false, firstSeen: 'ts' });
    await record(db, FieldValue, 'abc', true);
    expect(db.docs.abc).toEqual({ converted: true, firstSeen: 'ts', convertedAt: 'ts' });
    await record(db, FieldValue, 'abc', false); // signed out again: stays converted
    expect(db.docs.abc.converted).toBe(true);
  });
});
