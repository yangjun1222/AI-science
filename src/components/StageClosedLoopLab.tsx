import React, { useState } from 'react';
import {
  SimulationParameters,
  TrialResult,
  computeClosedLoopOptimization,
  parseCustomExperimentData,
} from '../utils/researchEngine';
import {
  LanguageCode,
  UI_DICTIONARY,
  getLocalizedClosedLoopRec,
} from '../utils/i18n';
import { ArrowRight, Play, RotateCcw, Sliders, Sparkles, Upload } from 'lucide-react';

interface StageClosedLoopLabProps {
  domainName: string;
  topicTitle: string;
  params: SimulationParameters;
  onUpdateParams: (next: SimulationParameters) => void;
  activeTrial: TrialResult;
  trialHistory: TrialResult[];
  onExecuteTrial: (nextParams: SimulationParameters, customLabel?: string) => void;
  onApplyCustomSweepData: (points: TrialResult['sweepSeries']) => void;
  onResetTrials: () => void;
  onAdvanceToManuscript: () => void;
  uiLang: LanguageCode;
  contentLang: LanguageCode;
}

export const StageClosedLoopLab: React.FC<StageClosedLoopLabProps> = ({
  domainName,
  topicTitle,
  params,
  onUpdateParams,
  activeTrial,
  trialHistory,
  onExecuteTrial,
  onApplyCustomSweepData,
  onResetTrials,
  onAdvanceToManuscript,
  uiLang,
  contentLang,
}) => {
  const t = UI_DICTIONARY[uiLang].stage4;

  const [showCsvImporter, setShowCsvImporter] = useState(false);
  const [csvInput, setCsvInput] = useState('');
  const [csvError, setCsvError] = useState<string | null>(null);
  const [csvSuccess, setCsvSuccess] = useState<string | null>(null);

  const [aiDiagLoading, setAiDiagLoading] = useState(false);
  const [aiDiagReport, setAiDiagReport] = useState<{
    rootCauseDiagnosis: string;
    recommendedHypothesis: string;
    projectedImprovement: string;
  } | null>(null);

  const rawClosedLoopRec = computeClosedLoopOptimization(activeTrial);
  const closedLoopRec = getLocalizedClosedLoopRec(rawClosedLoopRec, activeTrial, contentLang);

  const handleApplyClosedLoopAndRun = () => {
    const nextParams = closedLoopRec.nextParams;
    onUpdateParams(nextParams);
    onExecuteTrial(
      nextParams,
      contentLang === 'zh'
        ? `迭代 #${trialHistory.length + 1} (闭环参数寻优)`
        : `Iteration #${trialHistory.length + 1} (Closed-Loop Optimized)`
    );
  };

  const handleRunAIDiagnosis = async () => {
    setAiDiagLoading(true);
    try {
      const response = await fetch('/api/research/closed-loop-diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domainName,
          topicTitle,
          currentParams: params,
          trialMetrics: {
            primary: `${activeTrial.primaryMetricValue} ${activeTrial.primaryMetricUnit}`,
            secondary: `${activeTrial.secondaryMetricValue} ${activeTrial.secondaryMetricUnit}`,
            tertiary: `${activeTrial.tertiaryMetricValue} ${activeTrial.tertiaryMetricUnit}`,
          },
          iterationNumber: activeTrial.iteration,
        }),
      });
      const data = await response.json();
      if (response.ok && data.rootCauseDiagnosis) {
        setAiDiagReport({
          rootCauseDiagnosis: data.rootCauseDiagnosis,
          recommendedHypothesis: data.recommendedHypothesis,
          projectedImprovement: data.projectedImprovement,
        });
      } else {
        setAiDiagReport({
          rootCauseDiagnosis: closedLoopRec.rootCauseAnalysis,
          recommendedHypothesis: closedLoopRec.recommendedHypothesis,
          projectedImprovement: `${closedLoopRec.projectedPrimaryGain}, ${closedLoopRec.projectedSecondaryGain}`,
        });
      }
    } catch {
      setAiDiagReport({
        rootCauseDiagnosis: closedLoopRec.rootCauseAnalysis,
        recommendedHypothesis: closedLoopRec.recommendedHypothesis,
        projectedImprovement: `${closedLoopRec.projectedPrimaryGain}, ${closedLoopRec.projectedSecondaryGain}`,
      });
    } finally {
      setAiDiagLoading(false);
    }
  };

  const handleImportCsv = (e: React.FormEvent) => {
    e.preventDefault();
    setCsvError(null);
    setCsvSuccess(null);
    const unitLabel =
      params.domainId === 'v2x-its'
        ? 'veh/km'
        : params.domainId === 'embedded-edge'
          ? 'M MACs'
          : 'dB';
    const parsed = parseCustomExperimentData(csvInput, unitLabel);
    if (!parsed.valid) {
      setCsvError(parsed.error || 'Invalid CSV log format.');
      return;
    }
    onApplyCustomSweepData(parsed.points);
    setCsvSuccess(
      uiLang === 'zh'
        ? `已成功导入 ${parsed.points.length} 组外部仿真实验数据点并绘制到评估图表中。`
        : `Imported ${parsed.points.length} empirical sweep points into active evaluation chart.`
    );
  };

  // SVG Line Chart Geometry
  const sweep = activeTrial.sweepSeries;
  const allPrimValues = sweep.flatMap((d) => [
    d.proposedPrimary,
    d.heuristicPrimary,
    d.baselinePrimary,
    activeTrial.primaryTargetThreshold,
  ]);
  const minY = Math.floor(Math.min(...allPrimValues) * 0.92);
  const maxY = Math.ceil(Math.max(...allPrimValues) * 1.04);
  const ySpan = Math.max(1, maxY - minY);

  const chartW = 540;
  const chartH = 220;
  const padL = 46;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const toX = (i: number) => padL + (i / Math.max(1, sweep.length - 1)) * plotW;
  const toY = (val: number) => padT + plotH - ((val - minY) / ySpan) * plotH;

  const targetY = toY(activeTrial.primaryTargetThreshold);

  // SVG Radar Chart Geometry
  const radarAxes = activeTrial.radarAxes;
  const radarCx = 140;
  const radarCy = 115;
  const radarR = 76;

  const radarPoint = (axisIdx: number, scorePct: number) => {
    const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / radarAxes.length;
    const r = (Math.max(10, Math.min(100, scorePct)) / 100) * radarR;
    return `${radarCx + r * Math.cos(angle)},${radarCy + r * Math.sin(angle)}`;
  };

  return (
    <div className="space-y-8">
      {/* Top Stage Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="text-xs font-mono text-sky-700">
              {t.kicker}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {t.title}
            </h1>
            <p className="text-sm text-slate-600">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 self-start shrink-0">
            <button
              type="button"
              onClick={() => setShowCsvImporter(!showCsvImporter)}
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{showCsvImporter ? t.closeCsvBtn : t.importCsvBtn}</span>
            </button>

            <button
              type="button"
              onClick={onResetTrials}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetBaselineBtn}</span>
            </button>

            <button
              type="button"
              onClick={onAdvanceToManuscript}
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.draftPaperBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optional CSV Importer Panel */}
        {showCsvImporter && (
          <form onSubmit={handleImportCsv} className="mt-5 pt-5 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="csv-log-input" className="text-xs font-bold text-slate-900">
                {t.csvLabel}
              </label>
              <button
                type="button"
                onClick={() =>
                  setCsvInput(
                    `# Vehicle Density, Proposed PDR (%), Baseline PDR (%), Proposed Latency (ms)\n20, 99.6, 95.8, 2.4\n60, 99.1, 91.2, 3.8\n100, 98.5, 84.3, 5.4\n140, 97.6, 77.9, 6.9`
                  )
                }
                className="text-xs font-mono text-sky-700 hover:underline cursor-pointer"
              >
                {t.loadSampleCsvBtn}
              </button>
            </div>
            <textarea
              id="csv-log-input"
              rows={4}
              value={csvInput}
              onChange={(e) => setCsvInput(e.target.value)}
              placeholder="20, 99.6, 95.8, 2.4&#10;60, 99.1, 91.2, 3.8&#10;100, 98.5, 84.3, 5.4"
              className="w-full p-3 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600"
            />
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                {t.validatePlotBtn}
              </button>
              {csvError && <span role="alert" className="text-xs text-rose-700 font-medium">{csvError}</span>}
              {csvSuccess && <span role="status" className="text-xs text-emerald-700 font-medium">{csvSuccess}</span>}
            </div>
          </form>
        )}
      </div>

      {/* Asymmetric Split Console: Left Parameter Column + Right Telemetry & Closed-Loop Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control & Parameter Column (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-700" />
              <h2 className="text-base font-bold text-slate-900">
                {t.simParamsHeading}
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {t.iterationPrefix} #{activeTrial.iteration}
            </span>
          </div>

          {/* Domain-Specific Parameter Controls */}
          {params.domainId === 'v2x-its' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-density" className="font-semibold text-slate-700">
                    {t.vehicleDensityLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {params.vehicleDensity} veh/km
                  </span>
                </div>
                <input
                  id="param-density"
                  type="range"
                  min={20}
                  max={160}
                  step={20}
                  value={params.vehicleDensity}
                  onChange={(e) =>
                    onUpdateParams({ ...params, vehicleDensity: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-sensing" className="font-semibold text-slate-700">
                    {t.sensingRatioLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {Math.round(params.sensingFraction * 100)}%
                  </span>
                </div>
                <input
                  id="param-sensing"
                  type="range"
                  min={0.06}
                  max={0.42}
                  step={0.02}
                  value={params.sensingFraction}
                  onChange={(e) =>
                    onUpdateParams({ ...params, sensingFraction: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="param-codebook" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.codebookLabel}
                </label>
                <select
                  id="param-codebook"
                  value={params.codebookBits}
                  onChange={(e) =>
                    onUpdateParams({ ...params, codebookBits: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value={4}>4-bit Codebook (16 Sectors - Coarse)</option>
                  <option value={6}>6-bit Codebook (64 Sectors - Medium)</option>
                  <option value={8}>8-bit Hierarchical DFT (256 Beams - Optimal)</option>
                  <option value={10}>10-bit Ultra-Fine Codebook (1024 Beams)</option>
                </select>
              </div>

              <div>
                <label htmlFor="param-harq" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.harqLabel}
                </label>
                <select
                  id="param-harq"
                  value={params.harqMaxRetrans}
                  onChange={(e) =>
                    onUpdateParams({ ...params, harqMaxRetrans: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value={1}>1 Transmission (Blind Broadcast)</option>
                  <option value={2}>2 Transmissions (Bounded AoI Optimal)</option>
                  <option value={3}>3 Transmissions</option>
                  <option value={4}>4 Transmissions (High Tail Latency)</option>
                </select>
              </div>
            </div>
          )}

          {params.domainId === 'embedded-edge' && (
            <div className="space-y-4">
              <div>
                <label htmlFor="param-quant" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.quantBitsLabel}
                </label>
                <select
                  id="param-quant"
                  value={params.quantizationBits}
                  onChange={(e) =>
                    onUpdateParams({ ...params, quantizationBits: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value={16}>FP16 / INT16 Baseline (High Flash Stall)</option>
                  <option value={8}>Uniform INT8 CMSIS-NN</option>
                  <option value={4}>Hessian Mixed INT4/INT8 (Optimal EDP)</option>
                  <option value={2}>Extreme INT2 Ternary (Accuracy Drop)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-tile" className="font-semibold text-slate-700">
                    {t.sramTileLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {params.sramTileKB} KB
                  </span>
                </div>
                <input
                  id="param-tile"
                  type="range"
                  min={16}
                  max={128}
                  step={16}
                  value={params.sramTileKB}
                  onChange={(e) =>
                    onUpdateParams({ ...params, sramTileKB: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-clock" className="font-semibold text-slate-700">
                    {t.npuClockLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {params.npuClockMHz} MHz
                  </span>
                </div>
                <input
                  id="param-clock"
                  type="range"
                  min={80}
                  max={360}
                  step={40}
                  value={params.npuClockMHz}
                  onChange={(e) =>
                    onUpdateParams({ ...params, npuClockMHz: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-vdd" className="font-semibold text-slate-700">
                    {t.supplyVoltLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {params.supplyVoltageV.toFixed(2)} V
                  </span>
                </div>
                <input
                  id="param-vdd"
                  type="range"
                  min={0.68}
                  max={1.1}
                  step={0.02}
                  value={params.supplyVoltageV}
                  onChange={(e) =>
                    onUpdateParams({ ...params, supplyVoltageV: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>
          )}

          {params.domainId === '6g-ris-thz' && (
            <div className="space-y-4">
              <div>
                <label htmlFor="param-ris-elem" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.risElementsLabel}
                </label>
                <select
                  id="param-ris-elem"
                  value={params.risElements}
                  onChange={(e) =>
                    onUpdateParams({ ...params, risElements: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value={64}>64 Elements (8×8 Array)</option>
                  <option value={128}>128 Elements (16×8 Array)</option>
                  <option value={256}>256 Elements (16×16 Near-Field Optimal)</option>
                  <option value={512}>512 Elements (32×16 Array)</option>
                </select>
              </div>

              <div>
                <label htmlFor="param-phase-bits" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.phaseBitsLabel}
                </label>
                <select
                  id="param-phase-bits"
                  value={params.phaseBits}
                  onChange={(e) =>
                    onUpdateParams({ ...params, phaseBits: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                >
                  <option value={1}>1-Bit PIN Diode (0°, 180° - High Sidelobe)</option>
                  <option value={2}>2-Bit Phase Shifter (4 States)</option>
                  <option value={3}>3-Bit Varactor Codebook (8 States - Optimal)</option>
                  <option value={4}>4-Bit High-Resolution (16 States)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="param-pilot" className="font-semibold text-slate-700">
                    {t.pilotOverheadLabel}
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {params.pilotOverheadPct}%
                  </span>
                </div>
                <input
                  id="param-pilot"
                  type="range"
                  min={6}
                  max={34}
                  step={2}
                  value={params.pilotOverheadPct}
                  onChange={(e) =>
                    onUpdateParams({ ...params, pilotOverheadPct: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Shared Algorithmic Policy Selector */}
          <div>
            <label htmlFor="param-algo-variant" className="block text-xs font-semibold text-slate-700 mb-1">
              {t.algoPolicyLabel}
            </label>
            <select
              id="param-algo-variant"
              value={params.algorithmVariant}
              onChange={(e) =>
                onUpdateParams({
                  ...params,
                  algorithmVariant: e.target.value as SimulationParameters['algorithmVariant'],
                })
              }
              className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
            >
              <option value="baseline">{t.algoBaseline}</option>
              <option value="heuristic">{t.algoHeuristic}</option>
              <option value="proposed-closed-loop">{t.algoProposed}</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => onExecuteTrial(params)}
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t.executeTrialBtn}</span>
          </button>
        </div>

        {/* Right Telemetry & Closed-Loop Analysis Stage (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* 4-Column Scientific Metric Display Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-[10.5px] font-mono text-slate-500 uppercase tracking-tight leading-snug">
                {activeTrial.primaryMetricName}
              </div>
              <div className="font-mono tabular-nums">
                <span className="text-2xl font-bold text-slate-900">
                  {activeTrial.primaryMetricValue}
                </span>
                <span className="text-xs font-mono text-slate-500 ml-1">
                  {activeTrial.primaryMetricUnit}
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                {t.targetPrefix}: {activeTrial.primaryHigherIsBetter ? '≥' : '≤'}{' '}
                {activeTrial.primaryTargetThreshold} {activeTrial.primaryMetricUnit}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-[10.5px] font-mono text-slate-500 uppercase tracking-tight leading-snug">
                {activeTrial.secondaryMetricName}
              </div>
              <div className="font-mono tabular-nums">
                <span className="text-2xl font-bold text-slate-900">
                  {activeTrial.secondaryMetricValue}
                </span>
                <span className="text-xs font-mono text-slate-500 ml-1">
                  {activeTrial.secondaryMetricUnit}
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                {t.targetPrefix}: {activeTrial.secondaryHigherIsBetter ? '≥' : '≤'}{' '}
                {activeTrial.secondaryTargetThreshold} {activeTrial.secondaryMetricUnit}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-[10.5px] font-mono text-slate-500 uppercase tracking-tight leading-snug">
                {activeTrial.tertiaryMetricName}
              </div>
              <div className="font-mono tabular-nums">
                <span className="text-2xl font-bold text-slate-900">
                  {activeTrial.tertiaryMetricValue}
                </span>
                <span className="text-xs font-mono text-slate-500 ml-1">
                  {activeTrial.tertiaryMetricUnit}
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                {t.compositeScorePrefix}: {activeTrial.efficiencyScore}/100
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-slate-500 uppercase">
                {t.pubGateLabel}
              </div>
              <div
                className={`text-sm font-mono font-bold ${
                  activeTrial.meetsPublicationThreshold ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {activeTrial.meetsPublicationThreshold ? t.gatePass : t.gateTune}
              </div>
              <div className="text-[11px] text-slate-500">
                {activeTrial.meetsPublicationThreshold ? t.gatePassSub : t.gateTuneSub}
              </div>
            </div>
          </div>

          {/* Dual Scientific Visualization Row: Multi-Curve Sweep + Radar Calibration */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            {/* Multi-Curve Parameter Sweep Chart (7 cols) */}
            <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {activeTrial.primaryMetricName} {t.sweepChartSuffix}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t.sweepLegend}
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-500 shrink-0">
                  {activeTrial.label}
                </span>
              </div>

              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-52 overflow-visible"
                role="img"
                aria-label="Multi-curve experimental performance sweep chart"
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((stepRatio, idx) => {
                  const val = roundTo(maxY - stepRatio * ySpan, 1);
                  const yPos = padT + stepRatio * plotH;
                  return (
                    <g key={idx}>
                      <line
                        x1={padL}
                        y1={yPos}
                        x2={chartW - padR}
                        y2={yPos}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 6}
                        y={yPos + 3}
                        textAnchor="end"
                        className="text-[9px] font-mono fill-slate-500"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Publication Threshold Reference Line */}
                {targetY >= padT && targetY <= chartH - padB && (
                  <g>
                    <line
                      x1={padL}
                      y1={targetY}
                      x2={chartW - padR}
                      y2={targetY}
                      stroke="#059669"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={chartW - padR - 4}
                      y={targetY - 4}
                      textAnchor="end"
                      className="text-[9px] font-mono fill-emerald-700 font-semibold"
                    >
                      IEEE ({activeTrial.primaryTargetThreshold} {activeTrial.primaryMetricUnit})
                    </text>
                  </g>
                )}

                {/* Baseline Curve */}
                <polyline
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.75"
                  strokeDasharray="2 3"
                  points={sweep
                    .map((d, i) => `${toX(i)},${toY(d.baselinePrimary)}`)
                    .join(' ')}
                />

                {/* Heuristic Curve */}
                <polyline
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.75"
                  strokeDasharray="6 4"
                  points={sweep
                    .map((d, i) => `${toX(i)},${toY(d.heuristicPrimary)}`)
                    .join(' ')}
                />

                {/* Proposed Curve */}
                <polyline
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  points={sweep
                    .map((d, i) => `${toX(i)},${toY(d.proposedPrimary)}`)
                    .join(' ')}
                />

                {/* Data Points & X Axis Labels */}
                {sweep.map((d, i) => {
                  const cx = toX(i);
                  const cy = toY(d.proposedPrimary);
                  return (
                    <g key={i}>
                      <circle cx={cx} cy={cy} r={3.5} fill="#0284C7" />
                      <text
                        x={cx}
                        y={chartH - 10}
                        textAnchor="middle"
                        className="text-[9px] font-mono fill-slate-600"
                      >
                        {d.xValue}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 5-Axis Radar Parameter Calibration Chart (5 cols) */}
            <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {t.radarHeading}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.radarLegend}
                </p>
              </div>

              <svg
                viewBox="0 0 280 225"
                className="w-full h-52 overflow-visible"
                role="img"
                aria-label="Five-axis parameter calibration radar chart"
              >
                {/* Concentric Radar Rings */}
                {[0.33, 0.66, 1.0].map((lvl, idx) => (
                  <polygon
                    key={idx}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    points={radarAxes
                      .map((_, i) => radarPoint(i, lvl * 100))
                      .join(' ')}
                  />
                ))}

                {/* Radial Spokes & Labels */}
                {radarAxes.map((ax, i) => {
                  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / radarAxes.length;
                  const lx = radarCx + (radarR + 22) * Math.cos(angle);
                  const ly = radarCy + (radarR + 16) * Math.sin(angle);
                  const endPt = radarPoint(i, 100).split(',');
                  return (
                    <g key={ax.axis}>
                      <line
                        x1={radarCx}
                        y1={radarCy}
                        x2={endPt[0]}
                        y2={endPt[1]}
                        stroke="#CBD5E1"
                        strokeWidth="1"
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        className="text-[9px] font-mono fill-slate-700"
                      >
                        {ax.axis}
                      </text>
                    </g>
                  );
                })}

                {/* Baseline Polygon */}
                <polygon
                  fill="rgba(100, 116, 139, 0.14)"
                  stroke="#64748B"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  points={radarAxes.map((a, i) => radarPoint(i, a.baseline)).join(' ')}
                />

                {/* Proposed Active Polygon */}
                <polygon
                  fill="rgba(2, 132, 199, 0.22)"
                  stroke="#0284C7"
                  strokeWidth="2"
                  points={radarAxes.map((a, i) => radarPoint(i, a.proposed)).join(' ')}
                />
              </svg>
            </div>
          </div>

          {/* Closed-Loop Diagnostic & Parameter Optimization Engine */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <div className="text-xs font-mono text-sky-700">
                  {t.closedLoopKicker}
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {t.closedLoopHeading}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRunAIDiagnosis}
                  disabled={aiDiagLoading}
                  className="px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                  <span>{aiDiagLoading ? t.analyzingBtn : t.geminiDiagBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleApplyClosedLoopAndRun}
                  className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {t.applyAndRunBtnPrefix} #{trialHistory.length + 1}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <div className="text-xs font-mono text-slate-500">{t.detectedBottleneckLabel}</div>
                <div className="text-sm font-bold text-slate-900">
                  {closedLoopRec.bottleneckDetected}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {aiDiagReport ? aiDiagReport.rootCauseDiagnosis : closedLoopRec.rootCauseAnalysis}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <div className="text-xs font-mono text-slate-500">{t.hypothesisLabel}</div>
                <div className="text-sm font-bold text-sky-900">
                  {aiDiagReport ? aiDiagReport.recommendedHypothesis : closedLoopRec.recommendedHypothesis}
                </div>
                <div className="text-xs font-mono text-slate-700 pt-1">
                  {closedLoopRec.mathematicalInsight}
                </div>
                <div className="text-xs font-mono text-emerald-700 font-semibold pt-1">
                  {t.projectedDeltaPrefix}: {closedLoopRec.projectedPrimaryGain} · {closedLoopRec.projectedSecondaryGain}
                </div>
              </div>
            </div>

            {/* Parameter Adjustment Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500">
                    <th className="py-2 pr-3 font-semibold">{t.colKnob}</th>
                    <th className="py-2 px-3 font-semibold">{t.colCurrentVal}</th>
                    <th className="py-2 px-3 font-semibold">{t.colRecommendedVal}</th>
                    <th className="py-2 pl-3 font-semibold">{t.colRationale}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {closedLoopRec.adjustments.map((adj) => (
                    <tr key={String(adj.paramKey)} className="align-top">
                      <td className="py-3 pr-3 font-semibold text-slate-900 whitespace-nowrap">
                        {adj.label}
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-600 whitespace-nowrap">
                        {adj.currentDisplay}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-sky-700 whitespace-nowrap">
                        → {adj.recommendedDisplay}
                      </td>
                      <td className="py-3 pl-3 text-slate-600 leading-relaxed">
                        {adj.rationale}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Closed-Loop Iteration History Ledger */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {t.ledgerHeadingPrefix} ({trialHistory.length})
                </h3>
                <p className="text-xs text-slate-500">
                  {t.ledgerSub}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500">
                    <th className="py-2 pr-3 font-semibold">{t.iterationPrefix}</th>
                    <th className="py-2 px-3 font-semibold">{activeTrial.primaryMetricName}</th>
                    <th className="py-2 px-3 font-semibold">{activeTrial.secondaryMetricName}</th>
                    <th className="py-2 px-3 font-semibold">{activeTrial.tertiaryMetricName}</th>
                    <th className="py-2 pl-3 font-semibold">{t.colPubStatus}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs font-mono tabular-nums">
                  {trialHistory.map((tr) => (
                    <tr key={tr.iteration} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-3 font-semibold text-slate-900">
                        {tr.label}
                      </td>
                      <td className="py-2.5 px-3 text-slate-800">
                        {tr.primaryMetricValue} {tr.primaryMetricUnit}
                      </td>
                      <td className="py-2.5 px-3 text-slate-800">
                        {tr.secondaryMetricValue} {tr.secondaryMetricUnit}
                      </td>
                      <td className="py-2.5 px-3 text-slate-800">
                        {tr.tertiaryMetricValue} {tr.tertiaryMetricUnit}
                      </td>
                      <td className="py-2.5 pl-3">
                        <span
                          className={
                            tr.meetsPublicationThreshold
                              ? 'text-emerald-700 font-bold'
                              : 'text-amber-700'
                          }
                        >
                          {tr.meetsPublicationThreshold ? '● PASS (SOTA)' : '▲ SUB-OPTIMAL'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function roundTo(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}
