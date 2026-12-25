import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

// Symmetric and public key encryption, AP CSP 5.6 (IOC-2.B.5). Follows a message through the
// same steps as Dan McCreary's "Symmetric Encryption and Decryption Flow" MicroSim
// (Cybersecurity, CC BY-NC-SA 4.0), rebuilt so the student picks the keys. The ciphers are
// real but tiny, so the wrong key gives real nonsense; the maths is not on the exam.
export const TEXT = 'MEET AT NOON';
export const METHODS = [{ id: 'symmetric', label: 'Symmetric key' }, { id: 'public', label: 'Public key' }];

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ ';
/** Shifts each letter by the matching letter of the key; dir -1 undoes it. */
export const shift = (text, key, dir = 1) => [...text].map((ch, i) => ABC[(ABC.indexOf(ch) + dir * ABC.indexOf(key[i % key.length]) + 27) % 27]).join('');

// RSA with two-digit primes: [exponent, modulus].
export const KEYS = {
  benPublic: { label: 'Ben’s public key', k: [17, 3233] },
  benPrivate: { label: 'Ben’s private key', k: [2753, 3233] },
  anaPublic: { label: 'Ana’s public key', k: [3, 3127] },
  anaPrivate: { label: 'Ana’s private key', k: [2011, 3127] },
};
const power = (b, [e, n]) => {
  let out = 1;
  for (let i = 0; i < e; i += 1) out = (out * b) % n;
  return out;
};
export const lockWith = (text, id) => [...text].map((ch) => power(ch.charCodeAt(0), KEYS[id].k));
/** Numbers that don't land on a printable character show as a dot. */
export const openWith = (nums, id) => nums.map((c) => power(c, KEYS[id].k)).map((c) => (c > 31 && c < 127 ? String.fromCharCode(c) : '·')).join('');

/** Everything that happens to one message. Exported for tests. */
export function send({ method, share, lock, open }) {
  if (method === 'symmetric') {
    const sent = shift(TEXT, 'LEMON');
    const ben = shift(sent, open === 'other' ? 'GRAPE' : 'LEMON', -1);
    return { sent, ben, eve: share === 'network' ? shift(sent, 'LEMON', -1) : null };
  }
  const nums = lockWith(TEXT, lock);
  // Eve has both public keys, because anyone can have them.
  const tries = ['benPublic', 'anaPublic'].map((id) => openWith(nums, id));
  return { sent: nums.join(' '), ben: openWith(nums, open), eve: tries.find((t) => t === TEXT) || null };
}

const Row = ({ who, sub, text, good }) => (
  <div className="p-3 rounded border border-border bg-base-900">
    <p className="text-body-sm text-content-secondary">{who}</p>
    {sub && <p className="text-caption text-content-muted">{sub}</p>}
    <p className={`mt-1 font-mono text-body-sm break-words whitespace-pre-wrap ${good === undefined ? 'text-content-primary' : good ? 'text-success-400' : 'text-error-400'}`}>{text}</p>
  </div>
);

export default function KeyLab({ preset = 'symmetric' }) {
  const [method, setMethod] = useState(METHODS.some((m) => m.id === preset) ? preset : 'symmetric');
  const [share, setShare] = useState('person');
  const [same, setSame] = useState('same');
  const [lock, setLock] = useState('benPublic');
  const [open, setOpen] = useState('benPrivate');
  const sym = method === 'symmetric';
  const r = send({ method, share, lock, open: sym ? same : open });
  const ok = r.ben === TEXT;
  const note = sym
    ? r.eve
      ? 'Eve was listening when the key was sent, so she can open the message too. One shared key is only safe if you can share it safely.'
      : ok ? 'One key locks and unlocks. Eve sees only the scrambled text.' : 'A symmetric message opens only with the same key that locked it.'
    : ok
      ? 'Anyone can lock a message with Ben’s public key, but only his private key opens it. Ana never needs his private key.'
      : lock === 'anaPublic'
        ? 'This message was locked with Ana’s public key, so only Ana’s private key opens it. Ben doesn’t have that key.'
        : 'A public key can’t open what a public key locked. Ben needs his private key.';
  return (
    <SimCard title="Who can read the message?">
      <Picker label="Method" list={METHODS} id={method} onPick={setMethod} />
      {sym ? (
        <>
          <p className="text-body-sm text-content-secondary">How does Ben get the key?</p>
          <Picker label="How Ben gets the key" list={[{ id: 'person', label: 'In person' }, { id: 'network', label: 'Over the network' }]} id={share} onPick={setShare} />
          <p className="text-body-sm text-content-secondary">Ben unlocks with</p>
          <Picker label="Ben unlocks with" list={[{ id: 'same', label: 'The same key' }, { id: 'other', label: 'A different key' }]} id={same} onPick={setSame} />
        </>
      ) : (
        <>
          <p className="text-body-sm text-content-secondary">Ana locks with</p>
          <Picker label="Ana locks with" list={['benPublic', 'anaPublic'].map((id) => ({ id, label: KEYS[id].label }))} id={lock} onPick={setLock} />
          <p className="text-body-sm text-content-secondary">Ben unlocks with</p>
          <Picker label="Ben unlocks with" list={['benPrivate', 'benPublic'].map((id) => ({ id, label: KEYS[id].label }))} id={open} onPick={setOpen} />
        </>
      )}
      <div className="space-y-2 mt-2">
        <Row who="Ana writes" text={TEXT} />
        <Row who="On the network, everyone can see" text={r.sent} />
        <Row who="Ben reads" sub={ok ? null : 'This makes no sense, so the key is wrong.'} text={r.ben} good={ok} />
        <Row who="Eve, who is listening, reads" sub={sym ? (share === 'network' ? 'She also saw the key.' : 'She has no key.') : 'She has both public keys, but no private key.'} text={r.eve || r.sent} good={r.eve ? false : undefined} />
      </div>
      <Readout rows={[['Can Ben read it?', ok ? 'yes' : 'no'], ['Can Eve read it?', r.eve ? 'yes' : 'no']]}><p>{note}</p></Readout>
    </SimCard>
  );
}
