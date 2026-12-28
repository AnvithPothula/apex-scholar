/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { chem, edgePoint, parseFigureSpec, layoutCallouts, wrap, LINE_H } from './spec';
import { FIGURES, figureName, figuresFor } from './figures';
import { ART, artName } from './art';
import FigureWidget from '../FigureWidget';
import { LABS, labsFor } from '../labs';
import { LAB_COMPONENTS, parseLabPreset, parseLabSpec } from '../LabWidget';

describe('chem', () => {
  it.each([
    ['CO2', 'CO₂'], ['H2O', 'H₂O'], ['C6H12O6', 'C₆H₁₂O₆'], ['NADP+', 'NADP⁺'], ['H+', 'H⁺'],
    ['Ca2+', 'Ca²⁺'], ['Fe3+', 'Fe³⁺'], ['NO3-', 'NO₃⁻'], ['NH4+', 'NH₄⁺'], ['FADH2', 'FADH₂'], ['e-', 'e⁻'], ['Zn → Zn2+ + 2e-', 'Zn → Zn²⁺ + 2e⁻'],
    ['CO2 + H2O', 'CO₂ + H₂O'], ['[CH2O] (sugar)', '[CH₂O] (sugar)'], ['SO_4^{2-}', 'SO₄²⁻'],
  ])('%s → %s', (raw, out) => expect(chem(raw)).toBe(out));

  it('leaves names and ordinary words alone', () => {
    for (const s of ['G3P', 'ATP', '3-PGA', 'P680', '70S ribosomes', 'Complex I', 'Krebs cycle', 'pre-mRNA', 'Unit 3']) expect(chem(s)).toBe(s);
  });
});

describe('geometry', () => {
  it('clips a line to the edge of a box and of a circle', () => {
    expect(edgePoint({ x: 0, y: 0, w: 10, h: 4 }, 100, 0, 0)).toEqual({ x: 5, y: 0 });
    expect(edgePoint({ x: 0, y: 0, w: 10, h: 4 }, 0, 100, 0)).toEqual({ x: 0, y: 2 });
    const p = edgePoint({ x: 0, y: 0, w: 10, h: 10, round: true }, 3, 4, 0);
    expect(p.x).toBeCloseTo(3);
    expect(p.y).toBeCloseTo(4);
  });

  it('wraps text by words', () => {
    expect(wrap('Electrons carried by NADH and FADH2', 16)).toEqual(['Electrons', 'carried by NADH', 'and FADH2']);
  });
});

describe('library figures', () => {
  it('keeps its own title and caption, so it cannot pose as another topic', () => {
    const spec = parseFigureSpec({ use: 'energy-flow', title: 'The Cell Cycle', caption: 'G1, S, G2, M' });
    expect(spec.title).toBe(chem(FIGURES['energy-flow'].title));
    expect(spec.caption).toBe(chem(FIGURES['energy-flow'].spec.caption));
    expect(parseFigureSpec({ use: 'cell cycle' }).library).toBe('cell-cycle');
  });

  it.each(Object.keys(FIGURES))('%s parses with every arrow and step reference intact', (name) => {
    const f = FIGURES[name];
    const spec = parseFigureSpec({ use: name });
    expect(spec).not.toBeNull();
    expect(spec.library).toBe(name);
    expect(spec.items).toHaveLength((f.spec.items || []).length);
    expect(spec.arrows).toHaveLength((f.spec.arrows || []).length);
    expect(spec.steps).toHaveLength((f.spec.steps || []).length);
    (f.spec.steps || []).forEach((s, k) => expect(spec.steps[k].show).toEqual(s.show));
    // Everything stays on the canvas.
    for (const it of spec.items) {
      expect(it.x - it.w / 2).toBeGreaterThanOrEqual(-0.5);
      expect(it.x + it.w / 2).toBeLessThanOrEqual(100.5);
      expect(it.y - it.h / 2).toBeGreaterThanOrEqual(-0.5);
      expect(it.y + it.h / 2).toBeLessThanOrEqual(spec.height + 0.5);
    }
  });

  it.each(Object.keys(FIGURES))('%s: leader-line labels fit on the canvas without overlapping', (name) => {
    const spec = parseFigureSpec({ use: name });
    for (const it of spec.items.filter((i) => i.kind === 'art' && i.labels.length)) {
      const list = layoutCallouts(it, spec.height);
      for (const side of ['left', 'right']) {
        const col = list.filter((c) => c.side === side).sort((a, b) => a.ly - b.ly);
        col.forEach((c, k) => {
          const width = Math.max(...c.lines.map((l) => l.length)) * 2.6 * 0.56;
          const edge = side === 'left' ? c.lx - width : 100 - (c.lx + width);
          expect(edge).toBeGreaterThanOrEqual(-0.5);
          expect(c.ly).toBeGreaterThan(0);
          expect(c.ly).toBeLessThan(spec.height);
          const gap = k ? c.ly - col[k - 1].ly - ((c.lines.length + col[k - 1].lines.length) * LINE_H) / 2 : 0;
          expect(gap).toBeGreaterThanOrEqual(-0.01);
        });
      }
    }
  });

  it('every drawing part sits inside its drawing', () => {
    for (const [name, a] of Object.entries(ART)) {
      for (const [part, p] of Object.entries(a.parts)) {
        expect([name, part, p.at[0] >= 0 && p.at[0] <= a.vb[0] && p.at[1] >= 0 && p.at[1] <= a.vb[1]]).toEqual([name, part, true]);
      }
    }
  });

  it('finds figures by loose names and by subject', () => {
    expect(figureName('Cellular Respiration')).toBe('cellular-respiration');
    expect(figureName('calvin cycle')).toBe('photosynthesis');
    expect(figureName('ETC')).toBe('electron-transport-chain');
    expect(figureName('nonsense')).toBeNull();
    expect(figuresFor('AP Biology').map(([n]) => n)).toContain('photosynthesis');
    expect(figuresFor('AP Chemistry').map(([n]) => n)).toEqual(['galvanic-cell']);
    expect(figuresFor('AP Calculus AB')).toEqual([]);
  });

  it('keeps the tutor\'s highlight and lets it turn the steps off', () => {
    const spec = parseFigureSpec('{"use": "photosynthesis", "highlight": ["calvin"], "steps": false}');
    expect(spec.highlight).toEqual(['calvin']);
    expect(spec.steps).toEqual([]);
  });
});

