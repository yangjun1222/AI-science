/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ELECTRONIC_DOMAINS, DomainDataset } from './data/electronicDomains';
import {
  ResearchDomainId,
  HotTopic,
  PaperReference,
  ResearchFramework,
  SimulationParameters,
  TrialResult,
  ManuscriptSection,
  runExperimentSimulation,
} from './utils/researchEngine';
import {
  LanguageCode,
  UI_DICTIONARY,
  getLocalizedDomainDataset,
} from './utils/i18n';
import { exportIEEEPaperToPDF, PdfExportMetadata } from './utils/pdfExporter';
import { StageTopicRadar } from './components/StageTopicRadar';
import { StageLiteratureFramework } from './components/StageLiteratureFramework';
import { StageSimulationBlueprint } from './components/StageSimulationBlueprint';
import { StageClosedLoopLab } from './components/StageClosedLoopLab';
import { StageManuscriptStudio } from './components/StageManuscriptStudio';
import { Languages, Sparkles } from 'lucide-react';

type WorkflowStage =
  | '1-topics'
  | '2-literature'
  | '3-simulation'
  | '4-closed-loop'
  | '5-manuscript';

export default function App() {
  // Independent Interface Language (uiLang) and Content Language (contentLang)
  const [uiLang, setUiLang] = useState<LanguageCode>('en');
  const [contentLang, setContentLang] = useState<LanguageCode>('en');
  const [isTranslatingContent, setIsTranslatingContent] = useState(false);

  const [domainsState, setDomainsState] =
    useState<Record<ResearchDomainId, DomainDataset>>(ELECTRONIC_DOMAINS);
  const [selectedDomainId, setSelectedDomainId] = useState<ResearchDomainId>('v2x-its');
  const [activeStage, setActiveStage] = useState<WorkflowStage>('1-topics');

  // Localized domains map according to contentLang (which can differ from uiLang!)
  const localizedDomains = useMemo<Record<ResearchDomainId, DomainDataset>>(() => {
    return {
      'v2x-its': getLocalizedDomainDataset(domainsState['v2x-its'], contentLang),
      'embedded-edge': getLocalizedDomainDataset(domainsState['embedded-edge'], contentLang),
      '6g-ris-thz': getLocalizedDomainDataset(domainsState['6g-ris-thz'], contentLang),
    };
  }, [domainsState, contentLang]);

  const currentDomain = localizedDomains[selectedDomainId];

  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    ELECTRONIC_DOMAINS['v2x-its'].hotTopics[0].id
  );
  const [selectedDirectionId, setSelectedDirectionId] = useState<string>(
    ELECTRONIC_DOMAINS['v2x-its'].framework.proposedDirections[0].id
  );

  const selectedTopic =
    currentDomain.hotTopics.find((t) => t.id === selectedTopicId) ||
    currentDomain.hotTopics[0];
  const selectedDirection =
    currentDomain.framework.proposedDirections.find((d) => d.id === selectedDirectionId) ||
    currentDomain.framework.proposedDirections[0];

  const [simParams, setSimParams] = useState<SimulationParameters>(currentDomain.defaultParams);
  const [trialHistory, setTrialHistory] = useState<TrialResult[]>(() => [
    runExperimentSimulation(
      ELECTRONIC_DOMAINS['v2x-its'].defaultParams,
      1,
      'Iteration #1 (Open-Loop Baseline)'
    ),
  ]);
  const [activeTrial, setActiveTrial] = useState<TrialResult>(() =>
    runExperimentSimulation(
      ELECTRONIC_DOMAINS['v2x-its'].defaultParams,
      1,
      'Iteration #1 (Open-Loop Baseline)'
    )
  );

  // Manuscript Metadata & Sections
  const [customTitleByLang, setCustomTitleByLang] = useState<Record<LanguageCode, string | null>>({
    en: null,
    zh: null,
  });
  const [authors, setAuthors] = useState<string>(
    'J. Yang, Senior Member, IEEE, and L. Chen, Fellow, IEEE'
  );
  const [affiliation, setAffiliation] = useState<string>(
    'State Key Laboratory of Electronic Information & Communications Engineering'
  );
  const [journalHeader, setJournalHeader] = useState<string>(
    'IEEE Journal on Selected Areas in Communications (J-SAC), Vol. 44, No. 11, Nov. 2026'
  );
  const [customSectionsByLang, setCustomSectionsByLang] = useState<
    Record<LanguageCode, ManuscriptSection[] | null>
  >({
    en: null,
    zh: null,
  });
  const [lastPdfExport, setLastPdfExport] = useState<PdfExportMetadata | null>(null);

  const paperTitle = customTitleByLang[contentLang] ?? selectedTopic.title;
  const manuscriptSections =
    customSectionsByLang[contentLang] ?? currentDomain.initialManuscript;

  const ui = UI_DICTIONARY[uiLang];

  // Handler when switching Electronic Information sub-domains (V2X, Embedded, 6G RIS)
  const handleSelectDomain = (domainId: ResearchDomainId) => {
    const dom = getLocalizedDomainDataset(domainsState[domainId], contentLang);
    setSelectedDomainId(domainId);
    setSelectedTopicId(dom.hotTopics[0].id);
    setSelectedDirectionId(dom.framework.proposedDirections[0].id);
    setSimParams(dom.defaultParams);
    const initialTrial = runExperimentSimulation(
      dom.defaultParams,
      1,
      contentLang === 'zh' ? '迭代 #1 (开环基线)' : 'Iteration #1 (Open-Loop Baseline)'
    );
    setActiveTrial(initialTrial);
    setTrialHistory([initialTrial]);
    setCustomTitleByLang({ en: null, zh: null });
    setCustomSectionsByLang({ en: null, zh: null });
  };

  const handleSelectTopic = (topic: HotTopic) => {
    setSelectedTopicId(topic.id);
    setCustomTitleByLang({ en: null, zh: null });
  };

  const handleSwitchContentLanguage = (targetLang: LanguageCode) => {
    setContentLang(targetLang);
  };

  // On-demand AI Content Translation button (switches content language & translates any custom manuscript edits via Gemini API)
  const handleTranslateDisplayedContent = async () => {
    const targetLang: LanguageCode = contentLang === 'en' ? 'zh' : 'en';
    setIsTranslatingContent(true);
    try {
      // If user has custom edited manuscript sections in the current language, translate the abstract via Gemini endpoint or fallback to localized overlay
      const currentCustomSecs = customSectionsByLang[contentLang];
      if (currentCustomSecs) {
        const absSec = currentCustomSecs.find((s) => s.id === 'abstract');
        if (absSec) {
          const response = await fetch('/api/research/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              targetLang,
              texts: [paperTitle, absSec.content],
            }),
          });
          if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data.translations) && data.translations.length >= 2) {
              setCustomTitleByLang((prev) => ({
                ...prev,
                [targetLang]: data.translations[0],
              }));
              const targetBaseSecs = getLocalizedDomainDataset(
                domainsState[selectedDomainId],
                targetLang
              ).initialManuscript;
              setCustomSectionsByLang((prev) => ({
                ...prev,
                [targetLang]: targetBaseSecs.map((s) =>
                  s.id === 'abstract' ? { ...s, content: data.translations[1] } : s
                ),
              }));
            }
          }
        }
      }
      setContentLang(targetLang);
    } catch {
      setContentLang(targetLang);
    } finally {
      setIsTranslatingContent(false);
    }
  };

  const handleUpdateTopicsFromAI = (
    domainId: ResearchDomainId,
    synthesis: string,
    newTopics: HotTopic[]
  ) => {
    setDomainsState((prev) => ({
      ...prev,
      [domainId]: {
        ...prev[domainId],
        trendSynthesis: synthesis,
        hotTopics: newTopics,
      },
    }));
  };

  const handleUpdateLiteratureFromAI = (
    newPapers: PaperReference[],
    newFramework: ResearchFramework
  ) => {
    setDomainsState((prev) => ({
      ...prev,
      [selectedDomainId]: {
        ...prev[selectedDomainId],
        papers: newPapers,
        framework: newFramework,
      },
    }));
  };

  const handleExecuteTrial = (nextParams: SimulationParameters, customLabel?: string) => {
    const nextIteration = trialHistory.length + 1;
    const result = runExperimentSimulation(
      nextParams,
      nextIteration,
      customLabel ||
        (contentLang === 'zh'
          ? `迭代 #${nextIteration} (${nextParams.algorithmVariant})`
          : `Iteration #${nextIteration} (${nextParams.algorithmVariant})`)
    );
    setActiveTrial(result);
    setTrialHistory((prev) => [...prev, result]);
  };

  const handleApplyCustomSweepData = (points: TrialResult['sweepSeries']) => {
    const midPt = points[Math.floor(points.length / 2)] || points[0];
    const updated: TrialResult = {
      ...activeTrial,
      label:
        contentLang === 'zh'
          ? `迭代 #${activeTrial.iteration} (外部实测 CSV)`
          : `Iteration #${activeTrial.iteration} (Empirical CSV Log)`,
      primaryMetricValue: midPt.proposedPrimary,
      secondaryMetricValue: midPt.proposedSecondary,
      sweepSeries: points,
    };
    setActiveTrial(updated);
    setTrialHistory((prev) => [...prev.slice(0, -1), updated]);
  };

  const handleResetTrials = () => {
    const baseParams = currentDomain.defaultParams;
    setSimParams(baseParams);
    const initTrial = runExperimentSimulation(
      baseParams,
      1,
      contentLang === 'zh' ? '迭代 #1 (开环基线)' : 'Iteration #1 (Open-Loop Baseline)'
    );
    setActiveTrial(initTrial);
    setTrialHistory([initTrial]);
  };

  const handleUpdateSectionContent = (secId: string, newContent: string) => {
    setCustomSectionsByLang((prev) => {
      const currentList = prev[contentLang] ?? currentDomain.initialManuscript;
      return {
        ...prev,
        [contentLang]: currentList.map((s) =>
          s.id === secId ? { ...s, content: newContent } : s
        ),
      };
    });
  };

  const handleChangeTitle = (val: string) => {
    setCustomTitleByLang((prev) => ({
      ...prev,
      [contentLang]: val,
    }));
  };

  const handleExportPDF = () => {
    const meta = exportIEEEPaperToPDF({
      paperTitle,
      authors,
      affiliation,
      journalHeader,
      sections: manuscriptSections,
      papers: currentDomain.papers,
      trialHistory,
      activeTrial,
    });
    setLastPdfExport(meta);
    setActiveStage('5-manuscript');
  };

  const navItems: { id: WorkflowStage; label: string }[] = [
    { id: '1-topics', label: ui.nav.stage1 },
    { id: '2-literature', label: ui.nav.stage2 },
    { id: '3-simulation', label: ui.nav.stage3 },
    { id: '4-closed-loop', label: ui.nav.stage4 },
    { id: '5-manuscript', label: ui.nav.stage5 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveStage('1-topics');
          }}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Aetheris EIS
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Research Workflow Stages"
          className="flex items-center gap-5 overflow-x-auto text-xs sm:text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive = activeStage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveStage(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-slate-900 font-bold border-sky-600'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleExportPDF}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ui.nav.exportPdf}
          </button>
        </div>
      </header>

      {/* Active Research Context Bar + Decoupled Bilingual Switchers (UI Language vs Content Language) */}
      <div className="bg-slate-900 text-slate-200 px-6 py-2.5 border-b border-slate-800">
        <div className="max-w-[1380px] mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-3 text-xs font-mono">
          {/* Left: Active Research Thread & Telemetry */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            <div className="truncate max-w-xl">
              <span className="text-sky-400 font-semibold">{ui.ribbon.activeThread} </span>
              <span>{currentDomain.shortName}</span>
              <span className="mx-2 text-slate-500">·</span>
              <span className="text-white">{selectedTopic.title}</span>
            </div>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <div className="flex items-center gap-3 shrink-0 tabular-nums text-[11px]">
              <span>
                {ui.ribbon.papersIndexed}: {currentDomain.papers.length}/10
              </span>
              <span className="text-slate-600">·</span>
              <span>
                {ui.ribbon.closedLoopTrials}: {trialHistory.length}
              </span>
              <span className="text-slate-600">·</span>
              <span
                className={
                  activeTrial.meetsPublicationThreshold
                    ? 'text-emerald-400 font-semibold'
                    : 'text-amber-400'
                }
              >
                {activeTrial.meetsPublicationThreshold
                  ? ui.ribbon.sotaVerified
                  : ui.ribbon.optimizationActive}
              </span>
            </div>
          </div>

          {/* Right: Independent Interface Language (uiLang) & Content Language (contentLang) Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Interface Language Switcher */}
            <div
              role="group"
              aria-label="Interface Language Switcher"
              className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-md px-2 py-1"
            >
              <Languages className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="text-[11px] text-slate-300 font-sans font-medium whitespace-nowrap">
                {ui.ribbon.uiLanguageLabel}:
              </span>
              <button
                type="button"
                onClick={() => setUiLang('en')}
                aria-pressed={uiLang === 'en'}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                  uiLang === 'en'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setUiLang('zh')}
                aria-pressed={uiLang === 'zh'}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                  uiLang === 'zh'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                中文
              </button>
            </div>

            {/* Displayed Content Language Switcher (Independent of UI Language) */}
            <div
              role="group"
              aria-label="Content Language Switcher"
              className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-md px-2 py-1"
            >
              <span className="text-[11px] text-slate-300 font-sans font-medium whitespace-nowrap">
                {ui.ribbon.contentLanguageLabel}:
              </span>
              <button
                type="button"
                onClick={() => handleSwitchContentLanguage('en')}
                aria-pressed={contentLang === 'en'}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                  contentLang === 'en'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleSwitchContentLanguage('zh')}
                aria-pressed={contentLang === 'zh'}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                  contentLang === 'zh'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                中文
              </button>
            </div>

            {/* One-Click AI Content Translation Toggle */}
            <button
              type="button"
              onClick={handleTranslateDisplayedContent}
              disabled={isTranslatingContent}
              className="px-2.5 py-1 text-[11px] font-sans font-semibold bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-md flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
              title={ui.ribbon.independentHint}
            >
              <Sparkles className="w-3 h-3 text-sky-400" />
              <span>
                {isTranslatingContent ? ui.ribbon.translating : ui.ribbon.translateBtn}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-8">
        {activeStage === '1-topics' && (
          <StageTopicRadar
            domains={localizedDomains}
            selectedDomainId={selectedDomainId}
            onSelectDomain={handleSelectDomain}
            selectedTopic={selectedTopic}
            onSelectTopic={handleSelectTopic}
            onAdvanceToLiterature={() => setActiveStage('2-literature')}
            onUpdateTopicsFromAI={handleUpdateTopicsFromAI}
            uiLang={uiLang}
            contentLang={contentLang}
          />
        )}

        {activeStage === '2-literature' && (
          <StageLiteratureFramework
            domainName={currentDomain.name}
            selectedTopic={selectedTopic}
            papers={currentDomain.papers}
            framework={currentDomain.framework}
            selectedDirection={selectedDirection}
            onSelectDirection={(dir) => setSelectedDirectionId(dir.id)}
            onUpdateLiteratureFromAI={handleUpdateLiteratureFromAI}
            onAdvanceToSimulation={() => setActiveStage('3-simulation')}
            uiLang={uiLang}
            contentLang={contentLang}
          />
        )}

        {activeStage === '3-simulation' && (
          <StageSimulationBlueprint
            blueprint={currentDomain.simulationBlueprint}
            selectedDirection={selectedDirection}
            onSelectDomain={handleSelectDomain}
            onAdvanceToLab={() => setActiveStage('4-closed-loop')}
            uiLang={uiLang}
          />
        )}

        {activeStage === '4-closed-loop' && (
          <StageClosedLoopLab
            domainName={currentDomain.name}
            topicTitle={selectedTopic.title}
            params={simParams}
            onUpdateParams={setSimParams}
            activeTrial={activeTrial}
            trialHistory={trialHistory}
            onExecuteTrial={handleExecuteTrial}
            onApplyCustomSweepData={handleApplyCustomSweepData}
            onResetTrials={handleResetTrials}
            onAdvanceToManuscript={() => setActiveStage('5-manuscript')}
            uiLang={uiLang}
            contentLang={contentLang}
          />
        )}

        {activeStage === '5-manuscript' && (
          <StageManuscriptStudio
            paperTitle={paperTitle}
            onChangeTitle={handleChangeTitle}
            authors={authors}
            onChangeAuthors={setAuthors}
            affiliation={affiliation}
            onChangeAffiliation={setAffiliation}
            journalHeader={journalHeader}
            onChangeJournalHeader={setJournalHeader}
            sections={manuscriptSections}
            onUpdateSectionContent={handleUpdateSectionContent}
            papers={currentDomain.papers}
            activeTrial={activeTrial}
            trialHistory={trialHistory}
            onExportPDF={handleExportPDF}
            lastExportMeta={lastPdfExport}
            uiLang={uiLang}
            contentLang={contentLang}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500">
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>{ui.footer.tagline}</div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveStage('1-topics')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {ui.footer.link1}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setActiveStage('3-simulation')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {ui.footer.link2}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setActiveStage('5-manuscript')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {ui.footer.link3}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
