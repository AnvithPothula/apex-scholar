import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Gauge, ListChecks, Brain, FileQuestion, RotateCcw, Target } from 'lucide-react';
import { Button, Card } from '../components/ui/UIComponents';
import MarkdownRenderer from '../components/MarkdownRenderer';
import FlipCards from '../components/study/FlipCards';
import PolymerBuilder from '../components/study/PolymerBuilder';
import SaturationSlider from '../components/study/SaturationSlider';
import NeuronFiring from '../components/study/NeuronFiring';
import SAVolume from '../components/study/SAVolume';
import Tonicity from '../components/study/Tonicity';
import SerialPosition from '../components/study/SerialPosition';
import ProjectileLauncher from '../components/study/ProjectileLauncher';
import EnergyPyramid from '../components/study/EnergyPyramid';
import MercatorDistortion from '../components/study/MercatorDistortion';
import PESBuilder from '../components/study/PESBuilder';
import OutlierPull from '../components/study/OutlierPull';
import PVProcess from '../components/study/PVProcess';
import FieldMap from '../components/study/FieldMap';
import MotionGraphs from '../components/study/MotionGraphs';
import EnergyTrack from '../components/study/EnergyTrack';
import PPCExplorer from '../components/study/PPCExplorer';
import TimelineOrder from '../components/study/TimelineOrder';
import SortBuckets from '../components/study/SortBuckets';
import JavaArithmetic from '../components/study/JavaArithmetic';
import StringLab from '../components/study/StringLab';
import PasswordSpace from '../components/study/PasswordSpace';
import ScaleBuilder from '../components/study/ScaleBuilder';
import MeterLab from '../components/study/MeterLab';
import CaseLab from '../components/study/CaseLab';
import BooleanSearch from '../components/study/BooleanSearch';
import InclineLab from '../components/study/InclineLab';
import { shortSubjectName, subjectSlug, courseFor } from '../constants/subjects';
import VSEPRExplorer from '../components/study/VSEPRExplorer';
import LargeNumbersLab from '../components/study/LargeNumbersLab';
import CLTLab from '../components/study/CLTLab';
import PopulationPyramidLab from '../components/study/PopulationPyramidLab';
import LaborMarketLab from '../components/study/LaborMarketLab';
import MarketLab from '../components/study/MarketLab';
import FirmLab from '../components/study/FirmLab';
import MonopolyLab from '../components/study/MonopolyLab';
import GameLab from '../components/study/GameLab';
import LaborLab from '../components/study/LaborLab';
import UnitCircleLab from '../components/study/UnitCircleLab';
import PolarLab from '../components/study/PolarLab';
import LoopTracer from '../components/study/LoopTracer';
import BooleanLab from '../components/study/BooleanLab';
import BinaryLab from '../components/study/BinaryLab';
import LineBreakLab from '../components/study/LineBreakLab';
import ShiftFinder from '../components/study/ShiftFinder';
import AudienceLab from '../components/study/AudienceLab';
import EvidenceLab from '../components/study/EvidenceLab';
import ParagraphBuilder from '../components/study/ParagraphBuilder';
import ArgumentLab from '../components/study/ArgumentLab';
import PseudocodeLab from '../components/study/PseudocodeLab';
import SearchLab from '../components/study/SearchLab';
import EfficiencyLab from '../components/study/EfficiencyLab';
import PricingLab from '../components/study/PricingLab';
import CustomerValueLab from '../components/study/CustomerValueLab';
import ChartLab from '../components/study/ChartLab';
import ABTestLab from '../components/study/ABTestLab';
import LifeCycleLab from '../components/study/LifeCycleLab';
import SavingsLab from '../components/study/SavingsLab';
import DebtLab from '../components/study/DebtLab';
import BreakEvenLab from '../components/study/BreakEvenLab';
import IncomeStatementLab from '../components/study/IncomeStatementLab';
import BalanceSheetLab from '../components/study/BalanceSheetLab';
import CashFlowLab from '../components/study/CashFlowLab';
import FrameBuilder from '../components/study/FrameBuilder';
import TransitionLab from '../components/study/TransitionLab';
import ConnotationLab from '../components/study/ConnotationLab';
import GovernmentBuilder from '../components/study/GovernmentBuilder';
import EnzymeLab from '../components/study/EnzymeLab';
import ChemiosmosisLab from '../components/study/ChemiosmosisLab';
import MitosisLab from '../components/study/MitosisLab';
import HarmonicSequenceLab from '../components/study/HarmonicSequenceLab';
import MotiveLab from '../components/study/MotiveLab';
import NonchordLab from '../components/study/NonchordLab';
import PumpLab from '../components/study/PumpLab';
import AdobeLab from '../components/study/AdobeLab';
import HomeWealthLab from '../components/study/HomeWealthLab';
import VotingRightsLab from '../components/study/VotingRightsLab';
import SlopeMatchLab from '../components/study/SlopeMatchLab';
import CityGrowthLab from '../components/study/CityGrowthLab';
import CityModelLab from '../components/study/CityModelLab';
import CentralPlaceLab from '../components/study/CentralPlaceLab';
import CitySizeLab from '../components/study/CitySizeLab';
import KspLab from '../components/study/KspLab';
import LeChatelierLab from '../components/study/LeChatelierLab';
import EquilibriumLab from '../components/study/EquilibriumLab';
import QuestionLab from '../components/study/QuestionLab';
import ChartMatchLab from '../components/study/ChartMatchLab';
import AmpereLab from '../components/study/AmpereLab';
import BiotSavartLab from '../components/study/BiotSavartLab';
import NationalDebtLab from '../components/study/NationalDebtLab';
import PolicyMixLab from '../components/study/PolicyMixLab';
import PhillipsLab from '../components/study/PhillipsLab';
import OrbitLab from '../components/study/OrbitLab';
import SkaterLab from '../components/study/SkaterLab';
import RollingLab from '../components/study/RollingLab';
import WaveLab from '../components/study/WaveLab';
import PulseLab from '../components/study/PulseLab';
import DopplerLab from '../components/study/DopplerLab';
import StandingWaveLab from '../components/study/StandingWaveLab';
import SlitLab from '../components/study/SlitLab';
import FilmLab from '../components/study/FilmLab';
import FluxLab from '../components/study/FluxLab';
import LRLab from '../components/study/LRLab';
import LCLab from '../components/study/LCLab';
import DevelopmentLab from '../components/study/DevelopmentLab';
import OilBudgetLab from '../components/study/OilBudgetLab';
import PermissionLab from '../components/study/PermissionLab';
import LevelLab from '../components/study/LevelLab';
import InputLab from '../components/study/InputLab';
import SlipLab from '../components/study/SlipLab';
import SpringLab from '../components/study/SpringLab';
import PendulumLab from '../components/study/PendulumLab';
import ResonanceLab from '../components/study/ResonanceLab';
import AtomLab from '../components/study/AtomLab';
import BlackbodyLab from '../components/study/BlackbodyLab';
import PhotoLab from '../components/study/PhotoLab';
import ComptonLab from '../components/study/ComptonLab';
import DecayLab from '../components/study/DecayLab';
import NuclideLab from '../components/study/NuclideLab';
import FlybyLab from '../components/study/FlybyLab';
import GelLab from '../components/study/GelLab';
import OperonLab from '../components/study/OperonLab';
import MutationLab from '../components/study/MutationLab';
import ForkLab from '../components/study/ForkLab';
import LoginLogLab from '../components/study/LoginLogLab';
import HashLab from '../components/study/HashLab';
import PresidentRulesLab from '../components/study/PresidentRulesLab';
import VotesSeatsLab from '../components/study/VotesSeatsLab';
import ImageLab from '../components/study/ImageLab';
import RoughMirrorLab from '../components/study/RoughMirrorLab';
import SnellLab from '../components/study/SnellLab';
import PulleyLab from '../components/study/PulleyLab';
import RodLab from '../components/study/RodLab';
import CottonBoomLab from '../components/study/CottonBoomLab';
import CoalingLab from '../components/study/CoalingLab';
import AllianceLab from '../components/study/AllianceLab';
import UnificationLab from '../components/study/UnificationLab';
import FeverLab from '../components/study/FeverLab';
import WheatDebtLab from '../components/study/WheatDebtLab';
import TrustLab from '../components/study/TrustLab';
import PowerDayLab from '../components/study/PowerDayLab';
import PowerPlantLab from '../components/study/PowerPlantLab';
import HalfLifeLab from '../components/study/HalfLifeLab';
import ThesisLab from '../components/study/ThesisLab';
import PlotOrderLab from '../components/study/PlotOrderLab';
import PacingLab from '../components/study/PacingLab';
import TestimonyLab from '../components/study/TestimonyLab';
import ConceitLab from '../components/study/ConceitLab';
import PunctuationLab from '../components/study/PunctuationLab';
import ProsePunctuationLab from '../components/study/ProsePunctuationLab';
import ModifierLab from '../components/study/ModifierLab';
import ClauseLab from '../components/study/ClauseLab';
import PlacementLab from '../components/study/PlacementLab';
import StyleLab from '../components/study/StyleLab';
import ResponseLab from '../components/study/ResponseLab';
import SmogLab from '../components/study/SmogLab';
import InversionLab from '../components/study/InversionLab';
import CleanUpLab from '../components/study/CleanUpLab';
import AcidLakeLab from '../components/study/AcidLakeLab';
import OxygenSagLab from '../components/study/OxygenSagLab';
import LakeBloomLab from '../components/study/LakeBloomLab';
import MagnifyLab from '../components/study/MagnifyLab';
import DoseLab from '../components/study/DoseLab';
import OzoneLab from '../components/study/OzoneLab';
import GreenhouseLab from '../components/study/GreenhouseLab';
import ArcticLab from '../components/study/ArcticLab';
import CoralLab from '../components/study/CoralLab';
import FragmentLab from '../components/study/FragmentLab';
import LeagueVoteLab from '../components/study/LeagueVoteLab';
import QuotaLab from '../components/study/QuotaLab';
import MarginLab from '../components/study/MarginLab';
import JobsLab from '../components/study/JobsLab';
import RightsVoteLab from '../components/study/RightsVoteLab';
import VoterRollLab from '../components/study/VoterRollLab';
import VietnamLab from '../components/study/VietnamLab';
import StagflationLab from '../components/study/StagflationLab';
import ReaganBudgetLab from '../components/study/ReaganBudgetLab';
import ServiceEconomyLab from '../components/study/ServiceEconomyLab';
import HouseSeatsLab from '../components/study/HouseSeatsLab';
import PromisesLab from '../components/study/PromisesLab';
import SlumpLab from '../components/study/SlumpLab';
import TotalWarLab from '../components/study/TotalWarLab';
import WarheadLab from '../components/study/WarheadLab';
import LifespanLab from '../components/study/LifespanLab';
import CarbonShareLab from '../components/study/CarbonShareLab';
import FactoryLab from '../components/study/FactoryLab';
import GrainLab from '../components/study/GrainLab';
import IndependenceLab from '../components/study/IndependenceLab';
import SecretsLab from '../components/study/SecretsLab';
import VerdadLab from '../components/study/VerdadLab';
import ProgressionLab from '../components/study/ProgressionLab';
import SixFourLab from '../components/study/SixFourLab';
import RussiaLab from '../components/study/RussiaLab';
import EstatesLab from '../components/study/EstatesLab';
import SunriseLab from '../components/study/SunriseLab';
import ContextLab from '../components/study/ContextLab';
import HexameterLab from '../components/study/HexameterLab';
import RCBranchLab from '../components/study/RCBranchLab';
import CurrentDensityLab from '../components/study/CurrentDensityLab';
import WordSwapLab from '../components/study/WordSwapLab';
import InductionLab from '../components/study/InductionLab';
import WireFieldLab from '../components/study/WireFieldLab';
import MagnetForceLab from '../components/study/MagnetForceLab';
import CadenceLab from '../components/study/CadenceLab';
import PartWritingLab from '../components/study/PartWritingLab';
import VenusLab from '../components/study/VenusLab';
import SkyscraperLab from '../components/study/SkyscraperLab';
import ReserveLab from '../components/study/ReserveLab';
import InterestLab from '../components/study/InterestLab';
import ForexLab from '../components/study/ForexLab';
import CurrencyLab from '../components/study/CurrencyLab';
import PaymentsLab from '../components/study/PaymentsLab';
import BankLab from '../components/study/BankLab';
import GreatMigrationLab from '../components/study/GreatMigrationLab';
import FreedomLab from '../components/study/FreedomLab';
import ThresholdLab from '../components/study/ThresholdLab';
import SegmentLab from '../components/study/SegmentLab';
import FirewallLab from '../components/study/FirewallLab';
import ListenLab from '../components/study/ListenLab';
import ConnectorLab from '../components/study/ConnectorLab';
import SpheresLab from '../components/study/SpheresLab';
import ShellLab from '../components/study/ShellLab';
import RCLab from '../components/study/RCLab';
import VoltageLoopLab from '../components/study/VoltageLoopLab';
import CircuitLab from '../components/study/CircuitLab';
import WireLab from '../components/study/WireLab';
import ChordEarLab from '../components/study/ChordEarLab';
import ChordLab from '../components/study/ChordLab';
import CoalitionLab from '../components/study/CoalitionLab';
import CathedralLab from '../components/study/CathedralLab';
import PerspectiveLab from '../components/study/PerspectiveLab';
import ImpulseAreaLab from '../components/study/ImpulseAreaLab';
import GlancingLab from '../components/study/GlancingLab';
import NarratorLab from '../components/study/NarratorLab';
import MultiplierLab from '../components/study/MultiplierLab';
import AdAsLab from '../components/study/AdAsLab';
import CensusLab from '../components/study/CensusLab';
import SeatsLab from '../components/study/SeatsLab';
import RiskLab from '../components/study/RiskLab';
import BreakInLab from '../components/study/BreakInLab';
import ToneLab from '../components/study/ToneLab';
import EssayLab from '../components/study/EssayLab';
import SentenceLab from '../components/study/SentenceLab';
import ChargeSumLab from '../components/study/ChargeSumLab';
import PotentialLab from '../components/study/PotentialLab';
import PlateLab from '../components/study/PlateLab';
import CapacitorLab from '../components/study/CapacitorLab';
import ChargingLab from '../components/study/ChargingLab';
import CoulombLab from '../components/study/CoulombLab';
import ScansionLab from '../components/study/ScansionLab';
import RhythmLab from '../components/study/RhythmLab';
import TextureLab from '../components/study/TextureLab';
import IntervalLab from '../components/study/IntervalLab';
import ScaleFormsLab from '../components/study/ScaleFormsLab';
import PamphletLab from '../components/study/PamphletLab';
import SpanLab from '../components/study/SpanLab';
import PoseLab from '../components/study/PoseLab';
import PaycheckLab from '../components/study/PaycheckLab';
import InsuranceLab from '../components/study/InsuranceLab';
import MortgageLab from '../components/study/MortgageLab';
import EarlyLab from '../components/study/EarlyLab';
import MixLab from '../components/study/MixLab';
import PayLab from '../components/study/PayLab';
import KpiLab from '../components/study/KpiLab';
import DecisionLab from '../components/study/DecisionLab';
import ForcesLab from '../components/study/ForcesLab';
import IrrigationLab from '../components/study/IrrigationLab';
import PestLab from '../components/study/PestLab';
import RunoffLab from '../components/study/RunoffLab';
import SurveyLab from '../components/study/SurveyLab';
import RingLab from '../components/study/RingLab';
import HessLab from '../components/study/HessLab';
import HeatingLab from '../components/study/HeatingLab';
import CalorimeterLab from '../components/study/CalorimeterLab';
import KeyLab from '../components/study/KeyLab';
import ClueLab from '../components/study/ClueLab';
import BiasLab from '../components/study/BiasLab';
import RecursionLab from '../components/study/RecursionLab';
import GridLab from '../components/study/GridLab';
import ListLab from '../components/study/ListLab';
import SortLab from '../components/study/SortLab';
import SquaresLab from '../components/study/SquaresLab';
import CorrLab from '../components/study/CorrLab';
import WellLab from '../components/study/WellLab';
import WorkLab from '../components/study/WorkLab';
import SpinLab from '../components/study/SpinLab';
import TorqueLab from '../components/study/TorqueLab';
import MillSiteLab from '../components/study/MillSiteLab';
import WorldShareLab from '../components/study/WorldShareLab';
import SharecropLab from '../components/study/SharecropLab';
import TerritoryLab from '../components/study/TerritoryLab';
import ThirdPartyLab from '../components/study/ThirdPartyLab';
import ElectoralLab from '../components/study/ElectoralLab';
import LinkageLab from '../components/study/LinkageLab';
import PedigreeLab from '../components/study/PedigreeLab';
import PunnettLab from '../components/study/PunnettLab';
import MeiosisLab from '../components/study/MeiosisLab';
import ImproperLab from '../components/study/ImproperLab';
import UsubLab from '../components/study/UsubLab';
import NetAreaLab from '../components/study/NetAreaLab';
import AverageLab from '../components/study/AverageLab';
import AreaBetweenLab from '../components/study/AreaBetweenLab';
import CrossSectionLab from '../components/study/CrossSectionLab';
import RevolveLab from '../components/study/RevolveLab';
import ArcLengthLab from '../components/study/ArcLengthLab';
import EnsoLab from '../components/study/EnsoLab';
import RainShadowLab from '../components/study/RainShadowLab';
import SunAngleLab from '../components/study/SunAngleLab';
import WindsLab from '../components/study/WindsLab';
import SoilLab from '../components/study/SoilLab';
import SeaZoneLab from '../components/study/SeaZoneLab';
import GerrymanderLab from '../components/study/GerrymanderLab';
import EnergyProfileLab from '../components/study/EnergyProfileLab';
import BoltzmannLab from '../components/study/BoltzmannLab';
import RateGraphLab from '../components/study/RateGraphLab';
import InitialRatesLab from '../components/study/InitialRatesLab';
import DiathesisLab from '../components/study/DiathesisLab';
import StressResponseLab from '../components/study/StressResponseLab';
import ArousalLab from '../components/study/ArousalLab';
import ClassicStudiesLab from '../components/study/ClassicStudiesLab';
import DemographicLab from '../components/study/DemographicLab';
import SurvivorshipLab from '../components/study/SurvivorshipLab';
import PopulationLab from '../components/study/PopulationLab';
import DiffusionLab from '../components/study/DiffusionLab';
import TitrationLab from '../components/study/TitrationLab';
import ReactionLab from '../components/study/ReactionLab';
import ParallelLab from '../components/study/ParallelLab';
import NetworkLab from '../components/study/NetworkLab';
import MemoryLab from '../components/study/MemoryLab';
import PairsLab from '../components/study/PairsLab';
import TLab from '../components/study/TLab';
import PlanetLab from '../components/study/PlanetLab';
import LoopLab from '../components/study/LoopLab';
import DragLab from '../components/study/DragLab';
import ImpulseLab from '../components/study/ImpulseLab';
import CollisionLab from '../components/study/CollisionLab';
import SharesLab from '../components/study/SharesLab';
import SilverLab from '../components/study/SilverLab';
import SuffrageLab from '../components/study/SuffrageLab';
import FreightLab from '../components/study/FreightLab';
import MarkovLab from '../components/study/MarkovLab';
import TransformLab from '../components/study/TransformLab';
import VectorLab from '../components/study/VectorLab';
import ConicLab from '../components/study/ConicLab';
import TraceLab from '../components/study/TraceLab';
import LorenzLab from '../components/study/LorenzLab';
import RegulateLab from '../components/study/RegulateLab';
import CommonsLab from '../components/study/CommonsLab';
import ExternalityLab from '../components/study/ExternalityLab';
import EconomyLab from '../components/study/EconomyLab';
import PollLab from '../components/study/PollLab';
import CellCycleLab from '../components/study/CellCycleLab';
import FeedbackLab from '../components/study/FeedbackLab';
import SignalLab from '../components/study/SignalLab';
import ConditioningLab from '../components/study/ConditioningLab';
import ScheduleLab from '../components/study/ScheduleLab';
import ImplicitLab from '../components/study/ImplicitLab';
import ParametricLab from '../components/study/ParametricLab';
import SeriesLab from '../components/study/SeriesLab';
import InverseLab from '../components/study/InverseLab';
import RevenueLab from '../components/study/RevenueLab';
import SpeechLab from '../components/study/SpeechLab';
import GasLab from '../components/study/GasLab';
import BeerLambertLab from '../components/study/BeerLambertLab';
import CILab from '../components/study/CILab';
import LimitLab from '../components/study/LimitLab';
import DerivativeLab from '../components/study/DerivativeLab';
import RiemannLab from '../components/study/RiemannLab';
import SlopeFieldLab from '../components/study/SlopeFieldLab';
import { SimFrame } from '../components/study/plot';
import SimFeedback from '../components/feedback/SimFeedback';
import RationalLab from '../components/study/RationalLab';
import RelatedRatesLab from '../components/study/RelatedRatesLab';
import ParticleLab from '../components/study/ParticleLab';
import LinearizationLab from '../components/study/LinearizationLab';
import MvtLab from '../components/study/MvtLab';
import CandidatesLab from '../components/study/CandidatesLab';
import ThreeGraphsLab from '../components/study/ThreeGraphsLab';
import OptimizeLab from '../components/study/OptimizeLab';
import RegressionLab from '../components/study/RegressionLab';
import DistributionLab from '../components/study/DistributionLab';
import PowerLab from '../components/study/PowerLab';
import SamplingLab from '../components/study/SamplingLab';
import CompressionLab from '../components/study/CompressionLab';
import DataLab from '../components/study/DataLab';
import PackQuestion from '../components/study/PackQuestion';
import SelectionAsk from '../components/study/SelectionAsk';
import { useAuth } from '../contexts/AuthContext';
import { queueAnswer, flushOutbox } from '../services/lessonOutbox';
import { trackEvent } from '../utils/analytics';
import { PACKS } from '../data/packs';
import { COURSES, courseUnits } from '../data/packs/catalog';
import { MODES, planSections, planMinutes, shuffleQuestion, seedFor, topicStatus, mergeTopics, packSummary } from '../utils/studyPack';
import { randomUnit } from '../utils/choiceOrder';
import { loadPackProgress, saveLocal, saveRemote } from '../services/packProgress';
import { markGuestActive } from '../services/guestCounter';

