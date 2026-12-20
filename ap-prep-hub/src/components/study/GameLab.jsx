import React, { useState } from 'react';

/**
 * A 2×2 normal-form game. payoffs[r][c] = [row player's payoff, column
 * player's payoff]. Returns each player's dominant strategy (strictly better
 * whatever the other does) or null, the pure-strategy Nash equilibria, the
 * cell with the largest combined payoff, and for a player with a dominant
 * strategy the subsidy to the other action that would make it dominant
 * instead (more than the largest gap). Exported for tests.
 */
export function analyzeGame(payoffs) {
  const rowPay = (r, c) => payoffs[r][c][0];
  const colPay = (r, c) => payoffs[r][c][1];
  const dominant = (pay, flip) => {
    const better = [0, 1].map((other) => pay(...flip(0, other)) - pay(...flip(1, other)));
    if (better.every((g) => g > 0)) return { action: 0, gaps: better };
    if (better.every((g) => g < 0)) return { action: 1, gaps: better.map((g) => -g) };
    return null;
  };
  const rowDom = dominant(rowPay, (mine, other) => [mine, other]);
  const colDom = dominant(colPay, (mine, other) => [other, mine]);
  const nash = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      if (rowPay(r, c) >= rowPay(1 - r, c) && colPay(r, c) >= colPay(r, 1 - c)) nash.push([r, c]);
    }
  }
  const sum = (r, c) => rowPay(r, c) + colPay(r, c);
  let joint = [0, 0];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (sum(r, c) > sum(...joint)) joint = [r, c];
  const switchCost = (dom) => (dom ? Math.max(...dom.gaps) : null);
  return { rowDom: rowDom && rowDom.action, colDom: colDom && colDom.action, nash, joint, rowSwitch: switchCost(rowDom), colSwitch: switchCost(colDom) };
}

const PRESETS = {
  cartel: {
    label: 'Cartel (price-fixing)', row: 'Firm A', col: 'Firm B', actions: ['High price', 'Low price'],
    payoffs: [[[8, 8], [2, 10]], [[10, 2], [4, 4]]],
    note: 'Both firms do better charging a high price together, but each gains by undercutting. That is why cartels are hard to hold together.',
  },
  advertising: {
    label: 'Advertising', row: 'Firm A', col: 'Firm B', actions: ['Advertise', "Don't"],
    payoffs: [[[5, 5], [9, 3]], [[3, 9], [7, 7]]],
    note: 'Advertising mostly steals customers from the rival, so both advertise and both end up worse off than if neither did.',
  },
  launch: {
    label: 'One dominant strategy', row: 'Firm A', col: 'Firm B', actions: ['Launch', 'Wait'],
    payoffs: [[[4, 2], [6, 5]], [[3, 6], [5, 4]]],
    note: 'Only Firm A has a dominant strategy. Firm B has none, so it picks its best response to what A will do.',
  },
  coordination: {
    label: 'Two equilibria', row: 'Firm A', col: 'Firm B', actions: ['Standard X', 'Standard Y'],
    payoffs: [[[5, 5], [0, 0]], [[0, 0], [3, 3]]],
    note: 'Neither firm has a dominant strategy, and there are two Nash equilibria: each firm wants to match the other.',
  },
};
const KEY = (r, c) => `${r}${c}`;

/**
 * A payoff matrix for two firms with two choices each (the AP exam's limit).
 * Tap the cells you think are Nash equilibria and check; the panel then names
 * each firm's dominant strategy, the equilibria, the cooperative outcome and
 * the incentive needed to change a dominant strategy. Payoffs can be edited.
 * Written for Apex from the CED (two players, two actions; no mixed strategies).
 */
