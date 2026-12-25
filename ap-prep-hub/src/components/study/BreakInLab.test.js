import { ATTACKS, CONTROLS, attack } from './BreakInLab';
import { RISKS, risk } from './RiskLab';

const ALL = Object.keys(CONTROLS);

test('with no controls every attack succeeds and nobody notices', () => {
  Object.keys(ATTACKS).forEach((id) => expect(attack(id, [])).toMatchObject({ status: 'Missed', layers: 0 }));
  expect(attack('tailgate', [])).toMatchObject({ end: 'server', lost: ['papers left on desks', 'customer data on the servers'] });
});

test('each control does only its own job', () => {
  expect(attack('piggyback', ['training'])).toMatchObject({ end: 'door', by: 'training', status: 'Stopped' });
  // Tailgating works because the employee doesn't notice, so training spots it later but can't stop it.
  expect(attack('tailgate', ['training'])).toMatchObject({ end: 'server', spotted: ['training'], status: 'Spotted' });
  expect(attack('clone', ['vestibule'])).toMatchObject({ end: 'server', status: 'Missed', layers: 0 });
  expect(attack('clone', ['lock'])).toMatchObject({ end: 'office', lost: ['papers left on desks'], status: 'Missed' });
  expect(attack('clone', ['lock', 'desk']).status).toBe('Stopped');
  // The sensor covers the server room only.
  expect(attack('night', ['lock', 'motion'])).toMatchObject({ spotted: [], layers: 2 });
  expect(attack('usb', ['ups', 'lock']).status).toBe('Missed');
  expect(attack('power', ['ups'])).toMatchObject({ status: 'Stopped', lost: [] });
});

test('defense in depth is reachable, and one control is never enough', () => {
  Object.keys(ATTACKS).forEach((id) => {
    expect(attack(id, ALL).status).toBe('Stopped');
    expect(attack(id, ALL).layers).toBeGreaterThan(1);
  });
  ALL.forEach((c) => expect(Object.keys(ATTACKS).every((id) => attack(id, [c]).status === 'Stopped')).toBe(false));
});

test('a control is worth it only when it saves more than it costs', () => {
  expect(risk(RISKS.server)).toMatchObject({ before: 15000, worth: true, plan: 'Mitigate', rating: 'Unlikely, high impact' });
  expect(risk(RISKS.server).after).toBeCloseTo(1500);
  expect(risk(RISKS.laptop)).toMatchObject({ before: 600, after: 300, plan: 'Accept', rating: 'Likely, low impact' });
  expect(risk(RISKS.flood)).toMatchObject({ before: 4000, plan: 'Transfer' });
});
