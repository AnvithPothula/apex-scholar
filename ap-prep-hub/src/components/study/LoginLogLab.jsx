import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

/** Name the attack from an authentication log (AP Cybersecurity 4.4) or a web application log (5.6.E, preset 'web'). Original to Apex; every address is private or reserved for examples. */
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
const req = (time, ip, note, status) => ({ time, user: '', ip, ok: status < 400, note, status });
export const WEB_KINDS = { sql: 'SQL injection', xss: 'Cross site scripting', path: 'Directory traversal', buffer: 'Buffer overflow', normal: 'Normal use' };
export const WEB_LOGS = [
  { kind: 'path', where: 'School website', rows: [req('10:11:02', '203.0.113.45', 'GET /index.html', 200), req('10:11:07', '203.0.113.45', 'GET /images/team.jpg', 200), req('10:11:10', '203.0.113.45', 'GET /images/../../../etc/passwd', 403), req('10:11:12', '203.0.113.45', 'GET /images/../../../etc/shadow', 403)],
    why: 'The requests repeat ../, which moves up through the folders to reach private files. The server refused both times (403).', next: 'Remove or reject ../ in requests, and block the address.' },
  { kind: 'sql', where: 'Online store search', rows: [req('14:20:31', '198.51.100.7', 'GET /search?item=lamp', 200), req('14:21:02', '198.51.100.7', "GET /search?item='", 500), req('14:21:40', '198.51.100.7', "GET /search?item=' OR 1=1 --", 200)],
    why: 'A single quote caused an error. Then came a quote, a condition that is always true, and two dashes. The last request worked.', next: 'Treat it as a breach of confidentiality. Find out what was sent, and make the search field check its input.' },
  { kind: 'normal', where: 'Library name search', rows: [req('16:02:11', '10.0.3.18', "GET /people?name=O'Brien", 200), req('16:02:58', '10.0.3.18', "GET /people?name=O'Neill", 200)],
    why: 'There are single quotes, but only inside real names. There is no SQL word, no 1=1 and no double dash.', next: 'Nothing to do. An alert here would be a false positive.' },
  { kind: 'buffer', where: 'Clinic login page', rows: [req('02:40:05', '192.0.2.61', 'POST /login (total length 412)', 200), req('02:40:09', '192.0.2.61', 'POST /login (total length 9,012)', 500), req('02:40:12', '192.0.2.61', 'POST /login (total length 18,012)', 500)],
    why: 'The words don’t matter here, but the size does. The requests grew to thousands of characters, and the server failed (500).', next: 'Limit the length of each field, and update the application.' },
  { kind: 'xss', where: 'Recipe forum', rows: [req('19:15:20', '203.0.113.88', 'POST /comment text=Looks tasty', 200), req('19:16:03', '203.0.113.88', 'POST /comment text=<script>...</script>', 200)],
    why: 'A script tag was sent as a comment, and the site saved it. This is a stored (Type II) attack: every visitor’s browser would run it.', next: 'Delete the comment, and remove tags from what users post.' },
];
/** Counts a student should learn to take from a log. */
export const summary = (rows) => ({ tries: rows.length, failed: rows.filter((r) => !r.ok).length, users: new Set(rows.map((r) => r.user)).size, ips: new Set(rows.map((r) => r.ip)).size });

const SETS = {
  login: { title: 'What does the login log show?', kinds: KINDS, logs: LOGS, hint: 'How many users? How many addresses? How fast? Then choose.', retry: 'Count the usernames and addresses again, and look at the times.' },
  web: { title: 'What does the web log show?', kinds: WEB_KINDS, logs: WEB_LOGS, hint: 'Look for quotes, tags, ../ and very long requests. Then choose.', retry: 'Read each request again. Which part would a normal visitor never send?' },
};

export default function LoginLogLab({ preset }) {
  const set = SETS[preset] || SETS.login;
  const web = set === SETS.web;
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [right, setRight] = useState([]);
  const log = set.logs[i];
  const s = summary(log.rows);
  const pick = (id) => { setAnswer(id); if (id === log.kind) setRight((r) => [...new Set([...r, i])]); };
  const open = (n) => { setI(n); setAnswer(null); };
  const correct = answer === log.kind;
  return (
    <SimCard title={set.title}>
      <Picker label="Log" list={set.logs.map((l, n) => ({ id: n, label: `Log ${n + 1}${right.includes(n) ? ' ✓' : ''}` }))} id={i} onPick={open} />
      <p className="mb-2 text-body-sm text-content-secondary">{log.where}</p>
      <ul className="overflow-hidden rounded-md border border-border font-mono text-caption">
        {log.rows.map((r) => (
          <li key={r.time} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-border-subtle px-3 py-1.5 last:border-b-0">
            <span className="min-w-0 break-words text-content-primary">{r.time} {r.note || r.user}</span>
            <span className="text-content-secondary">{r.ip} <span className={r.ok ? 'text-success-400' : 'text-error-400'}>{r.status || (r.ok ? 'OK' : 'FAIL')}</span></span>
          </li>
        ))}
      </ul>
      <p className="mb-2 mt-3 text-body-sm text-content-secondary">{web ? 'The number at the end is the server’s answer: 200 worked, 403 refused, 500 the server failed.' : `${s.tries} tries, ${s.failed} failed. Usernames: ${s.users}. Addresses: ${s.ips}.`}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What is it?">
        {Object.entries(set.kinds).map(([id, label]) => <button key={id} type="button" aria-pressed={answer === id} onClick={() => pick(id)} className={btn(answer === id)}>{label}</button>)}
      </div>
      <Readout rows={[['Logs solved', `${right.length} of ${set.logs.length}`]]}>
        <p>{!answer ? set.hint : correct ? <><span className="font-semibold text-success-400">Correct.</span> {log.why}</> : <><span className="font-semibold text-error-400">Not this one.</span> {set.retry}</>}</p>
        {correct && <p className="mt-1"><span className="font-semibold text-content-primary">What next?</span> {log.next}</p>}
      </Readout>
    </SimCard>
  );
}