const FeedbackModal = lazy(() => import('../components/FeedbackModal'));

/**
 * A study pack: one unit, taught in whatever format suits each topic (text,
 * flashcards, worked steps, simulations), with checkpoints after every topic.
 *
 * The student chooses how long to spend. "Skip what I know" runs one question
 * per topic first and only expands the topics they miss. A missed checkpoint
 * shows a short recap and one more question on that topic, and the missed one
 * comes back at the end. Answers go to the response log (Progress topics) and
 * misses to the review queue. Progress and per-topic status are saved
 * (services/packProgress), so a pack resumes and the next pass adapts.
 */

const SIMS = { 'polymer-builder': PolymerBuilder, 'saturation-slider': SaturationSlider, 'neuron-firing': NeuronFiring,
  'sa-volume': SAVolume, tonicity: Tonicity, 'serial-position': SerialPosition, 'projectile-launcher': ProjectileLauncher,
  'energy-pyramid': EnergyPyramid, 'mercator-distortion': MercatorDistortion,
  'pes-builder': PESBuilder, 'outlier-pull': OutlierPull,
  'pv-process': PVProcess, 'field-map': FieldMap, 'motion-graphs': MotionGraphs, 'energy-track': EnergyTrack,
  'ppc-explorer': PPCExplorer, 'timeline-order': TimelineOrder,
  'sort-buckets': SortBuckets, 'java-arithmetic': JavaArithmetic, 'string-lab': StringLab,
  'password-space': PasswordSpace, 'scale-builder': ScaleBuilder, 'meter-lab': MeterLab,
  'case-lab': CaseLab, 'boolean-search': BooleanSearch, 'incline-lab': InclineLab, 'vsepr-explorer': VSEPRExplorer,
  'law-large-numbers': LargeNumbersLab, 'clt-lab': CLTLab,
  'population-pyramid': PopulationPyramidLab, 'labor-market': LaborMarketLab, 'market-lab': MarketLab, 'firm-lab': FirmLab, 'monopoly-lab': MonopolyLab, 'game-lab': GameLab, 'labor-lab': LaborLab, 'unit-circle-lab': UnitCircleLab, 'polar-lab': PolarLab,
  'loop-tracer': LoopTracer, 'boolean-lab': BooleanLab,
  'binary-lab': BinaryLab, 'sampling-lab': SamplingLab, 'compression-lab': CompressionLab, 'data-lab': DataLab,
  'pseudocode-lab': PseudocodeLab, 'search-lab': SearchLab, 'efficiency-lab': EfficiencyLab,
  'pricing-lab': PricingLab, 'customer-value-lab': CustomerValueLab, 'chart-lab': ChartLab, 'ab-test-lab': ABTestLab, 'life-cycle-lab': LifeCycleLab,
  'savings-lab': SavingsLab, 'debt-lab': DebtLab, 'break-even-lab': BreakEvenLab, 'income-statement-lab': IncomeStatementLab, 'balance-sheet-lab': BalanceSheetLab, 'cash-flow-lab': CashFlowLab,
  'line-break-lab': LineBreakLab, 'shift-finder': ShiftFinder,
  'audience-lab': AudienceLab, 'evidence-lab': EvidenceLab,
  'paragraph-builder': ParagraphBuilder, 'argument-lab': ArgumentLab, 'frame-builder': FrameBuilder,
  'transition-lab': TransitionLab, 'connotation-lab': ConnotationLab,
  'government-builder': GovernmentBuilder,
  'enzyme-lab': EnzymeLab, 'chemiosmosis-lab': ChemiosmosisLab, 'mitosis-lab': MitosisLab,
  'conditioning-lab': ConditioningLab, 'schedule-lab': ScheduleLab,
  'implicit-lab': ImplicitLab, 'inverse-lab': InverseLab, 'parametric-lab': ParametricLab, 'series-lab': SeriesLab,
  'revenue-lab': RevenueLab,
  'speech-lab': SpeechLab, 'gas-lab': GasLab, 'beer-lambert-lab': BeerLambertLab,
  'ci-lab': CILab, 'power-lab': PowerLab,
  'limit-lab': LimitLab, 'derivative-lab': DerivativeLab, 'riemann-lab': RiemannLab, 'slope-field-lab': SlopeFieldLab,
  'related-rates-lab': RelatedRatesLab, 'particle-lab': ParticleLab, 'linearization-lab': LinearizationLab,
  'signal-lab': SignalLab,
  'feedback-lab': FeedbackLab,
  'cell-cycle-lab': CellCycleLab,
  'poll-lab': PollLab,
  'economy-lab': EconomyLab,
  'externality-lab': ExternalityLab,
  'commons-lab': CommonsLab,
  'regulate-lab': RegulateLab,
  'lorenz-lab': LorenzLab,
  'trace-lab': TraceLab,
  'conic-lab': ConicLab,
  'vector-lab': VectorLab,
  'transform-lab': TransformLab,
  'markov-lab': MarkovLab,
  'freight-lab': FreightLab,
  'suffrage-lab': SuffrageLab,
  'silver-lab': SilverLab,
  'shares-lab': SharesLab,
  'collision-lab': CollisionLab,
  'impulse-lab': ImpulseLab,
  'drag-lab': DragLab,
  'loop-lab': LoopLab,
  'planet-lab': PlanetLab,
  't-lab': TLab,
  'pairs-lab': PairsLab,
  'memory-lab': MemoryLab,
  'network-lab': NetworkLab,
  'parallel-lab': ParallelLab,
  'reaction-lab': ReactionLab,
  'titration-lab': TitrationLab,
  'diffusion-lab': DiffusionLab,
  'population-lab': PopulationLab,
  'survivorship-lab': SurvivorshipLab,
  'demographic-lab': DemographicLab,
  'classic-studies-lab': ClassicStudiesLab,
  'arousal-lab': ArousalLab,
  'stress-response-lab': StressResponseLab,
  'diathesis-lab': DiathesisLab,
  'initial-rates-lab': InitialRatesLab,
  'rate-graph-lab': RateGraphLab,
  'boltzmann-lab': BoltzmannLab,
  'energy-profile-lab': EnergyProfileLab,
  'gerrymander-lab': GerrymanderLab,
  'sea-zone-lab': SeaZoneLab,
  'soil-lab': SoilLab,
  'winds-lab': WindsLab,
  'sun-angle-lab': SunAngleLab,
  'rain-shadow-lab': RainShadowLab,
  'enso-lab': EnsoLab,
  'net-area-lab': NetAreaLab,
  'average-lab': AverageLab,
  'area-between-lab': AreaBetweenLab,
  'cross-section-lab': CrossSectionLab,
  'revolve-lab': RevolveLab,
  'arc-length-lab': ArcLengthLab,
  'usub-lab': UsubLab,
  'improper-lab': ImproperLab,
  'meiosis-lab': MeiosisLab,
  'punnett-lab': PunnettLab,
  'pedigree-lab': PedigreeLab,
  'linkage-lab': LinkageLab,
  'electoral-lab': ElectoralLab,
  'third-party-lab': ThirdPartyLab,
  'territory-lab': TerritoryLab,
  'sharecrop-lab': SharecropLab,
  'world-share-lab': WorldShareLab,
  'mill-site-lab': MillSiteLab,
  'torque-lab': TorqueLab,
  'spin-lab': SpinLab,
  'work-lab': WorkLab,
  'well-lab': WellLab,
  'corr-lab': CorrLab,
  'squares-lab': SquaresLab,
  'sort-lab': SortLab,
  'list-lab': ListLab,
  'grid-lab': GridLab,
  'recursion-lab': RecursionLab,
  'bias-lab': BiasLab,
  'clue-lab': ClueLab,
  'key-lab': KeyLab,
  'calorimeter-lab': CalorimeterLab,
  'heating-lab': HeatingLab,
  'hess-lab': HessLab,
  'ring-lab': RingLab,
  'survey-lab': SurveyLab,
  'runoff-lab': RunoffLab,
  'pest-lab': PestLab,
  'irrigation-lab': IrrigationLab,
  'forces-lab': ForcesLab,
  'decision-lab': DecisionLab,
  'kpi-lab': KpiLab,
  'pay-lab': PayLab,
  'mix-lab': MixLab,
  'early-lab': EarlyLab,
  'mortgage-lab': MortgageLab,
  'insurance-lab': InsuranceLab,
  'paycheck-lab': PaycheckLab,
  'pose-lab': PoseLab,
  'span-lab': SpanLab,
  'pamphlet-lab': PamphletLab,
  'scale-forms-lab': ScaleFormsLab,
  'interval-lab': IntervalLab,
  'texture-lab': TextureLab,
  'rhythm-lab': RhythmLab,
  'scansion-lab': ScansionLab,
  'coulomb-lab': CoulombLab,
  'charging-lab': ChargingLab,
  'capacitor-lab': CapacitorLab,
  'plate-lab': PlateLab,
  'potential-lab': PotentialLab,
  'charge-sum-lab': ChargeSumLab,
  'essay-lab': EssayLab,
  'sentence-lab': SentenceLab,
  'tone-lab': ToneLab,
  'break-in-lab': BreakInLab,
  'risk-lab': RiskLab,
  'seats-lab': SeatsLab,
  'census-lab': CensusLab,
  'adas-lab': AdAsLab,
  'multiplier-lab': MultiplierLab,
  'narrator-lab': NarratorLab,
  'glancing-lab': GlancingLab,
  'impulse-area-lab': ImpulseAreaLab,
  'perspective-lab': PerspectiveLab,
  'cathedral-lab': CathedralLab,
  'coalition-lab': CoalitionLab,
  'chord-lab': ChordLab,
  'chord-ear-lab': ChordEarLab,
  'wire-lab': WireLab,
  'circuit-lab': CircuitLab,
  'voltage-loop-lab': VoltageLoopLab,
  'rc-lab': RCLab,
  'shell-lab': ShellLab,
  'spheres-lab': SpheresLab,
  'connector-lab': ConnectorLab,
  'listen-lab': ListenLab,
  'firewall-lab': FirewallLab,
  'segment-lab': SegmentLab,
  'threshold-lab': ThresholdLab,
  'freedom-lab': FreedomLab,
  'great-migration-lab': GreatMigrationLab,
  'bank-lab': BankLab,
  'interest-lab': InterestLab,
  'forex-lab': ForexLab,
  'currency-lab': CurrencyLab,
  'payments-lab': PaymentsLab,
  'reserve-lab': ReserveLab,
  'skyscraper-lab': SkyscraperLab,
  'venus-lab': VenusLab,
  'part-writing-lab': PartWritingLab,
  'cadence-lab': CadenceLab,
  'magnet-force-lab': MagnetForceLab,
  'wire-field-lab': WireFieldLab,
  'induction-lab': InductionLab,
  'word-swap-lab': WordSwapLab,
  'current-density-lab': CurrentDensityLab,
  'rc-branch-lab': RCBranchLab,
  'hexameter-lab': HexameterLab,
  'context-lab': ContextLab,
  'sunrise-lab': SunriseLab,
  'estates-lab': EstatesLab,
  'russia-lab': RussiaLab,
  'six-four-lab': SixFourLab,
  'progression-lab': ProgressionLab,
  'verdad-lab': VerdadLab,
  'plot-order-lab': PlotOrderLab,
  'pacing-lab': PacingLab,
  'testimony-lab': TestimonyLab,
  'conceit-lab': ConceitLab,
  'punctuation-lab': PunctuationLab, 'prose-punctuation-lab': ProsePunctuationLab,
  'modifier-lab': ModifierLab, 'clause-lab': ClauseLab, 'placement-lab': PlacementLab, 'style-lab': StyleLab, 'response-lab': ResponseLab, 'smog-lab': SmogLab, 'inversion-lab': InversionLab, 'clean-up-lab': CleanUpLab, 'acid-lake-lab': AcidLakeLab, 'oxygen-sag-lab': OxygenSagLab, 'lake-bloom-lab': LakeBloomLab, 'magnify-lab': MagnifyLab, 'dose-lab': DoseLab, 'ozone-lab': OzoneLab, 'greenhouse-lab': GreenhouseLab, 'arctic-lab': ArcticLab, 'coral-lab': CoralLab, 'fragment-lab': FragmentLab, 'league-vote-lab': LeagueVoteLab, 'quota-lab': QuotaLab, 'margin-lab': MarginLab, 'jobs-lab': JobsLab, 'rights-vote-lab': RightsVoteLab, 'voter-roll-lab': VoterRollLab, 'vietnam-lab': VietnamLab, 'stagflation-lab': StagflationLab, 'reagan-budget-lab': ReaganBudgetLab, 'service-economy-lab': ServiceEconomyLab, 'house-seats-lab': HouseSeatsLab, 'promises-lab': PromisesLab, 'slump-lab': SlumpLab, 'total-war-lab': TotalWarLab, 'warhead-lab': WarheadLab, 'grain-lab': GrainLab, 'independence-lab': IndependenceLab, 'lifespan-lab': LifespanLab, 'carbon-share-lab': CarbonShareLab, 'factory-lab': FactoryLab,
  'secrets-lab': SecretsLab,
  'thesis-lab': ThesisLab,
  'half-life-lab': HalfLifeLab,
  'power-plant-lab': PowerPlantLab,
  'power-day-lab': PowerDayLab,
  'trust-lab': TrustLab,
  'wheat-debt-lab': WheatDebtLab,
  'coaling-lab': CoalingLab, 'alliance-lab': AllianceLab, 'unification-lab': UnificationLab, 'fever-lab': FeverLab,
  'cotton-boom-lab': CottonBoomLab,
  'rod-lab': RodLab,
  'pulley-lab': PulleyLab,
  'snell-lab': SnellLab,
  'rough-mirror-lab': RoughMirrorLab,
  'image-lab': ImageLab,
  'votes-seats-lab': VotesSeatsLab,
  'president-rules-lab': PresidentRulesLab,
  'hash-lab': HashLab,
  'login-log-lab': LoginLogLab,
  'fork-lab': ForkLab,
  'mutation-lab': MutationLab,
  'operon-lab': OperonLab,
  'gel-lab': GelLab,
  'rolling-lab': RollingLab,
  'wave-lab': WaveLab,
  'pulse-lab': PulseLab,
  'doppler-lab': DopplerLab,
  'standing-wave-lab': StandingWaveLab,
  'slit-lab': SlitLab,
  'film-lab': FilmLab,
  'flux-lab': FluxLab,
  'lr-lab': LRLab,
  'lc-lab': LCLab,
  'development-lab': DevelopmentLab,
  'oil-budget-lab': OilBudgetLab,
  'permission-lab': PermissionLab,
  'level-lab': LevelLab,
  'input-lab': InputLab,
  'slip-lab': SlipLab,
  'flyby-lab': FlybyLab,
  'spring-lab': SpringLab,
  'pendulum-lab': PendulumLab,
  'resonance-lab': ResonanceLab,
  'atom-lab': AtomLab,
  'blackbody-lab': BlackbodyLab,
  'photo-lab': PhotoLab,
  'compton-lab': ComptonLab,
  'decay-lab': DecayLab,
  'nuclide-lab': NuclideLab,
  'skater-lab': SkaterLab,
  'orbit-lab': OrbitLab,
  'phillips-lab': PhillipsLab,
  'policy-mix-lab': PolicyMixLab,
  'national-debt-lab': NationalDebtLab,
  'biot-savart-lab': BiotSavartLab,
  'ampere-lab': AmpereLab,
  'chart-match-lab': ChartMatchLab,
  'qa-lab': QuestionLab,
  'equilibrium-lab': EquilibriumLab,
  'le-chatelier-lab': LeChatelierLab,
  'ksp-lab': KspLab,
  'city-size-lab': CitySizeLab,
  'central-place-lab': CentralPlaceLab,
  'city-model-lab': CityModelLab,
  'city-growth-lab': CityGrowthLab,
  'slope-match-lab': SlopeMatchLab,
  'voting-rights-lab': VotingRightsLab,
  'home-wealth-lab': HomeWealthLab,
  'adobe-lab': AdobeLab,
  'pump-lab': PumpLab,
  'nonchord-lab': NonchordLab,
  'motive-lab': MotiveLab,
  'harmonic-sequence-lab': HarmonicSequenceLab,
  'mvt-lab': MvtLab, 'candidates-lab': CandidatesLab, 'three-graphs-lab': ThreeGraphsLab, 'optimize-lab': OptimizeLab,
  'rational-lab': RationalLab, 'regression-lab': RegressionLab, 'distribution-lab': DistributionLab };
