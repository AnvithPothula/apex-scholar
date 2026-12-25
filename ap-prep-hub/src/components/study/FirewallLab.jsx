import React, { useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Readout, SimCard, btn } from './plot';

// Firewall access control lists: rules are checked in order and the first match decides
// (AP Cybersecurity Topic 3.4). The first preset is the CED's own example, with its rules reversed.
// A rule's `ip` is the other end of the connection: the source inbound, the destination outbound.
const rule = (act, dir, proto, port, ip) => ({ act, dir, proto, port, ip });
const pkt = (who, dir, proto, port, ip, want) => ({ who, dir, proto, port, ip, want });
export const CASES = {
  ssh: {
    goal: 'Let SSH logins (port 22) in. Keep all other TCP traffic out.',
    rules: [rule('DENY', 'in', 'TCP', null, null), rule('ALLOW', 'in', 'TCP', 22, null)],
    packets: [pkt('SSH login', 'in', 'TCP', 22, '198.51.100.7', true), pkt('Web request', 'in', 'TCP', 80, '192.0.2.44', false), pkt('Telnet login', 'in', 'TCP', 23, '192.0.2.80', false)],
  },
  web: {
    goal: 'This firewall sits between the internet and a clinic’s web server. Anyone may open the website (port 443). Only the admin at 198.51.100.7 may use SSH (port 22). Addresses in 203.0.113.0/24 are known to be malicious.',
    rules: [rule('ALLOW', 'in', 'TCP', 443, null), rule('DENY', 'in', null, null, '203.0.113.0/24'), rule('DENY', 'in', null, null, null), rule('ALLOW', 'in', 'TCP', 22, '198.51.100.7')],
    packets: [pkt('Patient opens the site', 'in', 'TCP', 443, '192.0.2.44', true), pkt('Malicious address opens the site', 'in', 'TCP', 443, '203.0.113.9', false), pkt('Admin’s SSH login', 'in', 'TCP', 22, '198.51.100.7', true), pkt('Stranger’s SSH login', 'in', 'TCP', 22, '192.0.2.80', false), pkt('Ping from a stranger', 'in', 'ICMP', null, '192.0.2.81', false)],
  },
  host: {
    goal: 'This firewall runs on one employee’s laptop. The employee may browse the web (port 443). Files must not leave by FTP (port 21). Only the IT computer, 10.0.5.10, may connect to the laptop, using remote desktop (port 3389).',
    rules: [rule('ALLOW', 'out', 'TCP', null, null), rule('DENY', 'out', 'TCP', 21, null), rule('DENY', 'in', null, null, null), rule('ALLOW', 'in', 'TCP', 3389, '10.0.5.10')],
    packets: [pkt('Employee opens a site', 'out', 'TCP', 443, '192.0.2.44', true), pkt('Malware sends files by FTP', 'out', 'TCP', 21, '203.0.113.9', false), pkt('IT connects', 'in', 'TCP', 3389, '10.0.5.10', true), pkt('Another laptop tries Telnet', 'in', 'TCP', 23, '10.0.1.40', false), pkt('Stranger tries remote desktop', 'in', 'TCP', 3389, '198.51.100.7', false)],
  },
  records: {
    goal: 'This firewall protects the clinic’s file server. Staff computers (10.0.1.0/24) may open files (port 445), except 10.0.1.66, which has malware. The file server may contact only the update server, 10.0.2.8.',
    rules: [rule('ALLOW', 'in', 'TCP', 445, '10.0.1.0/24'), rule('DENY', 'in', 'TCP', 445, '10.0.1.66'), rule('DENY', 'in', null, null, null), rule('DENY', 'out', null, null, null), rule('ALLOW', 'out', 'TCP', 443, '10.0.2.8')],
    packets: [pkt('Nurse opens a file', 'in', 'TCP', 445, '10.0.1.25', true), pkt('Infected computer opens a file', 'in', 'TCP', 445, '10.0.1.66', false), pkt('Web server opens a file', 'in', 'TCP', 445, '10.0.9.5', false), pkt('File server gets updates', 'out', 'TCP', 443, '10.0.2.8', true), pkt('File server sends data to a stranger', 'out', 'TCP', 443, '203.0.113.9', false)],
  },
};

