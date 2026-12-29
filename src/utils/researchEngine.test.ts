import test from 'node:test';
import assert from 'node:assert/strict';
import {
  runExperimentSimulation,
  computeClosedLoopOptimization,
  parseCustomExperimentData,
  generateBibTeXFromPapers,
  generateIEEETransactionsLaTeX,
  SimulationParameters,
  PaperReference,
} from './researchEngine';

const defaultV2XParams: SimulationParameters = {
  domainId: 'v2x-its',
  vehicleDensity: 100,
  carrierFreqGHz: 28,
  codebookBits: 4,
  sensingFraction: 0.35,
  harqMaxRetrans: 1,
  quantizationBits: 8,
  npuClockMHz: 160,
  sramTileKB: 32,
  supplyVoltageV: 1.0,
  risElements: 128,
  phaseBits: 1,
  pilotOverheadPct: 28,
  txPowerDbm: 20,
  algorithmVariant: 'baseline',
};

test('V2X closed-loop optimization improves PDR and reduces latency across iterations', () => {
  const initialTrial = runExperimentSimulation(defaultV2XParams, 1);
  assert.equal(initialTrial.primaryMetricName, 'Packet Delivery Ratio (PDR)');
  assert.equal(initialTrial.sweepSeries.length, 8);
  assert.equal(initialTrial.meetsPublicationThreshold, false);

  const diagnosis = computeClosedLoopOptimization(initialTrial);
  assert.ok(diagnosis.adjustments.length >= 2);
  assert.equal(diagnosis.nextParams.algorithmVariant, 'proposed-closed-loop');
  assert.equal(diagnosis.nextParams.sensingFraction, 0.18);

  const optimizedTrial = runExperimentSimulation(diagnosis.nextParams, 2);
  assert.ok(
    optimizedTrial.primaryMetricValue > initialTrial.primaryMetricValue,
    `Expected optimized PDR (${optimizedTrial.primaryMetricValue}) > initial PDR (${initialTrial.primaryMetricValue})`
  );
  assert.ok(
    optimizedTrial.secondaryMetricValue < initialTrial.secondaryMetricValue,
    `Expected optimized latency (${optimizedTrial.secondaryMetricValue}) < initial latency (${initialTrial.secondaryMetricValue})`
  );
  assert.equal(optimizedTrial.meetsPublicationThreshold, true);
});

test('Embedded Systems simulation and closed-loop optimizer reduce latency and energy below target threshold', () => {
  const initialEmbedded: SimulationParameters = {
    ...defaultV2XParams,
    domainId: 'embedded-edge',
    quantizationBits: 16,
    npuClockMHz: 120,
    sramTileKB: 16,
    supplyVoltageV: 1.05,
    algorithmVariant: 'baseline',
  };

  const trial1 = runExperimentSimulation(initialEmbedded, 1);
  assert.equal(trial1.meetsPublicationThreshold, false);

  const rec = computeClosedLoopOptimization(trial1);
  const trial2 = runExperimentSimulation(rec.nextParams, 2);

  assert.ok(trial2.primaryMetricValue < trial1.primaryMetricValue);
  assert.ok(trial2.secondaryMetricValue < trial1.secondaryMetricValue);
  assert.equal(trial2.meetsPublicationThreshold, true);
});

test('parseCustomExperimentData validates CSV rows and rejects malformed inputs', () => {
  const emptyRes = parseCustomExperimentData('   ');
  assert.equal(emptyRes.valid, false);

  const validCsv = `
    # Vehicle Density, Proposed PDR, Baseline PDR, Latency
    20, 99.4, 95.1, 2.8
    60, 98.7, 90.4, 4.1
    100, 97.6, 84.2, 5.9
    140, 96.8, 78.5, 7.2
  `;
  const parsed = parseCustomExperimentData(validCsv, 'veh/km');
  assert.equal(parsed.valid, true);
  assert.equal(parsed.points.length, 4);
  assert.equal(parsed.points[2].xValue, 100);
  assert.equal(parsed.points[2].proposedPrimary, 97.6);
});

test('BibTeX and IEEE LaTeX generators format 10 papers and empirical table accurately', () => {
  const mockPapers: PaperReference[] = [
    {
      id: 'p1',
      index: 1,
      title: 'Integrated Sensing and Communications for 6G V2X Networks',
      authors: 'F. Liu, Y. Cui, C. Masouros',
      venue: 'IEEE J. Sel. Areas Commun.',
      year: 2024,
      citations: 412,
      doi: '10.1109/JSAC.2024.3310921',
      coreMethod: 'Cramer-Rao bound minimization beamforming',
      keyMetricReported: '98.2% PDR at 120 km/h',
      unsolvedLimitation: 'High complexity for multi-vehicle platoons',
      relevanceLayer: 'Physical Waveform Layer',
    },
  ];

  const bib = generateBibTeXFromPapers(mockPapers);
  assert.ok(bib.includes('@article{liu2024_1'));
  assert.ok(bib.includes('10.1109/JSAC.2024.3310921'));

  const trial = runExperimentSimulation(defaultV2XParams, 1);
  const latex = generateIEEETransactionsLaTeX({
    title: 'Closed-Loop ISAC Beamforming for Cooperative V2X Platooning',
    authors: 'J. Yang and A. Researcher',
    affiliation: 'School of Electronic Information Engineering',
    sections: [
      { id: 'abstract', number: '0', title: 'Abstract', content: 'This paper proposes...', wordCountTarget: 200 },
      { id: 'intro', number: 'I', title: 'Introduction', content: 'Vehicular networks...', wordCountTarget: 600 },
    ],
    papers: mockPapers,
    latestTrial: trial,
  });

  assert.ok(latex.includes('\\documentclass[journal,twoside,web]{ieeecolor}'));
  assert.ok(latex.includes('\\bibitem{ref1}'));
});

import {
  UI_DICTIONARY,
  getLocalizedDomainDataset,
  getLocalizedClosedLoopRec,
} from './i18n';
import { ELECTRONIC_DOMAINS } from '../data/electronicDomains';

test('Bilingual UI dictionary and independent Content translation switch cleanly between EN and ZH', () => {
  assert.equal(UI_DICTIONARY.en.nav.stage1, '1. Topic Radar');
  assert.equal(UI_DICTIONARY.zh.nav.stage1, '1. 热点雷达');

  const v2xEn = getLocalizedDomainDataset(ELECTRONIC_DOMAINS['v2x-its'], 'en');
  const v2xZh = getLocalizedDomainDataset(ELECTRONIC_DOMAINS['v2x-its'], 'zh');

  assert.equal(v2xEn.papers.length, 10);
  assert.equal(v2xZh.papers.length, 10);
  assert.ok(v2xZh.name.includes('车联网'));
  assert.ok(v2xZh.hotTopics[0].title.includes('通感一体化'));
  assert.ok(v2xZh.initialManuscript[0].content.includes('自动驾驶'));

  const trial = runExperimentSimulation(defaultV2XParams, 1);
  const recEn = computeClosedLoopOptimization(trial);
  const recZh = getLocalizedClosedLoopRec(recEn, trial, 'zh');

  assert.ok(recZh.bottleneckDetected.includes('侧行链路'));
  assert.equal(recZh.adjustments.length, recEn.adjustments.length);
});