describe('parseFigureSpec (the tutor\'s own figures)', () => {
  it('shows a one-step figure as a still picture', () => {
    const spec = parseFigureSpec({ items: [{ id: 'a', kind: 'box', label: 'A', x: 20, y: 20 }], steps: [{ text: 'Only', show: ['a'] }] });
    expect(spec.steps).toEqual([]);
  });

  it('reads items, arrows by id or point, and steps', () => {
    const spec = parseFigureSpec(JSON.stringify({
      title: 'Test', height: 50,
      items: [
        { id: 'a', kind: 'box', label: 'Glycolysis', x: 20, y: 20 },
        { id: 'b', kind: 'molecule', label: 'CO2', x: 70, y: 20 },
        { id: 'c', kind: 'art', art: 'Mitochondria', x: 50, y: 40, w: 20, labels: ['Cristae', 'nope'] },
      ],
      arrows: [{ from: 'a', to: 'b', flow: true }, { from: [5, 5], to: 'c' }, { from: 'a', to: 'missing' }],
      steps: [{ text: 'First', show: ['a', 'ghost'] }, { text: 'Then', show: ['b', 'a>b'] }],
    }));
    expect(spec.items.map((i) => i.kind)).toEqual(['box', 'molecule', 'art']);
    expect(spec.items[1].label).toBe('CO₂');
    expect(spec.items[2].art).toBe('mitochondrion');
    expect(spec.items[2].labels).toEqual(['cristae']);
    expect(spec.arrows.map((a) => a.id)).toEqual(['a>b', 'arrow2']);
    expect(spec.steps.map((s) => s.show)).toEqual([['a'], ['b', 'a>b']]);
  });

  it('widens a box rather than let a long word spill out of it', () => {
    const [box] = parseFigureSpec({ items: [{ id: 'c', kind: 'box', label: 'Channel', x: 50, y: 20, w: 5 }] }).items;
    expect(box.w).toBeGreaterThanOrEqual('Channel'.length * 2.6 * 0.56 + 2);
  });

  it('turns an unknown drawing into a labelled box instead of failing', () => {
    const spec = parseFigureSpec({ items: [{ id: 'g', kind: 'art', art: 'golgi body', x: 50, y: 30 }] });
    expect(spec.items[0]).toMatchObject({ kind: 'box', label: 'golgi body' });
  });

  it('returns null for nothing drawable or an unknown library name', () => {
    expect(parseFigureSpec('{"title": "empty"}')).toBeNull();
    expect(parseFigureSpec('{"use": "no-such-figure"}')).toBeNull();
    expect(parseFigureSpec('not json')).toBeNull();
  });

  it('accepts drawing names however they are written', () => {
    expect(artName('Animal Cell')).toBe('animal cell');
    expect(artName('atp-synthase')).toBe('atp synthase');
    expect(artName('dna')).toBe('DNA');
    expect(artName('spaceship')).toBeNull();
  });
});