const toInt = (ip) => ip.split('.').reduce((n, part) => n * 256 + Number(part), 0);
/** Is `ip` in `range` (one address, or CIDR such as 10.0.1.0/24)? No range means every address. */
export function inRange(ip, range) {
  if (!range) return true;
  const [base, bits = '32'] = range.split('/');
  const size = 2 ** (32 - Number(bits));
  return Math.floor(toInt(ip) / size) === Math.floor(toInt(base) / size);
}
export const matches = (r, p) => r.dir === p.dir && (!r.proto || r.proto === p.proto) && (!r.port || r.port === p.port) && inRange(p.ip, r.ip);
/** Index of the first matching rule (−1: none), and whether the packet passes. With no match it is denied. */
export function filter(rules, p) {
  const at = rules.findIndex((r) => matches(r, p));
  return { at, pass: at >= 0 && rules[at].act === 'ALLOW' };
}
export const say = (r) => `${r.act} ${r.dir}bound ${r.proto ? `${r.proto}${r.port ? ` port ${r.port}` : ' ALL'}` : 'ALL traffic'} ${r.dir === 'in' ? 'from' : 'to'} ${r.ip || 'ALL'}`;

export default function FirewallLab({ preset }) {
  const { goal, rules: start, packets } = CASES[preset] || CASES.web;
  const [rules, setRules] = useState(start);
  const [sel, setSel] = useState(0);
  const p = packets[sel];
  const { at, pass } = filter(rules, p);
  const right = packets.filter((q) => filter(rules, q).pass === q.want).length;
  const move = (i, d) => setRules((now) => { const next = [...now]; [next[i], next[i + d]] = [next[i + d], next[i]]; return next; });
  const flip = (i) => setRules((now) => now.map((r, j) => (j === i ? { ...r, act: r.act === 'ALLOW' ? 'DENY' : 'ALLOW' } : r)));
  const arrow = 'w-9 h-9 rounded-md border border-border-strong text-content-primary flex items-center justify-center disabled:text-content-disabled disabled:border-border';
  return (
    <SimCard title="Fix the firewall">
      <p className="text-body-sm text-content-secondary">{goal}</p>
      <p className="mt-2 text-body-sm text-content-secondary">Pick some traffic to follow it down the list. Then move or change rules until every result is right.</p>
      <div className="mt-3 space-y-2" role="radiogroup" aria-label="Traffic">
        {packets.map((q, i) => {
          const got = filter(rules, q).pass;
          const ok = got === q.want;
          return (
            <button key={q.who} type="button" role="radio" aria-checked={i === sel} onClick={() => setSel(i)} className={`${btn(i === sel)} w-full text-left flex flex-wrap justify-between gap-x-3`}>
              <span>{q.who} <span className="text-content-muted">{q.dir === 'in' ? 'from' : 'to'} {q.ip}, {q.proto}{q.port ? ` ${q.port}` : ''}</span></span>
              <span className={ok ? 'text-success-400' : 'text-error-400'}>{got ? 'Allowed' : 'Denied'} {ok ? '✓' : '✗'}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 mb-2 text-body-sm text-content-secondary">Rules, checked from the top</p>
      <ol className="space-y-2">
        {rules.map((r, i) => {
          const state = at < 0 || i < at ? 'Doesn’t match' : i === at ? `Matches: ${pass ? 'allowed' : 'denied'}` : 'Never reached';
          return (
            <li key={start.findIndex((s) => s.dir === r.dir && s.proto === r.proto && s.port === r.port && s.ip === r.ip)} className={`flex items-center gap-2 rounded-md border p-2 ${i === at ? (pass ? 'border-success-500 bg-success-900/30' : 'border-error-500 bg-error-900/30') : 'border-border'}`}>
              <div className="min-w-0 flex-1">
                <p className={`text-body-sm ${at >= 0 && i > at ? 'text-content-muted' : 'text-content-primary'}`}>{i + 1}. {say(r)}</p>
                <p className="text-caption text-content-muted">{state}</p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-end gap-1">
                <button type="button" onClick={() => flip(i)} className={btn(false)} aria-label={`Rule ${i + 1}: change to ${r.act === 'ALLOW' ? 'DENY' : 'ALLOW'}`}>Flip</button>
                <button type="button" onClick={() => move(i, -1)} disabled={!i} className={arrow} aria-label={`Move rule ${i + 1} up`}><ArrowUp className="w-4 h-4" /></button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === rules.length - 1} className={arrow} aria-label={`Move rule ${i + 1} down`}><ArrowDown className="w-4 h-4" /></button>
              </div>
            </li>
          );
        })}
      </ol>
      <Readout rows={[['Traffic handled correctly', `${right} of ${packets.length}`]]}>
        <p>{at < 0 ? 'No rule matches, so this firewall denies it.' : `Rule ${at + 1} is the first match, so it decides.${at < rules.length - 1 ? ' The rules below it are never checked.' : ''}`}{right === packets.length ? ' Every result now meets the goal.' : pass === p.want ? '' : ` The goal says this traffic should be ${p.want ? 'allowed' : 'denied'}.`}</p>
      </Readout>
    </SimCard>
  );
}