export default function GameLab({ preset = 'cartel' }) {
  const [key, setKey] = useState(PRESETS[preset] ? preset : 'cartel');
  const [payoffs, setPayoffs] = useState(PRESETS[key].payoffs);
  const [picked, setPicked] = useState([]);
  const [checked, setChecked] = useState(false);
  const [editing, setEditing] = useState(false);
  const g = PRESETS[key];
  const res = analyzeGame(payoffs);
  const isNash = (r, c) => res.nash.some(([nr, nc]) => nr === r && nc === c);
  const right = checked && picked.length === res.nash.length && picked.every((k) => isNash(Number(k[0]), Number(k[1])));
  const name = (r, c) => `(${g.actions[r]}, ${g.actions[c]})`;

  const choose = (k) => { setKey(k); setPayoffs(PRESETS[k].payoffs); setPicked([]); setChecked(false); setEditing(false); };
  const toggle = (r, c) => { setChecked(false); setPicked((p) => (p.includes(KEY(r, c)) ? p.filter((x) => x !== KEY(r, c)) : [...p, KEY(r, c)])); };
  const edit = (r, c, who, v) => {
    setChecked(false);
    setPayoffs((p) => p.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? cell.map((x, wi) => (wi === who ? v : x)) : cell))));
  };

  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary hover:bg-base-750'}`;
  const num = 'w-12 px-1 py-0.5 rounded border border-border-strong bg-base-800 text-content-primary text-body-sm text-center';
  const domText = (dom, who, sw, other) => (dom == null
    ? `${who} has no dominant strategy: its best choice depends on what ${other} does.`
    : `${who}'s dominant strategy is ${g.actions[dom]}: it pays more whatever ${other} does. A reward of more than ${sw} for choosing ${g.actions[1 - dom]} would make that dominant instead.`);

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · a two-firm game</p>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Game">
        {Object.entries(PRESETS).map(([k, p]) => (
          <button key={k} type="button" aria-pressed={key === k} onClick={() => choose(k)} className={btn(key === k)}>{p.label}</button>
        ))}
      </div>
      <p className="text-body-sm text-content-secondary mt-3">
        Payoffs are ({g.row}, {g.col}). {editing ? 'Change any payoff, then tap Done.' : 'Tap every cell you think is a Nash equilibrium, then check.'}
      </p>
      <table className="mt-2 w-full max-w-md border-collapse text-body-sm">
        <thead>
          <tr>
            <th className="p-1" />
            {g.actions.map((act) => <th key={act} scope="col" className="p-1 text-content-muted font-normal">{g.col}: {act}</th>)}
          </tr>
        </thead>
        <tbody>
          {[0, 1].map((r) => (
            <tr key={r}>
              <th scope="row" className="p-1 text-left text-content-muted font-normal">{g.row}: {g.actions[r]}</th>
              {[0, 1].map((c) => {
                const on = picked.includes(KEY(r, c));
                const tone = checked ? (isNash(r, c) ? 'border-success-500 bg-success-900/40' : on ? 'border-error-500 bg-error-900/30' : 'border-border-strong') : on ? 'border-primary-500 bg-primary-900/40' : 'border-border-strong';
                return (
                  <td key={c} className="p-1">
                    {editing ? (
                      <div className="flex gap-1 justify-center p-2 rounded border border-border-strong">
                        {[0, 1].map((who) => (
                          <input key={who} type="number" value={payoffs[r][c][who]} aria-label={`${who === 0 ? g.row : g.col} payoff at ${name(r, c)}`}
                            onChange={(e) => edit(r, c, who, Number(e.target.value))} className={num} />
                        ))}
                      </div>
                    ) : (
                      <button type="button" aria-pressed={on} onClick={() => toggle(r, c)} aria-label={`${name(r, c)}: ${g.row} ${payoffs[r][c][0]}, ${g.col} ${payoffs[r][c][1]}`}
                        className={`w-full p-2 rounded border text-content-primary ${tone}`}>
                        <span className="text-info-400">{payoffs[r][c][0]}</span>, <span className="text-accent-400">{payoffs[r][c][1]}</span>
                        {checked && isNash(r, c) && <span className="block text-caption text-success-400">Nash</span>}
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {!editing && <button type="button" onClick={() => setChecked(true)} disabled={!picked.length && res.nash.length > 0} className={`${btn(false)} disabled:opacity-50`}>Check</button>}
        <button type="button" aria-pressed={editing} onClick={() => { setEditing(!editing); setPicked([]); setChecked(false); }} className={btn(editing)}>{editing ? 'Done' : 'Edit payoffs'}</button>
      </div>
      {checked && (
        <div className="mt-3 space-y-1.5 text-body-sm text-content-secondary" aria-live="polite">
          <p className={right ? 'text-success-400' : 'text-error-400'}>
            {right ? 'Right.' : 'Not quite.'} {res.nash.length === 0 ? 'This game has no Nash equilibrium in which each firm picks one action.'
              : `Nash equilibri${res.nash.length > 1 ? 'a' : 'um'}: ${res.nash.map(([nr, nc]) => name(nr, nc)).join(' and ')}. Neither firm can do better by changing only its own choice.`}
          </p>
          <p>{domText(res.rowDom, g.row, res.rowSwitch, g.col)}</p>
          <p>{domText(res.colDom, g.col, res.colSwitch, g.row)}</p>
          <p>Combined payoff is largest at {name(...res.joint)} ({payoffs[res.joint[0]][res.joint[1]][0] + payoffs[res.joint[0]][res.joint[1]][1]}){isNash(...res.joint) ? ', which is also an equilibrium.' : ', but it is not an equilibrium: each firm would gain by deviating.'}</p>
          {payoffs === g.payoffs && <p>{g.note}</p>}
        </div>
      )}
    </div>
  );
}
