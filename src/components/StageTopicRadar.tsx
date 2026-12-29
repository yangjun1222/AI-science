import React, { useState } from 'react';
import {
  ResearchDomainId,
  HotTopic,
} from '../utils/researchEngine';
import { DomainDataset } from '../data/electronicDomains';
import { LanguageCode, UI_DICTIONARY } from '../utils/i18n';
import { ArrowRight, RefreshCw, Search } from 'lucide-react';

interface StageTopicRadarProps {
  uiLang: LanguageCode;
  contentLang: LanguageCode;
  domains: Record<ResearchDomainId, DomainDataset>;
  selectedDomainId: ResearchDomainId;
  onSelectDomain: (id: ResearchDomainId) => void;
  selectedTopic: HotTopic;
  onSelectTopic: (topic: HotTopic) => void;
  onAdvanceToLiterature: () => void;
  onUpdateTopicsFromAI: (domainId: ResearchDomainId, synthesis: string, newTopics: HotTopic[]) => void;
}

export const StageTopicRadar: React.FC<StageTopicRadarProps> = ({
  uiLang,
  contentLang,
  domains,
  selectedDomainId,
  onSelectDomain,
  selectedTopic,
  onSelectTopic,
  onAdvanceToLiterature,
  onUpdateTopicsFromAI,
}) => {
  const t = UI_DICTIONARY[uiLang].stage1;
  const activeDomain = domains[selectedDomainId];
  const [customQuery, setCustomQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanSuccessMsg, setScanSuccessMsg] = useState<string | null>(null);

  const handleAIScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) {
      setScanError(t.scanEmptyError);
      return;
    }
    setScanError(null);
    setScanSuccessMsg(null);
    setIsScanning(true);

    try {
      const response = await fetch('/api/research/discover-topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domainName: activeDomain.name,
          customQuery: `${customQuery.trim()} (Respond in ${contentLang === 'zh' ? 'Simplified Chinese' : 'English'})`,
        }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Unable to reach Gemini trend synthesis service.');
      }

      if (Array.isArray(data.topics) && data.topics.length > 0) {
        const mappedTopics: HotTopic[] = data.topics.map((item: any, idx: number) => ({
          id: item.id || `ai-topic-${Date.now()}-${idx}`,
          domainId: selectedDomainId,
          title: item.title,
          category: item.category || activeDomain.shortName,
          momentumIndex: Number(item.momentumIndex) || 94,
          YoYGrowth: item.YoYGrowth || '+70% YoY in IEEE Xplore',
          summary: item.summary,
          keyKeywords: Array.isArray(item.keyKeywords) ? item.keyKeywords : ['Electronic Information', '6G/Embedded'],
          primaryBottleneck: item.primaryBottleneck || 'Resource and latency trade-off under dynamic channel loads.',
          targetVenues: Array.isArray(item.targetVenues) ? item.targetVenues : ['IEEE Transactions'],
          trendSeries: activeDomain.hotTopics[0].trendSeries,
        }));
        onUpdateTopicsFromAI(
          selectedDomainId,
          data.trendSynthesis || activeDomain.trendSynthesis,
          mappedTopics
        );
        onSelectTopic(mappedTopics[0]);
        setScanSuccessMsg(
          uiLang === 'zh'
            ? `已针对“${customQuery.trim()}”合成 ${mappedTopics.length} 个前沿研究课题。`
            : `Synthesized ${mappedTopics.length} frontier topics tailored to "${customQuery.trim()}".`
        );
      }
    } catch (err: any) {
      setScanError(
        uiLang === 'zh'
          ? `实时 AI 扫描不可用（${err.message || '未配置密钥'}），当前展示 ${activeDomain.shortName} 的 IEEE 权威基准课题库。`
          : `${err.message || 'AI scan failed.'} Using curated IEEE benchmark topics for ${activeDomain.shortName}.`
      );
    } finally {
      setIsScanning(false);
    }
  };

  const series = selectedTopic.trendSeries || activeDomain.hotTopics[0].trendSeries;
  const maxPubs = Math.max(...series.map((s) => s.publications), 100);
  const maxCites = Math.max(...series.map((s) => s.citations), 1000);

  return (
    <div className="space-y-8">
      {/* Stage Header & Sub-Domain Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-1.5 max-w-xl">
            <div className="text-xs font-mono text-sky-700 tracking-tight">
              {t.kicker} · {activeDomain.ieeeSociety}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {t.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Domain Switcher (Functional Buttons) */}
          <div
            role="group"
            aria-label="Electronic Information Sub-Domain Selector"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start shrink-0"
          >
            {(Object.keys(domains) as ResearchDomainId[]).map((domId) => {
              const dom = domains[domId];
              const isSelected = domId === selectedDomainId;
              return (
                <button
                  key={domId}
                  type="button"
                  onClick={() => onSelectDomain(domId)}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {dom.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Macro Trend Synthesis & Custom AI Topic Scanner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500">
                {t.trendSynthesisTitle} ({activeDomain.name})
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeDomain.trendSynthesis}
              </p>
            </div>

            <form onSubmit={handleAIScan} className="pt-2 space-y-2">
              <label htmlFor="custom-trend-query" className="block text-xs font-medium text-slate-700">
                {t.scannerLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="custom-trend-query"
                    type="text"
                    value={customQuery}
                    onChange={(e) => {
                      setCustomQuery(e.target.value);
                      if (scanError) setScanError(null);
                    }}
                    placeholder={t.scannerPlaceholder}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isScanning}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin text-sky-600' : ''}`} />
                  <span>{isScanning ? t.scanningBtn : t.scanBtn}</span>
                </button>
              </div>
              {scanError && (
                <p role="alert" className="text-xs text-amber-700 font-medium">
                  {scanError}
                </p>
              )}
              {scanSuccessMsg && (
                <p role="status" className="text-xs text-emerald-700 font-medium">
                  {scanSuccessMsg}
                </p>
              )}
            </form>
          </div>

          {/* 5-Year Publication & Citation Momentum Trajectory Chart */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <div className="text-xs font-semibold text-slate-900">
                  {t.chartTitle}
                </div>
                <div className="text-xs text-slate-500 truncate max-w-xs">
                  {t.activeTopicPrefix} · {selectedTopic.YoYGrowth}
                </div>
              </div>
              <div className="text-right font-mono tabular-nums shrink-0">
                <span className="text-xl font-bold text-sky-700">{selectedTopic.momentumIndex}</span>
                <span className="text-xs text-slate-500 ml-1">{t.indexSuffix}</span>
              </div>
            </div>

            <svg
              viewBox="0 0 380 135"
              className="w-full h-32 overflow-visible"
              role="img"
              aria-label="Five-year IEEE publication and citation growth trajectory"
            >
              {[0, 0.5, 1].map((step, i) => {
                const yPos = 18 + step * 88;
                return (
                  <line
                    key={i}
                    x1={32}
                    y1={yPos}
                    x2={355}
                    y2={yPos}
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                );
              })}

              {series.map((pt, idx) => {
                const x = 52 + idx * 70;
                const barH = Math.max(6, (pt.publications / maxPubs) * 84);
                const barY = 106 - barH;
                return (
                  <g key={pt.year}>
                    <rect
                      x={x - 12}
                      y={barY}
                      width={24}
                      height={barH}
                      rx={2}
                      fill="#BAE6FD"
                      stroke="#0284C7"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={barY - 4}
                      textAnchor="middle"
                      className="text-[9px] fill-slate-700 font-mono"
                    >
                      {pt.publications}
                    </text>
                    <text
                      x={x}
                      y={122}
                      textAnchor="middle"
                      className="text-[10px] fill-slate-600 font-mono"
                    >
                      {pt.year}
                    </text>
                  </g>
                );
              })}

              <polyline
                fill="none"
                stroke="#0F172A"
                strokeWidth="2"
                points={series
                  .map((pt, idx) => {
                    const x = 52 + idx * 70;
                    const y = 106 - (pt.citations / maxCites) * 82;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
              {series.map((pt, idx) => {
                const x = 52 + idx * 70;
                const y = 106 - (pt.citations / maxCites) * 82;
                return <circle key={idx} cx={x} cy={y} r={3} fill="#0F172A" />;
              })}
            </svg>

            <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-200">
              <span>{t.barsLegend}</span>
              <span>
                {t.lineLegend} ({series[series.length - 1]?.citations.toLocaleString()})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hot Research Topics Selection Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t.hotTopicsHeading} {activeDomain.name}
            </h2>
            <p className="text-xs text-slate-500">
              {t.hotTopicsSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onAdvanceToLiterature}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.retrieve10Btn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {activeDomain.hotTopics.map((topic, index) => {
            const isSelected = topic.id === selectedTopic.id;
            return (
              <div
                key={topic.id}
                onClick={() => onSelectTopic(topic)}
                className={`rounded-xl p-6 border transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-white border-sky-600 ring-2 ring-sky-600/15'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Unboxed Single-Line Metadata Kicker */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                    <span className="truncate">
                      0{index + 1} · {topic.category}
                    </span>
                    <span className="text-sky-700 font-semibold whitespace-nowrap shrink-0 tabular-nums">
                      {topic.YoYGrowth.split(' in ')[0].split(' (')[0]}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {topic.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {topic.summary}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-semibold text-slate-700">
                      {t.bottleneckLabel}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {topic.primaryBottleneck}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200 space-y-3">
                  <div className="text-[11px] text-slate-500 leading-normal">
                    <span className="font-semibold text-slate-700">{t.keywordsLabel} </span>
                    {topic.keyKeywords.join(' · ')}
                  </div>
                  <div className="text-[11px] text-slate-500 leading-normal">
                    <span className="font-semibold text-slate-700">{t.venuesLabel} </span>
                    {topic.targetVenues.join(' · ')}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTopic(topic);
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isSelected ? t.selectedTopicBtn : t.selectTopicBtn}
                    </button>

                    {isSelected && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdvanceToLiterature();
                        }}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-800 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.view10PapersBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