const MODE_ICONS = { quick: Gauge, full: BookOpen, precheck: ListChecks, adaptive: Target };
const STATUS_CHIP = {
  mastered: { label: 'Known', className: 'text-success-400 border-success-500/40' },
  shaky: { label: 'Review', className: 'text-warning-400 border-warning-500/40' },
};

/**
 * Keyed by pack and account so moving between packs (same route, new params)
 * or signing in starts fresh. Without the key React reused the component and
 * carried the previous pack's mode and answers over (packs share topic ids
 * like "1.1"). Waits for auth so progress loads for the right account.
 */
export default function StudyPack() {
  const { subject, unit } = useParams();
  const { user, loading } = useAuth();
  const slug = `${subject}/${unit}`;
  if (loading && PACKS[slug]) {
    return <div className="max-w-2xl mx-auto px-4 py-24 text-center text-content-muted" role="status">Loading {PACKS[slug].title}…</div>;
  }
  // Highlight anything in the pack to ask about it, answered in place.
  return (
    <SelectionAsk key={slug} slug={slug} subject={PACKS[slug]?.subject} unit={PACKS[slug]?.title}>
      <StudyPackView key={`${slug}:${user?.uid || ''}`} slug={slug} uid={user?.uid || null} />
    </SelectionAsk>
  );
}

