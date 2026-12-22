import React, { Suspense, lazy, useMemo } from 'react';
import { parseModelJson } from '../../utils/widgetSpec';
import { LABS, labName } from './labs';

/**
 * A study-pack simulation opened in the chat (```apex-lab {"lab": "tonicity"}).
 * Each lab loads on demand, so the chat bundle does not carry 28 simulations.
 */
const COMPONENTS = {
  'polymer-builder': lazy(() => import('../study/PolymerBuilder')),
  'saturation-slider': lazy(() => import('../study/SaturationSlider')),
  'sa-volume': lazy(() => import('../study/SAVolume')),
  tonicity: lazy(() => import('../study/Tonicity')),
  'neuron-firing': lazy(() => import('../study/NeuronFiring')),
  'serial-position': lazy(() => import('../study/SerialPosition')),
  'energy-pyramid': lazy(() => import('../study/EnergyPyramid')),
  'projectile-launcher': lazy(() => import('../study/ProjectileLauncher')),
  'incline-lab': lazy(() => import('../study/InclineLab')),
  'pv-process': lazy(() => import('../study/PVProcess')),
  'field-map': lazy(() => import('../study/FieldMap')),
  'motion-graphs': lazy(() => import('../study/MotionGraphs')),
  'energy-track': lazy(() => import('../study/EnergyTrack')),
  'pes-builder': lazy(() => import('../study/PESBuilder')),
  'vsepr-explorer': lazy(() => import('../study/VSEPRExplorer')),
  'mercator-distortion': lazy(() => import('../study/MercatorDistortion')),
  'population-pyramid': lazy(() => import('../study/PopulationPyramidLab')),
  'ppc-explorer': lazy(() => import('../study/PPCExplorer')),
  'labor-market': lazy(() => import('../study/LaborMarketLab')),
  'market-lab': lazy(() => import('../study/MarketLab')),
  'firm-lab': lazy(() => import('../study/FirmLab')),
  'monopoly-lab': lazy(() => import('../study/MonopolyLab')),
  'game-lab': lazy(() => import('../study/GameLab')),
  'labor-lab': lazy(() => import('../study/LaborLab')),
  'unit-circle-lab': lazy(() => import('../study/UnitCircleLab')),
  'polar-lab': lazy(() => import('../study/PolarLab')),
  'law-large-numbers': lazy(() => import('../study/LargeNumbersLab')),
  'clt-lab': lazy(() => import('../study/CLTLab')),
  'outlier-pull': lazy(() => import('../study/OutlierPull')),
  'java-arithmetic': lazy(() => import('../study/JavaArithmetic')),
  'string-lab': lazy(() => import('../study/StringLab')),
  'loop-tracer': lazy(() => import('../study/LoopTracer')),
  'boolean-lab': lazy(() => import('../study/BooleanLab')),
  'binary-lab': lazy(() => import('../study/BinaryLab')),
  'line-break-lab': lazy(() => import('../study/LineBreakLab')),
  'shift-finder': lazy(() => import('../study/ShiftFinder')),
  'audience-lab': lazy(() => import('../study/AudienceLab')),
  'evidence-lab': lazy(() => import('../study/EvidenceLab')),
  'paragraph-builder': lazy(() => import('../study/ParagraphBuilder')),
  'frame-builder': lazy(() => import('../study/FrameBuilder')),
  'transition-lab': lazy(() => import('../study/TransitionLab')),
  'connotation-lab': lazy(() => import('../study/ConnotationLab')),
  'government-builder': lazy(() => import('../study/GovernmentBuilder')),
  'enzyme-lab': lazy(() => import('../study/EnzymeLab')),
  'chemiosmosis-lab': lazy(() => import('../study/ChemiosmosisLab')),
  'mitosis-lab': lazy(() => import('../study/MitosisLab')),
  'conditioning-lab': lazy(() => import('../study/ConditioningLab')),
  'schedule-lab': lazy(() => import('../study/ScheduleLab')),
  'implicit-lab': lazy(() => import('../study/ImplicitLab')),
  'parametric-lab': lazy(() => import('../study/ParametricLab')),
  'series-lab': lazy(() => import('../study/SeriesLab')),
  'inverse-lab': lazy(() => import('../study/InverseLab')),
  'revenue-lab': lazy(() => import('../study/RevenueLab')),
  'speech-lab': lazy(() => import('../study/SpeechLab')),
  'gas-lab': lazy(() => import('../study/GasLab')),
  'beer-lambert-lab': lazy(() => import('../study/BeerLambertLab')),
  'ci-lab': lazy(() => import('../study/CILab')),
  'power-lab': lazy(() => import('../study/PowerLab')),
  'sampling-lab': lazy(() => import('../study/SamplingLab')),
  'compression-lab': lazy(() => import('../study/CompressionLab')),
  'data-lab': lazy(() => import('../study/DataLab')),
  'password-space': lazy(() => import('../study/PasswordSpace')),
  'scale-builder': lazy(() => import('../study/ScaleBuilder')),
  'meter-lab': lazy(() => import('../study/MeterLab')),
  'case-lab': lazy(() => import('../study/CaseLab')),
  'boolean-search': lazy(() => import('../study/BooleanSearch')),
};

/** The lab id in a block body: {"lab": "tonicity"} or just tonicity. */
export function parseLabSpec(raw) {
  const text = String(raw ?? '').trim();
  const spec = text.startsWith('{') ? parseModelJson(text) : { lab: text };
  return labName(spec && (spec.lab || spec.use || spec.name));
}

/** The starting layout the tutor asked for ({"lab": "field-map", "preset": "dipole"}), if that lab has it. */
export function parseLabPreset(raw) {
  const text = String(raw ?? '').trim();
  const spec = text.startsWith('{') ? parseModelJson(text) : null;
  const id = parseLabSpec(raw);
  const preset = String(spec?.preset ?? '').trim().toLowerCase();
  return id && LABS[id].presets?.includes(preset) ? preset : null;
}

export default function LabWidget({ spec: raw }) {
  const id = useMemo(() => parseLabSpec(raw), [raw]);
  const preset = useMemo(() => parseLabPreset(raw), [raw]);
  const Lab = id && COMPONENTS[id];
  if (!Lab) {
    return <p className="not-prose my-2 text-xs text-content-muted italic">(The tutor tried to open a lab here, but there is no lab by that name.)</p>;
  }
  return (
    <div className="not-prose w-[40rem] max-w-full">
      <Suspense fallback={<p className="my-5 p-4 rounded-lg border border-border-strong bg-base-850 text-sm text-content-muted">Loading {LABS[id].title}…</p>}>
        {preset ? <Lab preset={preset} /> : <Lab />}
      </Suspense>
    </div>
  );
}

export { COMPONENTS as LAB_COMPONENTS };
