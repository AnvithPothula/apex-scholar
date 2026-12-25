import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

/** Name the attack from an authentication log (AP Cybersecurity 4.4). Original to Apex; every address is private or reserved for examples. */
export const KINDS = { guess: 'Online guessing', spray: 'Password spraying', stuff: 'Credential stuffing', stolen: 'Stolen password', normal: 'Normal use' };
const at = (time, user, ip, ok = false, note = '') => ({ time, user, ip, ok, note });
export const LOGS = [
  { kind: 'guess', where: 'Factory file server', rows: ['02:14:01', '02:14:02', '02:14:03', '02:14:04', '02:14:05', '02:14:06'].map((t) => at(t, 'mrivera', '203.0.113.9')),
    why: 'One user, one address, and a wrong password every second. A person can’t type that fast.', next: 'Lock the account after 3 to 5 wrong tries, and block the address.' },
  { kind: 'spray', where: 'Office login page', rows: ['akim', 'bcole', 'dlee', 'jortiz', 'mrivera', 'tnguyen'].map((u, i) => at(`08:30:0${i + 1}`, u, '198.51.100.23', i === 3)),
    why: 'Many users, one address, seconds apart, and one try each. No account reaches its lockout limit. One try worked.', next: 'Reset jortiz’s password right away, ban common passwords, and require MFA.' },
  { kind: 'stuff', where: 'Smart thermostat. This cheap device also logs the password tried, which a secure one never should.', rows: [['admin', 'admin / admin'], ['admin', 'admin / password'], ['root', 'root / root'], ['user', 'user / user'], ['admin', 'admin / 1234']].map(([u, note], i) => at(`13:05:1${i}`, u, '192.0.2.77', i === 4, note)),
    why: 'These are factory default usernames and passwords, tried in quick succession on one device. The last pair worked.', next: 'Change the default login, and check the thermostat for changes.' },
  { kind: 'stolen', where: 'Payroll system', rows: [at('Mon 09:02', 'dlee', '10.0.1.31', true), at('Tue 08:57', 'dlee', '10.0.1.31', true), at('Wed 09:05', 'dlee', '10.0.1.31', true), at('Thu 03:41', 'dlee', '203.0.113.140', true)],
    why: 'Nothing failed. But the last login came at 3:41 a.m. from an address outside the office, unlike all the others.', next: 'Contact the user, end the session, and reset the password. The user may be traveling, so check before you decide.' },
  { kind: 'normal', where: 'Front desk computer', rows: [at('08:58:10', 'bcole', '10.0.1.12'), at('08:58:24', 'bcole', '10.0.1.12'), at('08:58:41', 'bcole', '10.0.1.12', true), at('12:59:03', 'bcole', '10.0.1.12', true)],
    why: 'Two slow mistakes at the start of a workday, from the usual address, and then a success. That is a person mistyping.', next: 'Nothing to do. An alert here would be a false positive.' },
];
/** Counts a student should learn to take from a log. */
export const summary = (rows) => ({ tries: rows.length, failed: rows.filter((r) => !r.ok).length, users: new Set(rows.map((r) => r.user)).size, ips: new Set(rows.map((r) => r.ip)).size });

export default function LoginLogLab() {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [right, setRight] = useState([]);
  const log = LOGS[i];
  const s = summary(log.rows);
  const pick = (id) => { setAnswer(id); if (id === log.kind) setRight((r) => [...new Set([...r, i])]); };
  const open = (n) => { setI(n); setAnswer(null); };
  const correct = answer === log.kind;
  return (
    <SimCard title="What does the login log show?">
      <Picker label="Log" list={LOGS.map((l, n) => ({ id: n, label: `Log ${n + 1}${right.includes(n) ? ' ✓' : ''}` }))} id={i} onPick={open} />
      <p className="mb-2 text-body-sm text-content-secondary">{log.where}</p>
      <ul className="overflow-hidden rounded-md border border-border font-mono text-caption">
        {log.rows.map((r) => (
          <li key={r.time} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-border-subtle px-3 py-1.5 last:border-b-0">
            <span className="text-content-primary">{r.time} {r.note || r.user}</span>
            <span className="text-content-secondary">{r.ip} <span className={r.ok ? 'text-success-400' : 'text-error-400'}>{r.ok ? 'OK' : 'FAIL'}</span></span>
          </li>
        ))}
      </ul>
      <p className="mb-2 mt-3 text-body-sm text-content-secondary">{s.tries} tries, {s.failed} failed. Usernames: {s.users}. Addresses: {s.ips}.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What is it?">
        {Object.entries(KINDS).map(([id, label]) => <button key={id} type="button" aria-pressed={answer === id} onClick={() => pick(id)} className={btn(answer === id)}>{label}</button>)}
      </div>
      <Readout rows={[['Logs solved', `${right.length} of ${LOGS.length}`]]}>
        <p>{!answer ? 'How many users? How many addresses? How fast? Then choose.' : correct ? <><span className="font-semibold text-success-400">Correct.</span> {log.why}</> : <><span className="font-semibold text-error-400">Not this one.</span> Count the usernames and addresses again, and look at the times.</>}</p>
        {correct && <p className="mt-1"><span className="font-semibold text-content-primary">What next?</span> {log.next}</p>}
      </Readout>
    </SimCard>
  );
}