describe('FigureWidget', () => {
  let container;
  let root;
  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  });
  beforeEach(() => { container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); });
  afterEach(() => { act(() => root.unmount()); container.remove(); });
  const show = (spec) => act(() => root.render(<FigureWidget spec={spec} />));
  const button = (re) => [...container.querySelectorAll('[role="button"], button')].find((b) => re.test(b.getAttribute('aria-label') || b.textContent));
  const press = (re) => act(() => { button(re).dispatchEvent(new MouseEvent('click', { bubbles: true })); });

  it.each(Object.keys(FIGURES))('renders %s', (name) => {
    show(JSON.stringify({ use: name }));
    expect(container.querySelector('svg[role="img"]')).not.toBeNull();
    expect(container.textContent).toContain(chem(FIGURES[name].title));
  });

  it('steps through a figure and shows a tapped note', () => {
    jest.useFakeTimers();
    show('{"use": "photosynthesis"}');
    press(/^Next step$/);
    expect(container.textContent).toMatch(/Step 1 of 6/);
    // Later stages stay hidden, even ones with a tap-for-details note.
    expect(button(/Calvin cycle: show details/).style.opacity).toBe('0');
    expect(button(/^Light: show details/).style.opacity).toBe('1');
    press(/Play steps|Resume/);
    act(() => { jest.advanceTimersByTime(3700); });
    expect(container.textContent).toMatch(/Step 2 of 6/);
    jest.useRealTimers();
    press(/^Previous step$/);
    show('{"use": "photosynthesis", "steps": false}');
    press(/Calvin cycle: show details/);
    expect(container.textContent).toMatch(/regenerates RuBP/);
  });

  it('shows a quiet note for a figure it cannot draw', () => {
    show('{}');
    expect(container.textContent).toMatch(/couldn't be displayed/);
  });
});

describe('labs', () => {
  it('has a component for every lab the prompt can name, and no others', () => {
    expect(Object.keys(LAB_COMPONENTS).sort()).toEqual(Object.keys(LABS).sort());
  });

  it('reads the lab name however it is written', () => {
    expect(parseLabSpec('{"lab": "Tonicity"}')).toBe('tonicity');
    expect(parseLabSpec('vsepr_explorer')).toBe('vsepr-explorer');
    expect(parseLabSpec('{"lab": "VSEPR explorer"}')).toBe('vsepr-explorer');
    expect(parseLabSpec('{"lab": "warp drive"}')).toBeNull();
    expect(parseLabPreset('{"lab": "field-map", "preset": "Dipole"}')).toBe('dipole');
    expect(parseLabPreset('{"lab": "field-map", "preset": "quadrupole"}')).toBeNull();
    expect(parseLabPreset('{"lab": "tonicity", "preset": "dipole"}')).toBeNull();
    expect(parseLabPreset('field-map')).toBeNull();
  });

  it('lists labs by subject', () => {
    expect(labsFor('AP Statistics').map(([n]) => n)).toEqual(['law-large-numbers', 'clt-lab', 'ci-lab', 'power-lab', 'outlier-pull', 'regression-lab', 'squares-lab', 'corr-lab', 'distribution-lab', 't-lab', 'pairs-lab']);
    expect(labsFor('AP Physics 2').map(([n]) => n)).toEqual(['pv-process', 'field-map', 'coulomb-lab', 'charging-lab', 'capacitor-lab', 'plate-lab', 'wire-lab', 'magnet-force-lab', 'wire-field-lab', 'induction-lab', 'circuit-lab', 'voltage-loop-lab', 'rc-lab', 'flux-lab', 'snell-lab', 'rough-mirror-lab', 'wave-lab', 'pulse-lab', 'doppler-lab', 'standing-wave-lab', 'slit-lab', 'film-lab', 'image-lab', 'atom-lab', 'blackbody-lab', 'photo-lab', 'compton-lab', 'decay-lab', 'nuclide-lab']);
    expect(labsFor('AP Calculus BC').map(([n]) => n)).toEqual(['polar-lab', 'parametric-lab', 'series-lab', 'limit-lab', 'derivative-lab', 'riemann-lab', 'net-area-lab', 'average-lab', 'area-between-lab', 'cross-section-lab', 'revolve-lab', 'arc-length-lab', 'usub-lab', 'improper-lab', 'slope-field-lab', 'slope-match-lab', 'related-rates-lab', 'particle-lab', 'linearization-lab', 'mvt-lab', 'candidates-lab', 'three-graphs-lab', 'optimize-lab', 'rational-lab', 'implicit-lab', 'inverse-lab']);
    expect(labsFor('AP Precalculus').map(([n]) => n)).toEqual(['unit-circle-lab', 'polar-lab', 'trace-lab', 'conic-lab', 'vector-lab', 'transform-lab', 'markov-lab', 'derivative-lab', 'rational-lab', 'regression-lab']);
    expect(labsFor('AP Nothing Yet')).toEqual([]);
  });
});
