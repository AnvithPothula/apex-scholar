import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

/** What an application does with user input, with and without a check (AP Cybersecurity 5.1.B, 5.5.B). Original to Apex. A made-up shop: nothing typed here is ever run. */
export const ITEMS = ['desk lamp', 'floor lamp', 'red chair', 'blue rug'];
export const SIZE = 8; // characters in the buffer
const NEXT = 'user'; // what the memory after the buffer holds

/** Resolves '..' the way a file system does. */
export const resolve = (path) => `/${path.split('/').reduce((at, p) => (p === '..' ? at.slice(0, -1) : p && p !== '.' ? [...at, p] : at), []).join('/')}`;

export const FIELDS = {
  search: {
    label: 'Shop search', attack: 'SQL injection', normal: 'lamp', bad: "' OR 1=1 --",
    code: (t) => `SELECT name FROM items WHERE name LIKE '%${t}%'`,
    clean: (t) => t.replace(/['";]|--/g, ''),
    run: (t) => {
      if (/'\s*OR\s+(\S+?)\s*=\s*\1\s*--/i.test(t)) return { hurt: true, out: `All ${ITEMS.length} items, and every other row in the table`, why: 'The quote ended the text early, so the rest ran as SQL. 1=1 is always true, so every row matches. The two dashes turn what is left into a comment.' };
      if (t.includes("'")) return { hurt: true, out: 'Database error', why: 'The quote ended the text early and broke the command. An error like this tells an adversary that the field isn’t checked.' };
      const hits = ITEMS.filter((x) => x.includes(t.trim().toLowerCase()));
      return { out: hits.length ? hits.join(', ') : 'No items found', why: 'The input stayed between the quotes, so the database treated it as text.' };
    },
  },
  comment: {
    label: 'Comment box', attack: 'Cross site scripting', normal: 'Great lamp!', bad: '<script>...</script>',
    code: (t) => `<p>${t}</p>`,
    clean: (t) => t.replace(/[<>]/g, ''),
    run: (t) => (/<script/i.test(t)
      ? { hurt: true, out: 'The browser of every visitor runs the script', why: 'The tag is stored in the page, so each visitor’s browser treats it as code. It can read data that the browser holds for this site.' }
      : { out: `Visitors see: ${t}`, why: 'There is no script tag, so the comment is just text.' }),
  },
  picture: {
    label: 'Picture address', attack: 'Directory traversal', normal: 'lamp.jpg', bad: '../../../etc/passwd',
    code: (t) => `GET /var/www/images/${t}`,
    clean: (t) => t.replace(/\.\.\/?/g, ''),
    run: (t) => {
      const path = resolve(`/var/www/images/${t}`);
      if (!path.startsWith('/var/www/images')) return { hurt: true, out: `Opens ${path}`, why: 'Each ../ goes up one folder. The path left the images folder, so the server may send a file it should keep private.' };
      return { out: path === '/var/www/images/lamp.jpg' ? `Opens ${path}` : `${path} doesn’t exist`, why: 'The path stayed inside the images folder.' };
    },
  },
  name: {
    label: 'Name field', attack: 'Buffer overflow', normal: 'Ana', bad: 'AAAAAAAAAAAA',
    code: (t) => `Copy ${t.length} characters into a buffer of ${SIZE}`,
    clean: (t) => t.slice(0, SIZE),
    run: (t) => (t.length > SIZE
      ? { hurt: true, out: `${t.length - SIZE} characters spilled over`, why: 'The extra characters replaced the memory next door, which held the account type. The app may crash or do something it shouldn’t.' }
      : { out: 'The name fits', why: 'The input is no longer than the buffer.' }),
  },
};
export const CHECKS = [{ id: 'none', label: 'No check' }, { id: 'reject', label: 'Reject it' }, { id: 'clean', label: 'Sanitize it' }];
/** One submitted input: what the app uses, what happens, and whether it did harm. */
export function submit(field, text, check) {
  const f = FIELDS[field];
  const safe = f.clean(text);
  if (check === 'reject' && safe !== text) return { code: 'Nothing runs', out: 'The app shows an error and asks again', why: 'The input doesn’t match what this field expects, so it is refused before the app uses it.' };
  const used = check === 'clean' ? safe : text;
  const r = f.run(used);
  return { ...r, used, code: f.code(used), why: check === 'clean' && safe !== text ? `The dangerous part was removed first. ${r.why}` : r.why };
}
/** The buffer and the four characters after it, once the text is copied in. */
export const memory = (text) => [...Array(SIZE + NEXT.length)].map((_, i) => text[i] || (i < SIZE ? '' : NEXT[i - SIZE]));

const PRESETS = { inject: ['search', 'comment'], server: ['picture', 'name'], protect: ['search', 'comment', 'picture', 'name'] };
export default function InputLab({ preset }) {
  const fields = PRESETS[preset] || PRESETS.protect;
  const [id, setId] = useState(fields[0]);
  const [text, setText] = useState(FIELDS[fields[0]].normal);
  const [check, setCheck] = useState('none');
  const f = FIELDS[id];
  const r = submit(id, text, check);
  const which = text === f.normal ? 'normal' : text === f.bad ? 'bad' : '';
  return (
    <SimCard title="What does the app do with this input?">
      <Picker label="Input field" list={fields.map((k) => ({ id: k, label: FIELDS[k].label }))} id={id} onPick={(k) => { setId(k); setText(FIELDS[k][which || 'normal']); }} />
      <label className="mb-2 block text-body-sm text-content-secondary">
        What the user types
        <input value={text} maxLength={40} onChange={(e) => setText(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" className="mt-1 block w-full rounded-md border border-border-strong bg-base-800 px-3 py-2 font-mono text-body-sm text-content-primary" />
      </label>
      <Picker label="Example input" list={[{ id: 'normal', label: 'Normal input' }, { id: 'bad', label: f.attack }]} id={which} onPick={(k) => setText(f[k])} />
      <p className="mb-1 text-body-sm text-content-secondary">What the developer added</p>
      <Picker label="What the developer added" list={CHECKS} id={check} onPick={setCheck} />
      <p className="mb-1 text-body-sm text-content-secondary">What the app does</p>
      <p className="mb-2 break-words rounded-md border border-border bg-base-900 px-3 py-2 font-mono text-body-sm text-content-primary">{r.code}</p>
      {id === 'name' && r.used !== undefined && (
        <div className="mb-2">
          <div className="flex gap-0.5" role="img" aria-label={`Memory: ${Math.min(r.used.length, SIZE)} of ${SIZE} buffer cells used, ${Math.max(0, r.used.length - SIZE)} characters spilled over`}>
            {memory(r.used).map((c, i) => <span key={i} className={`flex h-8 min-w-0 flex-1 items-center justify-center rounded-sm border font-mono text-body-sm ${i === SIZE ? 'ml-2' : ''} ${i >= SIZE && i < r.used.length ? 'border-error-500 bg-error-900/30 text-error-400' : i >= SIZE ? 'border-border-strong text-content-muted' : 'border-border text-content-primary'}`}>{c}</span>)}
          </div>
          <div className="mt-1 flex text-caption text-content-muted"><span className="w-2/3">Buffer ({SIZE} characters)</span><span>Account type</span></div>
        </div>
      )}
      <Readout rows={[['Result', r.out], ['Harm done?', r.hurt ? <span key="h" className="text-error-400">yes</span> : <span key="h" className="text-success-400">no</span>]]}><p>{r.why}</p></Readout>
    </SimCard>
  );
}
