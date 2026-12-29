import React, { useState } from 'react';
import {
  SimulationBlueprint,
  ProposedDirection,
  ResearchDomainId,
} from '../utils/researchEngine';
import { LanguageCode, UI_DICTIONARY } from '../utils/i18n';
import { ArrowRight, Check, Copy, Cpu, Download, Layers, Terminal } from 'lucide-react';

interface StageSimulationBlueprintProps {
  blueprint: SimulationBlueprint;
  selectedDirection: ProposedDirection;
  onSelectDomain: (id: ResearchDomainId) => void;
  onAdvanceToLab: () => void;
  uiLang: LanguageCode;
}

export const StageSimulationBlueprint: React.FC<StageSimulationBlueprintProps> = ({
  blueprint,
  selectedDirection,
  onSelectDomain,
  onAdvanceToLab,
  uiLang,
}) => {
  const t = UI_DICTIONARY[uiLang].stage3;
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [copiedFile, setCopiedFile] = useState(false);
  const [verifiedSteps, setVerifiedSteps] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    blueprint.verificationChecklist.forEach((c) => {
      init[c.id] = true;
    });
    return init;
  });

  const activeConfig = blueprint.configFiles[activeFileIdx] || blueprint.configFiles[0];

  const handleCopyConfig = () => {
    if (!activeConfig) return;
    navigator.clipboard?.writeText(activeConfig.content);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleDownloadConfig = () => {
    if (!activeConfig) return;
    const blob = new Blob([activeConfig.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeConfig.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleStep = (id: string) => {
    setVerifiedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      {/* Header & Environment Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-1.5 max-w-xl">
            <div className="text-xs font-mono text-sky-700">
              {t.kicker}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {blueprint.environmentTitle}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {blueprint.architectureSummary}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 self-start shrink-0">
            <div
              role="group"
              aria-label="Switch Simulation Domain Blueprint"
              className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveFileIdx(0);
                  onSelectDomain('v2x-its');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  blueprint.domainId === 'v2x-its'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.v2xTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFileIdx(0);
                  onSelectDomain('embedded-edge');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  blueprint.domainId === 'embedded-edge'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.embeddedTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFileIdx(0);
                  onSelectDomain('6g-ris-thz');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  blueprint.domainId === '6g-ris-thz'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.risTab}
              </button>
            </div>

            <button
              type="button"
              onClick={onAdvanceToLab}
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.launchLabBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Active Methodological Coupling Banner */}
        <div className="mt-5 p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-slate-500">
              {t.activeMethodKicker} · {t.targetModulePrefix}: {selectedDirection.targetSimModule}
            </div>
            <div className="text-sm font-bold text-slate-900">
              {selectedDirection.title}
            </div>
            <div className="text-xs text-slate-600">{selectedDirection.methodology}</div>
          </div>
          <div className="font-mono text-xs text-sky-800 bg-white px-3 py-2 rounded border border-slate-200 shrink-0">
            {selectedDirection.mathematicalFormulation}
          </div>
        </div>

        {/* 4-Stage Co-Simulation Dataflow Pipeline */}
        <div className="pt-6 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            {t.flowHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {blueprint.coSimulationFlow.map((stepText, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between space-y-2"
              >
                <div className="text-xs font-mono font-bold text-sky-700">
                  {t.stageWord} 0{idx + 1}
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">{stepText}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Software / Hardware Stack Table & Calibration Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 cols: Simulator Toolchain Stack */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-mono text-slate-500">{t.toolchainKicker}</div>
              <h2 className="text-lg font-bold text-slate-900">
                {t.toolchainHeading}
              </h2>
            </div>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500">
                  <th className="py-2 pr-3 font-semibold">{t.colLayer}</th>
                  <th className="py-2 px-3 font-semibold">{t.colTool}</th>
                  <th className="py-2 px-3 font-semibold">{t.colRoleParams}</th>
                  <th className="py-2 pl-3 font-semibold">{t.colBasis}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {blueprint.components.map((comp, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="py-3 pr-3 font-semibold text-slate-900">
                      {comp.layer}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-bold text-sky-800">{comp.toolName}</div>
                      <div className="text-[11px] font-mono text-slate-500">{comp.version}</div>
                    </td>
                    <td className="py-3 px-3 space-y-1">
                      <div className="text-slate-700">{comp.role}</div>
                      <div className="text-[11px] font-mono text-slate-500">{comp.keyParameters}</div>
                    </td>
                    <td className="py-3 pl-3 font-mono text-[11px] text-slate-600 whitespace-nowrap">
                      {comp.paperBasis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 5 cols: Standard Calibration Parameters */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-slate-500">{t.calibrationKicker}</div>
                <h2 className="text-lg font-bold text-slate-900">
                  {t.calibrationHeading}
                </h2>
              </div>
              <Cpu className="w-4 h-4 text-slate-400" />
            </div>

            <div className="divide-y divide-slate-200">
              {blueprint.hardwareAndChannelSpecs.map((spec, i) => (
                <div key={i} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{spec.parameter}</span>
                    <span className="font-mono text-[11px] text-sky-700">{spec.sourcePaper}</span>
                  </div>
                  <div className="text-xs font-mono text-slate-600">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Environment Readiness Checklist */}
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <div className="text-xs font-bold text-slate-900">
              {t.checklistHeading}
            </div>
            {blueprint.verificationChecklist.map((chk) => {
              const checked = !!verifiedSteps[chk.id];
              return (
                <label
                  key={chk.id}
                  className="flex items-start gap-2.5 p-2.5 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(chk.id)}
                    className="mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <div className="space-y-0.5 text-xs">
                    <div className="font-semibold text-slate-800">{chk.step}</div>
                    <div className="font-mono text-[11px] text-slate-500 break-all">
                      $ {chk.commandOrCheck}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Configuration Files & Script Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-sky-400" />
            <div>
              <h2 className="text-base font-bold text-white">
                {t.configFilesHeading}
              </h2>
              <p className="text-xs text-slate-400">
                {t.configFilesSub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start">
            <button
              type="button"
              onClick={handleCopyConfig}
              className="px-3 py-1.5 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              {copiedFile ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFile ? t.copiedFileBtn : t.copyCodeBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadConfig}
              className="px-3 py-1.5 text-xs font-mono bg-sky-600 hover:bg-sky-500 text-white rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadPrefix} {activeConfig?.filename}</span>
            </button>
          </div>
        </div>

        {/* File Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {blueprint.configFiles.map((file, idx) => (
            <button
              key={file.filename}
              type="button"
              onClick={() => setActiveFileIdx(idx)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                idx === activeFileIdx
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {file.filename}
            </button>
          ))}
        </div>

        {activeConfig && (
          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400">
              {t.purposePrefix}: {activeConfig.purpose}
            </div>
            <pre className="p-4 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
              {activeConfig.content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