function StudyPackView({ slug, uid }) {
  const entry = PACKS[slug];
  const { user } = useAuth();
  const [reporting, setReporting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [pack, setPack] = useState(null);
  const [topics, setTopics] = useState({});      // topic id -> 'mastered' | 'shaky', as of the start of this pass
  const [resume, setResume] = useState(null);    // { pass, summary } of an unfinished pass, offered on the choose screen
  const [mode, setMode] = useState(null);
  const [stage, setStage] = useState('choose');  // choose | precheck | study
  const [preIndex, setPreIndex] = useState(0);
  const [answers, setAnswers] = useState({});    // question key -> the choice text picked
  const [expanded, setExpanded] = useState({});
  const pending = useRef(null);

  useEffect(() => {
    if (!entry) return undefined;
    let live = true;
    Promise.all([entry.load(), loadPackProgress(uid, slug)]).then(([m, saved]) => {
      if (!live) return;
      setPack(m.default);
      setTopics(saved?.topics || {});
      const p = saved?.pass;
      // A finished pass isn't "where you left off": offering it sent students
      // back into a unit they'd completed.
      const finished = saved?.summary?.total > 0 && saved.summary.answered >= saved.summary.total;
      if (p && p.stage !== 'choose' && !finished && Object.keys(p.answers || {}).length) setResume({ pass: p, summary: saved.summary });
    });
    return () => { live = false; };
  }, [entry, uid, slug]);

  // A random order per visit, fixed while the page is open. Answers are saved
  // as the choice text, so a resumed pass still matches its picks.
  const [salt] = useState(() => Math.floor(randomUnit() * 4294967296));
  const shuffled = useMemo(() => {
    if (!pack) return {};
    const out = {};
    const seed = (text) => (seedFor(text) ^ salt) >>> 0;
    pack.sections.forEach((s) => {
      out[`${s.id}:pre`] = shuffleQuestion(s.precheck, seed(s.precheck.question));
      out[`${s.id}:more`] = shuffleQuestion(s.precheck, seed(s.precheck.question) + 2);
      s.checkpoints.forEach((q, i) => {
        out[`${s.id}:cp${i}`] = shuffleQuestion(q, seed(q.question));
        out[`${s.id}:retry${i}`] = shuffleQuestion(q, seed(q.question) + 1);
      });
    });
    return out;
  }, [pack, salt]);

  // Answers are saved as the choice text, so an edited pack can't turn a saved
  // pick into a different option; a pick that no longer exists counts as unanswered.
  const pickOf = useCallback((k) => {
    const i = shuffled[k] ? shuffled[k].choices.indexOf(answers[k]) : -1;
    return i >= 0 ? i : null;
  }, [shuffled, answers]);
  const results = useMemo(() => {
    const r = {};
    Object.keys(answers).forEach((k) => {
      const i = pickOf(k);
      if (i !== null) r[k] = i === shuffled[k].answer;
    });
    return r;
  }, [answers, pickOf, shuffled]);

  const liveTopics = useMemo(() => (pack ? mergeTopics(topics, topicStatus(pack, results)) : topics), [pack, topics, results]);
  const known = useMemo(() => {
    const k = {};
    pack?.sections.forEach((s) => {
      if (topics[s.id] === 'mastered' || (mode === 'precheck' && results[`${s.id}:pre`] === true)) k[s.id] = true;
    });
    return k;
  }, [pack, topics, mode, results]);
  const plan = useMemo(() => (pack && mode ? planSections(pack, mode, known) : []), [pack, mode, known]);

  // Save every change locally at once and to the account a moment later
  // (answers come in bursts). A save still pending on unmount is flushed.
  useEffect(() => {
    if (!pack || !mode) return undefined;
    const data = {
      v: 1,
      updatedAt: Date.now(),
      topics: liveTopics,
      pass: { mode, stage, preIndex, answers, expanded, base: topics },
      summary: packSummary(pack, plan, results, liveTopics),
    };
    saveLocal(uid, slug, data);
    if (!uid && Object.keys(answers).length) markGuestActive();
    pending.current = data;
    const t = setTimeout(() => { saveRemote(uid, slug, data); pending.current = null; }, 1200);
    return () => clearTimeout(t);
  }, [pack, mode, stage, preIndex, answers, expanded, topics, liveTopics, plan, results, uid, slug]);
  useEffect(() => () => { if (pending.current) saveRemote(uid, slug, pending.current); }, [uid, slug]);

  // Answers and misses go out together (services/lessonOutbox.js): after a
  // quiet minute, at 15 answers, when the tab is hidden, and on leaving the
  // unit. Anything a closed tab didn't send goes the next time Learn opens.
  const flushTimer = useRef(null);
  const flush = useCallback(() => {
    clearTimeout(flushTimer.current);
    flushOutbox(uid);
  }, [uid]);
  useEffect(() => {
    flush(); // leftovers from a tab that closed before it could send
    const onHide = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', flush);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [flush, slug]);

  if (!entry) {
    const course = COURSES.find((c) => slug.startsWith(`${c.id}/`));
    const planned = course && courseUnits(course).find((u) => u.slug === slug);
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-h2 font-bold text-content-primary">
          {planned ? `${course.subject} ${planned.title}: coming soon` : "That unit doesn't exist yet"}
        </h1>
        <p className="text-body text-content-secondary mt-2">
          We're writing these one unit at a time and checking each against the College Board course description.
        </p>
        <Button className="mt-6" onClick={() => navigate(course ? `/study/${course.id}` : '/study')}>
          {course ? `${course.subject} units` : 'Back to Learn'}
        </Button>
      </div>
    );
  }
  if (!pack) {
    return <div className="max-w-2xl mx-auto px-4 py-24 text-center text-content-muted" role="status">Loading {entry.title}…</div>;
  }

  const byId = new Map(pack.sections.map((s) => [s.id, s]));
  const preQueue = pack.sections.filter((s) => topics[s.id] !== 'mastered');

  // One answer: remember it, log it, and queue a miss for review.
  const record = (s, kind, i, q, { correct, chosen, ms }) => {
    setAnswers((a) => ({ ...a, [`${s.id}:${kind}${i ?? ''}`]: q.choices[chosen] }));
    if (!uid) return;
    const original = kind === 'pre' || kind === 'more' ? s.precheck : s.checkpoints[i];
    const row = {
      itemId: `${pack.slug}#${s.id}#${kind}${i ?? ''}`,
      subject: pack.subject,
      unit: s.title,
      source: 'lesson',
      chosen: original.choices.indexOf(q.choices[chosen]), // authored order, so distractors line up across students
      correct,
      msToAnswer: ms,
    };
    const miss = !correct && kind !== 'pre' ? {
      question: q.question,
      subject: pack.subject,
      unit: s.title,
      options: q.choices,
      correctIndex: q.answer,
      userAnswer: q.choices[chosen],
      correctAnswer: q.choices[q.answer],
      explanation: q.explanations[chosen] || q.explanations[q.answer],
    } : null;
    clearTimeout(flushTimer.current);
    if (queueAnswer(uid, row, miss) >= 15) flush();
    else flushTimer.current = setTimeout(flush, 60000);
  };

  // A new pass starts clean but keeps everything learned about each topic.
  const begin = (m) => {
    setTopics(liveTopics);
    setAnswers({});
    setExpanded({});
    setPreIndex(0);
    setResume(null);
    setMode(m);
    const toCheck = pack.sections.filter((s) => liveTopics[s.id] !== 'mastered');
    setStage(m === 'precheck' && toCheck.length ? 'precheck' : 'study');
    trackEvent('pack_start', { pack: pack.slug, mode: m });
  };
  const continuePass = () => {
    const p = resume.pass;
    setTopics(p.base || topics);
    setAnswers(p.answers || {});
    setExpanded(p.expanded || {});
    setPreIndex(p.preIndex || 0);
    setMode(p.mode);
    setStage(p.stage);
    setResume(null);
    trackEvent('pack_resume', { pack: pack.slug, mode: p.mode });
  };

  // ---- choose ----------------------------------------------------------
  if (stage === 'choose') {
    const mastered = Object.fromEntries(Object.entries(topics).filter(([, v]) => v === 'mastered').map(([id]) => [id, true]));
    // Until some topic is known the personal plan would just be "Full lessons".
    const hasHistory = Object.keys(mastered).length > 0;
    const modes = Object.keys(MODES).filter((k) => k !== 'adaptive' || hasHistory);
    if (hasHistory) modes.unshift(modes.pop()); // the personal plan goes first
    const minutes = {
      quick: planMinutes(pack, planSections(pack, 'quick')),
      full: planMinutes(pack, planSections(pack, 'full')),
      adaptive: planMinutes(pack, planSections(pack, 'adaptive', mastered)),
      precheck: null,
    };
    const shaky = pack.sections.filter((s) => topics[s.id] === 'shaky');
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* A link, not a button, so crawlers can walk back up to the class. */}
        <Link to={`/study/${slug.split('/')[0]}`}
          className="text-body-sm text-content-muted hover:text-content-primary">← {pack.subject} units</Link>
        <p className="text-label text-content-muted mt-4">{pack.subject} · Learn</p>
        <h1 className="text-h1 font-bold text-content-primary mt-1">{pack.unit}</h1>
        <p className="text-body text-content-secondary mt-3">{pack.intro}</p>
        <p className="text-body-sm text-content-muted mt-2">On the exam: {pack.examWeight}. {pack.sections.length} topics.</p>
        {!uid && (
          <p className="text-body-sm text-content-muted mt-2">
            Your progress is saved on this device. <button type="button" onClick={() => navigate('/login', { state: { from: location } })} className="underline text-primary-400">Sign in</button> to keep it on every device.
          </p>
        )}

        {resume && (
          <Card className="mt-6 p-4 border-primary-500/60 flex flex-wrap items-center justify-between gap-3">
            <span>
              <span className="block text-body font-medium text-content-primary">Pick up where you left off</span>
              <span className="block text-body-sm text-content-muted">
                {MODES[resume.pass.mode]?.label}
                {resume.summary ? ` · ${resume.summary.answered} of ${resume.summary.total} checkpoints` : ''}
              </span>
            </span>
            <Button onClick={continuePass}>Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </Card>
        )}

        <h2 className="text-h4 font-semibold text-content-primary mt-8 mb-3">{resume ? 'Or start a new pass' : 'How much time do you have?'}</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {modes.map((key) => {
            const m = MODES[key];
            const Icon = MODE_ICONS[key];
            return (
              <button key={key} type="button" onClick={() => begin(key)}
                className={`p-4 rounded-lg border bg-base-850 hover:border-primary-500 text-left transition-colors ${key === 'adaptive' ? 'border-primary-500/60' : 'border-border-strong'}`}>
                <Icon className="w-5 h-5 text-primary-400 mb-2" aria-hidden="true" />
                <span className="block text-body font-medium text-content-primary">
                  {m.label}{key === 'adaptive' && <span className="ml-2 text-caption text-primary-400">Recommended</span>}
                </span>
                <span className="block text-body-sm text-content-muted mt-1">
                  {key !== 'adaptive' ? m.hint
                    : Object.keys(mastered).length === pack.sections.length
                      ? 'You know every topic here: summaries and checkpoints to keep it fresh.'
                      : `Full lessons for the ${pack.sections.length - Object.keys(mastered).length} topics you missed or haven't done; summaries for the ${Object.keys(mastered).length} you know.`}
                </span>
                <span className="flex items-center gap-1 text-caption text-content-muted mt-2">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {minutes[key] ? `about ${minutes[key]} min` : 'depends on you'}
                </span>
              </button>
            );
          })}
        </div>
        {shaky.length > 0 && (
          <p className="text-body-sm text-content-secondary mt-4">
            To work on: {shaky.map((s) => s.title).join(', ')}.
          </p>
        )}
        {/* Each topic opens to its key idea. Besides letting a student peek
            before choosing, it is the unit's study-guide text in the page
            itself, which is what a search for "unit 1 study guide" matches. */}
        <ul className="mt-8 space-y-1.5 text-body-sm text-content-secondary">
          {pack.sections.map((s) => {
            const chip = STATUS_CHIP[topics[s.id]];
            return (
              <li key={s.id}>
                <details className="group">
                  <summary className="flex items-start gap-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-content-primary">
                    <span className="flex-1"><span className="text-content-muted">{s.id}</span> {s.title}</span>
                    {chip && <span className={`shrink-0 text-caption px-1.5 rounded border ${chip.className}`}>{chip.label}</span>}
                  </summary>
                  {s.summary && <MarkdownRenderer content={s.summary} className="mt-1 mb-3 pl-8 text-content-secondary" />}
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ---- pre-check -------------------------------------------------------
  if (stage === 'precheck') {
    // Topics already shown as known (an earlier pass) aren't checked again.
    const s = preQueue[Math.min(preIndex, preQueue.length - 1)];
    const key = `${s.id}:pre`;
    const answered = results[key] !== undefined;
    const last = preIndex >= preQueue.length - 1;
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p className="text-body-sm text-content-muted">
          Pre-check {preIndex + 1} of {preQueue.length} · {s.title}
          {preQueue.length < pack.sections.length && ` (skipping ${pack.sections.length - preQueue.length} you already know)`}
        </p>
        <PackQuestion key={key} q={shuffled[key]} answered={pickOf(key)} onAnswer={(o) => record(s, 'pre', null, shuffled[key], o)} />
        <div className="flex justify-between items-center">
          <button type="button" className="text-body-sm text-content-muted underline" onClick={() => setStage('study')}>
            Skip the rest of the pre-check
          </button>
          <Button disabled={!answered} onClick={() => (last ? setStage('study') : setPreIndex(preIndex + 1))}>
            {last ? 'Start studying' : 'Next'} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  // ---- study -----------------------------------------------------------
  const cpKeys = plan.flatMap((p) => byId.get(p.id).checkpoints.map((_, i) => `${p.id}:cp${i}`));
  const answeredCount = cpKeys.filter((k) => results[k] !== undefined).length;
  const missedKeys = cpKeys.filter((k) => results[k] === false);
  const allDone = answeredCount === cpKeys.length;
  const correctCount = cpKeys.filter((k) => results[k] === true).length;
  const knownCount = Object.keys(known).length;
  const tutorKey = courseFor(pack.subject)?.key || null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="sticky top-12 sm:top-14 z-10 -mx-4 px-4 py-2 bg-base-900/95 backdrop-blur border-b border-border-subtle mb-6">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-content-primary font-medium truncate min-w-0">{pack.unit}</span>
          <span className="text-content-muted shrink-0 whitespace-nowrap ml-3">{answeredCount} of {cpKeys.length} checkpoints</span>
        </div>
        <div className="w-full bg-base-800 rounded-full h-1 mt-1.5" aria-hidden="true">
          <div className="bg-primary-500 h-1 rounded-full transition-all" style={{ width: `${cpKeys.length ? (answeredCount / cpKeys.length) * 100 : 0}%` }} />
        </div>
      </div>

      {(mode === 'precheck' || mode === 'adaptive') && (
        <p className="text-body-sm text-content-secondary mb-6">
          {knownCount === 0
            ? 'Every topic is a full lesson this time.'
            : `You've shown you know ${knownCount} of ${pack.sections.length} topics, so ${knownCount === 1 ? 'that one is' : 'those are'} shown as a summary. Open any of them for the full lesson.`}
        </p>
      )}

      {plan.map(({ id, full }) => {
        const s = byId.get(id);
        const open = full || expanded[id];
        const missedHere = s.checkpoints.some((_, i) => results[`${id}:cp${i}`] === false);
        return (
          <section key={id} id={`topic-${id}`} className="mb-12 scroll-mt-28">
            <p className="text-label text-content-muted">Topic {s.id} · {s.minutes} min</p>
            <h2 className="text-h2 font-bold text-content-primary mt-1 mb-3">{s.title}</h2>
            {open ? (
              <>
                <MarkdownRenderer content={s.body} className="text-content-secondary" />
                {(s.blocks || []).map((b, bi) => {
                  if (b.type === 'flashcards') return <FlipCards key={bi} cards={b.cards} subject={pack.subject} deckName={`${shortSubjectName(pack.subject)} ${s.id}: ${s.title}`} />;
                  const Sim = SIMS[b.sim];
                  if (!Sim) return null;
                  // Sorts and timelines have their own "Try again".
                  const own = ['sort-buckets', 'timeline-order'].includes(b.sim);
                  return <SimFeedback key={bi} id={b.sim} thing={own ? 'activity' : 'simulation'}>{own ? <Sim {...b.props} /> : <SimFrame><Sim {...b.props} /></SimFrame>}</SimFeedback>;
                })}
              </>
            ) : (
              <>
                <MarkdownRenderer content={s.summary} className="text-content-secondary" />
                <button type="button" onClick={() => setExpanded((e) => ({ ...e, [id]: true }))}
                  className="mt-2 text-body-sm text-primary-400 hover:text-primary-500 underline">
                  Show the full lesson
                </button>
              </>
            )}
            {s.checkpoints.map((q, i) => {
              const k = `${id}:cp${i}`;
              return <PackQuestion key={k} q={shuffled[k]} label={`Checkpoint ${i + 1} of ${s.checkpoints.length}`}
                answered={pickOf(k)} onAnswer={(o) => record(s, 'cp', i, shuffled[k], o)} />;
            })}
            {missedHere && (
              <Card className="p-4 border-warning-500/60">
                <p className="text-body-sm font-semibold text-content-primary mb-1">Quick recap</p>
                <MarkdownRenderer content={s.revisit} className="text-body-sm text-content-secondary" />
                <p className="text-caption text-content-muted mt-2">The question you missed comes back at the end.</p>
              </Card>
            )}
            {/* A miss earns one more question on the same topic right away,
                unless this pass already showed it as the pre-check. */}
            {missedHere && results[`${id}:pre`] === undefined && (
              <PackQuestion key={`${id}:more`} q={shuffled[`${id}:more`]} label="One more on this topic"
                answered={pickOf(`${id}:more`)} onAnswer={(o) => record(s, 'more', null, shuffled[`${id}:more`], o)} />
            )}
          </section>
        );
      })}

      {allDone && missedKeys.length > 0 && (
        <section className="mb-10">
          <h2 className="text-h3 font-bold text-content-primary mb-1">Try these again</h2>
          <p className="text-body-sm text-content-muted mb-2">Same questions, answers reshuffled. Getting one right now is what makes it stick.</p>
          {missedKeys.map((k) => {
            const [id, cp] = k.split(':');
            const i = Number(cp.replace('cp', ''));
            const rk = `${id}:retry${i}`;
            return <PackQuestion key={rk} q={shuffled[rk]} label={`From ${byId.get(id).title}`}
              answered={pickOf(rk)} onAnswer={(o) => record(byId.get(id), 'retry', i, shuffled[rk], o)} />;
          })}
        </section>
      )}

      {allDone && (
        <Card className="p-6 text-center">
          <p className="text-h3 font-bold text-content-primary">{correctCount} of {cpKeys.length} checkpoints right</p>
          <p className="text-body-sm text-content-secondary mt-1">
            {missedKeys.length
              ? uid ? 'The ones you missed are in your review queue.' : 'Sign in to keep the ones you missed in a review queue.'
              : 'Clean sweep. Test it under exam conditions next.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {missedKeys.length > 0 && uid && (
              <Button variant="secondary" onClick={() => navigate('/review')}><RotateCcw className="w-4 h-4 mr-2" />Review</Button>
            )}
            <Button variant="secondary" onClick={() => navigate(tutorKey ? `/ai-tutors/${subjectSlug(tutorKey)}` : '/ai-tutors', {
              state: { prefill: `I just studied ${pack.subject} ${pack.unit}. Quiz me on the parts students usually get wrong.` },
            })}><Brain className="w-4 h-4 mr-2" />Ask the tutor</Button>
            <Button onClick={() => navigate('/practice-tests')}><FileQuestion className="w-4 h-4 mr-2" />Practice test</Button>
          </div>
        </Card>
      )}

      <p className="text-caption text-content-muted mt-8">
        Written against the College Board {pack.subject} Course and Exam Description
        (topics {pack.sections[0].id.split('–')[0]}–{pack.sections[pack.sections.length - 1].id.split('–').pop()}).
        Spotted a mistake? <button type="button" onClick={() => setReporting(true)} className="underline">Tell us</button>.
      </p>
      {reporting && (
        <Suspense fallback={null}>
          <FeedbackModal user={user} page={location.pathname} initialType="content" onClose={() => setReporting(false)} />
        </Suspense>
      )}
      {/* CC BY-NC-SA requires credit, a license link, a note of changes, and
          sharing the adaptation under the same license. */}
      {pack.credits?.map((c) => (
        <p key={c.url} className="text-caption text-content-muted mt-2">
          Adapted in part from <a href={c.url} className="underline" target="_blank" rel="noopener noreferrer">{c.title}</a> by {c.author},
          licensed <a href={c.licenseUrl} className="underline" target="_blank" rel="noopener noreferrer">{c.license}</a>. {c.note}{' '}
          Rewritten for the AP course description and rebuilt as Apex Scholar lessons; this pack is shared under the same license.
        </p>
      ))}
    </div>
  );
}
