import {
  ResearchDomainId,
  HotTopic,
  PaperReference,
  ResearchFramework,
  SimulationBlueprint,
  ManuscriptSection,
  ClosedLoopRecommendation,
  TrialResult,
} from './researchEngine';
import { DomainDataset } from '../data/electronicDomains';

export type LanguageCode = 'en' | 'zh';

export interface UIStrings {
  nav: {
    stage1: string;
    stage2: string;
    stage3: string;
    stage4: string;
    stage5: string;
    exportPdf: string;
  };
  ribbon: {
    activeThread: string;
    papersIndexed: string;
    closedLoopTrials: string;
    sotaVerified: string;
    optimizationActive: string;
    uiLanguageLabel: string;
    contentLanguageLabel: string;
    translateBtn: string;
    translating: string;
    independentHint: string;
  };
  stage1: {
    kicker: string;
    title: string;
    subtitle: string;
    trendSynthesisTitle: string;
    scannerLabel: string;
    scannerPlaceholder: string;
    scanBtn: string;
    scanningBtn: string;
    scanEmptyError: string;
    chartTitle: string;
    activeTopicPrefix: string;
    indexSuffix: string;
    barsLegend: string;
    lineLegend: string;
    hotTopicsHeading: string;
    hotTopicsSub: string;
    retrieve10Btn: string;
    bottleneckLabel: string;
    keywordsLabel: string;
    venuesLabel: string;
    selectedTopicBtn: string;
    selectTopicBtn: string;
    view10PapersBtn: string;
  };
  stage2: {
    kicker: string;
    subtitle: string;
    resynthesizeBtn: string;
    synthesizingBtn: string;
    inspectBibBtn: string;
    hideBibBtn: string;
    configSimBtn: string;
    frameworkHeading: string;
    objectiveLabel: string;
    constraintsLabel: string;
    taxonomyHeading: string;
    tierPrefix: string;
    modulesPrefix: string;
    gapKicker: string;
    unsolvedHeading: string;
    refsPrefix: string;
    impactPrefix: string;
    methodKicker: string;
    proposedHeading: string;
    methodPrefix: string;
    activeMethodBtn: string;
    selectMethodBtn: string;
    expectedGainPrefix: string;
    targetPrefix: string;
    matrixHeadingPrefix: string;
    matrixSub: string;
    searchPlaceholder: string;
    allLayersOption: string;
    colRef: string;
    colTitleAuthors: string;
    colMethodMetric: string;
    colLimitation: string;
    citationsWord: string;
    benchmarkPrefix: string;
  };
  stage3: {
    kicker: string;
    v2xTab: string;
    embeddedTab: string;
    risTab: string;
    launchLabBtn: string;
    activeMethodKicker: string;
    targetModulePrefix: string;
    flowHeading: string;
    stageWord: string;
    toolchainKicker: string;
    toolchainHeading: string;
    colLayer: string;
    colTool: string;
    colRoleParams: string;
    colBasis: string;
    calibrationKicker: string;
    calibrationHeading: string;
    checklistHeading: string;
    configFilesHeading: string;
    configFilesSub: string;
    copyCodeBtn: string;
    copiedFileBtn: string;
    downloadPrefix: string;
    purposePrefix: string;
  };
  stage4: {
    kicker: string;
    title: string;
    subtitle: string;
    importCsvBtn: string;
    closeCsvBtn: string;
    resetBaselineBtn: string;
    draftPaperBtn: string;
    csvLabel: string;
    loadSampleCsvBtn: string;
    validatePlotBtn: string;
    simParamsHeading: string;
    iterationPrefix: string;
    vehicleDensityLabel: string;
    sensingRatioLabel: string;
    codebookLabel: string;
    harqLabel: string;
    quantBitsLabel: string;
    sramTileLabel: string;
    npuClockLabel: string;
    supplyVoltLabel: string;
    risElementsLabel: string;
    phaseBitsLabel: string;
    pilotOverheadLabel: string;
    algoPolicyLabel: string;
    algoBaseline: string;
    algoHeuristic: string;
    algoProposed: string;
    executeTrialBtn: string;
    targetPrefix: string;
    compositeScorePrefix: string;
    pubGateLabel: string;
    gatePass: string;
    gateTune: string;
    gatePassSub: string;
    gateTuneSub: string;
    sweepChartSuffix: string;
    sweepLegend: string;
    radarHeading: string;
    radarLegend: string;
    closedLoopKicker: string;
    closedLoopHeading: string;
    geminiDiagBtn: string;
    analyzingBtn: string;
    applyAndRunBtnPrefix: string;
    detectedBottleneckLabel: string;
    hypothesisLabel: string;
    projectedDeltaPrefix: string;
    colKnob: string;
    colCurrentVal: string;
    colRecommendedVal: string;
    colRationale: string;
    ledgerHeadingPrefix: string;
    ledgerSub: string;
    colPubStatus: string;
  };
  stage5: {
    kicker: string;
    title: string;
    subtitle: string;
    syncTrialBtnPrefix: string;
    syncTrialBtnSuffix: string;
    viewLatexBtn: string;
    hideLatexBtn: string;
    downloadPdfBtn: string;
    compiledBannerPrefix: string;
    pagesWord: string;
    wordsWord: string;
    citationsWord: string;
    compiledAtPrefix: string;
    metadataHeading: string;
    venueLabel: string;
    msTitleLabel: string;
    authorsLabel: string;
    affiliationLabel: string;
    selectSectionLabel: string;
    aiInstructionLabel: string;
    aiInstructionPlaceholder: string;
    refineSectionBtn: string;
    refiningBtn: string;
    previewBadge: string;
    abstractPrefix: string;
    indexTermsPrefix: string;
    table1Caption: string;
    colTrialConfig: string;
    colIeeeGate: string;
    referencesHeading: string;
  };
  footer: {
    tagline: string;
    link1: string;
    link2: string;
    link3: string;
  };
}

export const UI_DICTIONARY: Record<LanguageCode, UIStrings> = {
  en: {
    nav: {
      stage1: '1. Topic Radar',
      stage2: '2. 10 Papers & Framework',
      stage3: '3. Simulation Setup',
      stage4: '4. Closed-Loop Lab',
      stage5: '5. Manuscript & PDF',
      exportPdf: 'Export IEEE PDF',
    },
    ribbon: {
      activeThread: 'ACTIVE RESEARCH THREAD:',
      papersIndexed: 'Papers Indexed',
      closedLoopTrials: 'Closed-Loop Trials',
      sotaVerified: '● SOTA Verified',
      optimizationActive: '▲ Optimization Active',
      uiLanguageLabel: 'UI Language',
      contentLanguageLabel: 'Content Language',
      translateBtn: 'AI Translate Content',
      translating: 'Translating...',
      independentHint: 'UI & Content languages switch independently',
    },
    stage1: {
      kicker: '01. FRONTIER RESEARCH RADAR',
      title: 'Identify Hot Research Topics & Emerging Trends',
      subtitle:
        'Select an Electronic Information research domain or run a targeted AI trend scan to inspect publication velocity, primary physical bottlenecks, and high-impact IEEE/ACM problem formulations.',
      trendSynthesisTitle: '2025–2026 Domain Trend Synthesis',
      scannerLabel: 'Custom AI Frontier Topic Scanner (Optional — Query Specific Sub-Field or Technique)',
      scannerPlaceholder: 'e.g., Cooperative LiDAR V2X Platooning, RISC-V Sub-Byte NPU, THz Near-Field...',
      scanBtn: 'Scan Emerging Trends',
      scanningBtn: 'Scanning Literature...',
      scanEmptyError: 'Please enter a specific sub-topic or technical keyword to scan live research trends.',
      chartTitle: 'IEEE / ACM Publication & Citation Trajectory',
      activeTopicPrefix: 'Active Topic',
      indexSuffix: '/ 100 Index',
      barsLegend: 'Bars: Annual Papers Indexed',
      lineLegend: 'Line: Cumulative Citations',
      hotTopicsHeading: 'High-Momentum Research Topics in',
      hotTopicsSub: 'Select a research topic below to lock your problem formulation and retrieve 10 peer-reviewed papers.',
      retrieve10Btn: 'Retrieve 10 Papers & Build Framework',
      bottleneckLabel: 'Core Technical Bottleneck:',
      keywordsLabel: 'Keywords:',
      venuesLabel: 'Target Venues:',
      selectedTopicBtn: 'Selected Active Topic',
      selectTopicBtn: 'Select Topic',
      view10PapersBtn: 'View 10 Papers',
    },
    stage2: {
      kicker: '02. TEN-PAPER LITERATURE SYNTHESIS & RESEARCH FRAMEWORK',
      subtitle:
        'Systematic analysis of 10 foundational & latest papers, mathematical framework formulation, unsolved bottlenecks, and candidate methodological directions.',
      resynthesizeBtn: 'Re-Synthesize via Gemini AI',
      synthesizingBtn: 'Synthesizing 10 Papers...',
      inspectBibBtn: 'Inspect BibTeX (10 Papers)',
      hideBibBtn: 'Hide BibTeX (.bib)',
      configSimBtn: 'Configure Simulation Environment',
      frameworkHeading: 'Established Research Framework & Formal Optimization Model',
      objectiveLabel: 'OBJECTIVE FUNCTION:',
      constraintsLabel: 'OPERATIONAL CONSTRAINTS:',
      taxonomyHeading: 'Three-Tier Architectural Taxonomy',
      tierPrefix: 'Tier',
      modulesPrefix: 'Modules:',
      gapKicker: 'GAP ANALYSIS FROM [1]–[10]',
      unsolvedHeading: 'Identified Unsolved Problems',
      refsPrefix: 'Refs:',
      impactPrefix: 'Measured Bottleneck Impact:',
      methodKicker: 'ACTIONABLE METHODOLOGY SELECTION',
      proposedHeading: 'Proposed Research Directions & Methods',
      methodPrefix: 'Method',
      activeMethodBtn: 'Active Method',
      selectMethodBtn: 'Select Method',
      expectedGainPrefix: 'Expected Gain:',
      targetPrefix: 'Target:',
      matrixHeadingPrefix: '10 Retrieved Benchmark Papers',
      matrixSub:
        'Each paper is indexed [1]–[10] and linked directly to the simulation blueprint and IEEE manuscript bibliography.',
      searchPlaceholder: 'Search author, method, metric...',
      allLayersOption: 'All Architectural Layers (10)',
      colRef: 'Ref',
      colTitleAuthors: 'Paper Title, Authors & Venue',
      colMethodMetric: 'Core Methodology & Reported Benchmark',
      colLimitation: 'Identified Unsolved Limitation',
      citationsWord: 'Citations',
      benchmarkPrefix: 'Benchmark:',
    },
    stage3: {
      kicker: '03. SIMULATION & RESEARCH ENVIRONMENT ARCHITECTURE',
      v2xTab: 'V2X & Transport Stack',
      embeddedTab: 'Embedded & SoC Stack',
      risTab: '6G RIS Ray-Tracing',
      launchLabBtn: 'Launch Closed-Loop Experiment Lab',
      activeMethodKicker: 'IMPLEMENTED RESEARCH METHOD IN THIS TESTBED',
      targetModulePrefix: 'TARGET MODULE:',
      flowHeading: 'Bidirectional Co-Simulation Execution Flow',
      stageWord: 'STAGE',
      toolchainKicker: 'SIMULATION TOOLCHAIN MATRIX',
      toolchainHeading: 'Required Simulator Modules & Literature Basis',
      colLayer: 'Architectural Layer',
      colTool: 'Simulator / Tool',
      colRoleParams: 'Role & Key Parameters',
      colBasis: 'Basis',
      calibrationKicker: 'EMPIRICAL CALIBRATION TABLE',
      calibrationHeading: 'Standardized Physical & System Parameters',
      checklistHeading: 'Pre-Experiment Verification Commands',
      configFilesHeading: 'Generated Simulation Configuration Files & Closed-Loop Bridge Scripts',
      configFilesSub: 'Ready-to-run configuration files calibrated from the 10 retrieved papers.',
      copyCodeBtn: 'Copy Code',
      copiedFileBtn: 'Copied File',
      downloadPrefix: 'Download',
      purposePrefix: 'Purpose:',
    },
    stage4: {
      kicker: '04 & 05. CLOSED-LOOP EXPERIMENT EXECUTION & PARAMETER OPTIMIZATION LAB',
      title: 'Empirical Simulation & Closed-Loop Parameter Refinement',
      subtitle:
        'Execute trials, analyze physical bottlenecks, and apply closed-loop parameter updates until your experimental results surpass IEEE Transactions publication thresholds.',
      importCsvBtn: 'Import Empirical CSV Log',
      closeCsvBtn: 'Close CSV Log Importer',
      resetBaselineBtn: 'Reset to Open-Loop Baseline',
      draftPaperBtn: 'Draft IEEE Paper & Export PDF',
      csvLabel: 'Paste External Simulator Output CSV (Format: `x_value, proposed_primary, baseline_primary, proposed_secondary`)',
      loadSampleCsvBtn: 'Load Sample Simulator CSV',
      validatePlotBtn: 'Validate & Plot Empirical CSV',
      simParamsHeading: 'Simulation Parameters',
      iterationPrefix: 'Iteration',
      vehicleDensityLabel: 'Highway Vehicle Density (ρ)',
      sensingRatioLabel: 'ISAC Sensing Symbol Ratio (α)',
      codebookLabel: 'DFT Beam Codebook Resolution (B)',
      harqLabel: 'Max PSFCH HARQ Retransmissions',
      quantBitsLabel: 'Weight Quantization Bit-Width (B_w)',
      sramTileLabel: 'SRAM Ping-Pong DMA Tile Size',
      npuClockLabel: 'microNPU Clock Frequency (f_clk)',
      supplyVoltLabel: 'Core Supply Voltage (V_dd)',
      risElementsLabel: 'XL-RIS Aperture Elements (N_RIS)',
      phaseBitsLabel: 'Varactor Phase Quantization (b)',
      pilotOverheadLabel: 'Pilot Training Overhead (τ_p)',
      algoPolicyLabel: 'Control & Scheduling Algorithm Policy',
      algoBaseline: 'Open-Loop Literature Baseline',
      algoHeuristic: 'Static Heuristic Optimization',
      algoProposed: 'Proposed Closed-Loop Co-Design',
      executeTrialBtn: 'Execute Simulation Trial',
      targetPrefix: 'Target:',
      compositeScorePrefix: 'Composite Score:',
      pubGateLabel: 'PUBLICATION GATE STATUS',
      gatePass: '● Nominal — SOTA Target Met',
      gateTune: '▲ Sub-Optimal — Tune Loop',
      gatePassSub: 'Ready for IEEE PDF Compilation',
      gateTuneSub: 'Apply Closed-Loop Update below',
      sweepChartSuffix: 'vs. Sweep Variable',
      sweepLegend: 'Solid Blue: Proposed Method · Dashed Slate: Heuristic · Dotted Gray: Baseline',
      radarHeading: 'Multi-Objective Calibration Radar',
      radarLegend: 'Cyan Polygon: Active Trial · Slate Polygon: Open-Loop Baseline',
      closedLoopKicker: 'CLOSED-LOOP FEEDBACK ENGINE · REQUIREMENT (5)',
      closedLoopHeading: 'Bottleneck Diagnosis & Recommended Parameter Adjustments',
      geminiDiagBtn: 'Run Gemini Deep Diagnosis',
      analyzingBtn: 'Analyzing...',
      applyAndRunBtnPrefix: 'Apply Closed-Loop Optimization & Run Iteration',
      detectedBottleneckLabel: 'DETECTED PHYSICAL BOTTLENECK',
      hypothesisLabel: 'CLOSED-LOOP OPTIMIZATION HYPOTHESIS',
      projectedDeltaPrefix: 'Projected Delta:',
      colKnob: 'Parameter / Control Knob',
      colCurrentVal: 'Current Value',
      colRecommendedVal: 'Recommended Closed-Loop Value',
      colRationale: 'Physical & Mathematical Rationale',
      ledgerHeadingPrefix: 'Closed-Loop Experimental Trial Ledger',
      ledgerSub: 'All logged iterations are automatically embedded into Table I of your IEEE Manuscript in Stage 5.',
      colPubStatus: 'Publication Status',
    },
    stage5: {
      kicker: '06. SCIENTIFIC MANUSCRIPT STUDIO & IEEE PDF COMPILER',
      title: 'IEEE Transactions Manuscript Editor & Typeset PDF Generator',
      subtitle:
        'Edit sections, synchronize closed-loop experimental tables, inspect the live two-column IEEE typeset preview, and export the final publication-ready PDF.',
      syncTrialBtnPrefix: 'Sync Trial',
      syncTrialBtnSuffix: 'into Section IV',
      viewLatexBtn: 'View IEEEtran LaTeX',
      hideLatexBtn: 'Hide LaTeX (.tex)',
      downloadPdfBtn: 'Download Final IEEE PDF',
      compiledBannerPrefix: '● Compiled & Downloaded PDF:',
      pagesWord: 'pages',
      wordsWord: 'words',
      citationsWord: '10 IEEE Citations',
      compiledAtPrefix: 'Compiled at',
      metadataHeading: 'Manuscript Metadata & Sections',
      venueLabel: 'Target IEEE / ACM Publication Venue Header',
      msTitleLabel: 'Manuscript Title',
      authorsLabel: 'Authors',
      affiliationLabel: 'Affiliation',
      selectSectionLabel: 'Select Manuscript Section to Edit',
      aiInstructionLabel: 'AI Academic Co-Writer Instruction (Optional)',
      aiInstructionPlaceholder: 'e.g., Emphasize Cramér-Rao bound proof & cite [1], [3]...',
      refineSectionBtn: 'Refine Section',
      refiningBtn: 'Refining...',
      previewBadge: 'IEEE TRANSACTIONS PDF PREVIEW',
      abstractPrefix: 'Abstract—',
      indexTermsPrefix: 'Index Terms—',
      table1Caption: 'TABLE I: Closed-Loop Experimental Verification & Parameter Optimization Summary',
      colTrialConfig: 'Trial / Configuration',
      colIeeeGate: 'IEEE Gate',
      referencesHeading: 'References',
    },
    footer: {
      tagline: 'Aetheris EIS · Electronic Information Scientific Research & Closed-Loop Paper Workbench',
      link1: 'Topic Radar',
      link2: 'V2X & Embedded Testbeds',
      link3: 'IEEE PDF Compiler',
    },
  },

  zh: {
    nav: {
      stage1: '1. 热点雷达',
      stage2: '2. 10篇文献与框架',
      stage3: '3. 仿真环境构建',
      stage4: '4. 闭环实验与优化',
      stage5: '5. 论文手稿与PDF',
      exportPdf: '导出 IEEE PDF',
    },
    ribbon: {
      activeThread: '当前研究主线:',
      papersIndexed: '已检索文献',
      closedLoopTrials: '闭环实验轮次',
      sotaVerified: '● 已达 SOTA 发表阈值',
      optimizationActive: '▲ 待闭环参数调优',
      uiLanguageLabel: '界面语言 (UI)',
      contentLanguageLabel: '内容语言 (Content)',
      translateBtn: 'AI 翻译当前内容',
      translating: '正在翻译...',
      independentHint: '界面语言与学术内容语言支持独立自由切换',
    },
    stage1: {
      kicker: '01. 前沿科研热点雷达',
      title: '识别电子信息领域研究热点与最新趋势',
      subtitle:
        '选择电子信息细分研究方向或使用 AI 实时扫描前沿趋势，分析年度发表增长率、核心物理层/硬件瓶颈及高影响力 IEEE/ACM 科学问题。',
      trendSynthesisTitle: '2025–2026 领域宏观研究趋势综述',
      scannerLabel: '自定义 AI 前沿课题扫描器（可选 — 输入具体子方向或技术关键词）',
      scannerPlaceholder: '例如：车路协同激光雷达BEV感知、RISC-V低比特NPU、太赫兹近场波束聚焦...',
      scanBtn: '扫描最新趋势',
      scanningBtn: '正在检索前沿文献...',
      scanEmptyError: '请输入具体的研究子课题或技术关键词以扫描最新研究趋势。',
      chartTitle: 'IEEE / ACM 年度发文量与引文增长轨迹',
      activeTopicPrefix: '当前课题',
      indexSuffix: '/ 100 热度指数',
      barsLegend: '柱状图: 年度收录论文数',
      lineLegend: '折线图: 累计被引频次',
      hotTopicsHeading: '高增长潜力研究热点 —',
      hotTopicsSub: '在下方选定一个研究课题以锁定科学问题模型，并自动检索10篇核心参考文献。',
      retrieve10Btn: '检索10篇核心文献并构建研究框架',
      bottleneckLabel: '核心技术瓶颈:',
      keywordsLabel: '关键词:',
      venuesLabel: '目标顶刊/顶会:',
      selectedTopicBtn: '已选定当前课题',
      selectTopicBtn: '选定该课题',
      view10PapersBtn: '查看10篇文献',
    },
    stage2: {
      kicker: '02. 10篇核心文献综述与科学框架建立',
      subtitle:
        '系统梳理10篇代表性前沿文献，建立数学优化模型与三层架构体系，定位尚未解决的科学瓶颈并提出创新研究方法。',
      resynthesizeBtn: '通过 Gemini AI 重新生成综述',
      synthesizingBtn: '正在综合10篇文献...',
      inspectBibBtn: '查看 BibTeX 引用库 (10篇)',
      hideBibBtn: '隐藏 BibTeX (.bib)',
      configSimBtn: '配置联合仿真与实验环境',
      frameworkHeading: '确立的研究框架与形式化数学优化模型',
      objectiveLabel: '优化目标函数 (OBJECTIVE FUNCTION):',
      constraintsLabel: '系统约束条件 (OPERATIONAL CONSTRAINTS):',
      taxonomyHeading: '三层系统架构与协议分类体系',
      tierPrefix: '层级',
      modulesPrefix: '核心模块:',
      gapKicker: '基于文献 [1]–[10] 的科学问题提炼',
      unsolvedHeading: '识别出的未解决核心技术问题',
      refsPrefix: '文献依据:',
      impactPrefix: '实测瓶颈退化影响:',
      methodKicker: '可执行创新方法遴选',
      proposedHeading: '潜在研究方向与创新方法设计',
      methodPrefix: '方法',
      activeMethodBtn: '当前采用方法',
      selectMethodBtn: '采用该方法',
      expectedGainPrefix: '预期性能增益:',
      targetPrefix: '作用模块:',
      matrixHeadingPrefix: '检索到的10篇核心代表性文献',
      matrixSub: '每篇文献均按 [1]–[10] 标准编号，并与仿真参数配置表及 IEEE 论文手稿参考文献列表实时联动。',
      searchPlaceholder: '搜索作者、核心方法、指标...',
      allLayersOption: '全部架构层级 (10篇)',
      colRef: '编号',
      colTitleAuthors: '论文标题、作者与发表期刊/会议',
      colMethodMetric: '核心方法与报道基准指标',
      colLimitation: '识别出的未解决局限性',
      citationsWord: '次引用',
      benchmarkPrefix: '报道指标:',
    },
    stage3: {
      kicker: '03. 仿真与科研实验环境构建指南',
      v2xTab: 'V2X 车联网与智能交通栈',
      embeddedTab: '嵌入式与边缘 AI 硬件栈',
      risTab: '6G 超表面射线追踪栈',
      launchLabBtn: '进入闭环实验与参数调优实验室',
      activeMethodKicker: '当前测试床承载的创新研究方法',
      targetModulePrefix: '目标仿真模块:',
      flowHeading: '双向联合仿真数据流与闭环执行流程',
      stageWord: '阶段',
      toolchainKicker: '仿真工具链矩阵',
      toolchainHeading: '所需仿真器模块与文献依据',
      colLayer: '系统架构层级',
      colTool: '仿真器 / 工具名称',
      colRoleParams: '功能角色与关键配置参数',
      colBasis: '文献依据',
      calibrationKicker: '标准物理与系统校准参数表',
      calibrationHeading: '规范化硬件与信道仿真参数',
      checklistHeading: '实验前环境就绪验证指令清单',
      configFilesHeading: '自动生成的仿真配置文件与闭环桥接脚本',
      configFilesSub: '基于检索到的10篇文献校准的可直接运行配置文件。',
      copyCodeBtn: '复制代码',
      copiedFileBtn: '已复制',
      downloadPrefix: '下载',
      purposePrefix: '文件用途:',
    },
    stage4: {
      kicker: '04 & 05. 实验开展、结果分析与闭环参数调优实验室',
      title: '实证仿真执行与闭环参数迭代优化',
      subtitle:
        '开展参数扫描实验、导入外部仿真器 CSV 日志、诊断物理瓶颈并执行闭环参数调优，直至实验指标全面超越 IEEE Transactions 发表标准。',
      importCsvBtn: '导入外部实验 CSV 日志',
      closeCsvBtn: '关闭 CSV 导入面板',
      resetBaselineBtn: '重置为开环基线实验',
      draftPaperBtn: '撰写 IEEE 论文并导出 PDF',
      csvLabel: '粘贴外部仿真器输出 CSV 数据（格式：`横轴变量, 本文方法主指标, 基线方法主指标, 本文方法次指标`）',
      loadSampleCsvBtn: '加载示例仿真 CSV 数据',
      validatePlotBtn: '校验并绘制实证曲线',
      simParamsHeading: '仿真实验控制参数',
      iterationPrefix: '迭代轮次',
      vehicleDensityLabel: '高速公路车辆密度 (ρ)',
      sensingRatioLabel: 'ISAC 感知符号时隙占比 (α)',
      codebookLabel: 'DFT 波束码本量化位数 (B)',
      harqLabel: 'PSFCH 最大 HARQ 重传次数',
      quantBitsLabel: '权重量化位宽 (B_w)',
      sramTileLabel: 'SRAM 乒乓 DMA 分块大小',
      npuClockLabel: 'microNPU 阵列时钟频率 (f_clk)',
      supplyVoltLabel: '内核供电电压 (V_dd)',
      risElementsLabel: 'XL-RIS 超表面阵元数量 (N_RIS)',
      phaseBitsLabel: '变容二极管相位量化位数 (b)',
      pilotOverheadLabel: '导频训练开销占比 (τ_p)',
      algoPolicyLabel: '控制与调度算法策略',
      algoBaseline: '开环文献基线策略 (Baseline)',
      algoHeuristic: '静态启发式优化策略 (Heuristic)',
      algoProposed: '本文闭环协同优化策略 (Proposed)',
      executeTrialBtn: '运行当前仿真实验',
      targetPrefix: '发表目标阈值:',
      compositeScorePrefix: '综合效能评分:',
      pubGateLabel: '论文发表门限状态',
      gatePass: '● 达标 — 已满足 SOTA 发表阈值',
      gateTune: '▲ 未达标 — 需闭环参数调优',
      gatePassSub: '可直接进入第5阶段编译 IEEE PDF',
      gateTuneSub: '请点击下方按钮应用闭环参数修正',
      sweepChartSuffix: '随自变量扫描变化曲线',
      sweepLegend: '深蓝实线: 本文闭环方法 · 深灰虚线: 启发式方法 · 浅灰点线: 文献基线',
      radarHeading: '多目标性能校准雷达图',
      radarLegend: '青色多边形: 当前实验轮次 · 灰色多边形: 开环基线',
      closedLoopKicker: '闭环反馈优化引擎 · 对应需求 (5)',
      closedLoopHeading: '实验结果瓶颈诊断与闭环参数修正建议',
      geminiDiagBtn: '运行 Gemini AI 深度归因诊断',
      analyzingBtn: '正在分析...',
      applyAndRunBtnPrefix: '应用闭环修正参数并运行迭代',
      detectedBottleneckLabel: '识别出的物理层/系统级瓶颈',
      hypothesisLabel: '闭环优化假设与梯度方向',
      projectedDeltaPrefix: '预期指标提升:',
      colKnob: '待调优参数 / 控制旋钮',
      colCurrentVal: '当前实验值',
      colRecommendedVal: '闭环推荐修正值',
      colRationale: '物理机制与数学优化依据',
      ledgerHeadingPrefix: '闭环实验迭代历史台账',
      ledgerSub: '所有记录的实验迭代轮次均自动同步至第5阶段 IEEE 论文手稿的 Table I 中。',
      colPubStatus: '发表门限状态',
    },
    stage5: {
      kicker: '06. 科技论文手稿工作室与 IEEE PDF 编译器',
      title: 'IEEE Transactions 论文手稿编辑器与双栏排版 PDF 生成器',
      subtitle:
        '分章节编辑论文、一键将闭环实验最新数据同步至第 IV 节实验分析、实时预览双栏学术排版并导出最终 PDF 论文。',
      syncTrialBtnPrefix: '将实验轮次',
      syncTrialBtnSuffix: '数据同步至第 IV 节',
      viewLatexBtn: '查看 IEEEtran LaTeX 源码',
      hideLatexBtn: '隐藏 LaTeX (.tex)',
      downloadPdfBtn: '下载最终 IEEE PDF 论文',
      compiledBannerPrefix: '● 已成功编译并下载 PDF:',
      pagesWord: '页',
      wordsWord: '词',
      citationsWord: '含10篇 IEEE 标准引文',
      compiledAtPrefix: '编译时间:',
      metadataHeading: '论文元数据与章节编辑',
      venueLabel: '目标 IEEE / ACM 期刊页眉标识',
      msTitleLabel: '论文标题 (Manuscript Title)',
      authorsLabel: '作者列表 (Authors)',
      affiliationLabel: '作者单位 (Affiliation)',
      selectSectionLabel: '选择要编辑的论文章节',
      aiInstructionLabel: 'AI 学术润色与改写指令（可选）',
      aiInstructionPlaceholder: '例如：强化克拉美-罗界推导证明并显式引用文献 [1], [3]...',
      refineSectionBtn: 'AI 润色当前章节',
      refiningBtn: '正在润色...',
      previewBadge: 'IEEE TRANSACTIONS 双栏排版预览',
      abstractPrefix: '摘要 (Abstract)—',
      indexTermsPrefix: '关键词 (Index Terms)—',
      table1Caption: '表 I: 闭环实验验证与参数迭代优化对比汇总表',
      colTrialConfig: '实验轮次 / 参数配置',
      colIeeeGate: '发表达标',
      referencesHeading: '参考文献 (References)',
    },
    footer: {
      tagline: 'Aetheris EIS · 电子信息领域全流程闭环科研与论文撰写工作台',
      link1: '热点趋势雷达',
      link2: 'V2X与嵌入式仿真环境',
      link3: 'IEEE PDF 论文编译',
    },
  },
};

/**
 * Complete Chinese academic localization of the 3 Electronic Information domains
 * so users can view displayed research content in Chinese or English independently of UI language.
 */
interface LocalizedDomainOverlay {
  name: string;
  shortName: string;
  ieeeSociety: string;
  trendSynthesis: string;
  hotTopics: Pick<HotTopic, 'id' | 'title' | 'category' | 'YoYGrowth' | 'summary' | 'keyKeywords' | 'primaryBottleneck'>[];
  papers: Pick<PaperReference, 'id' | 'title' | 'coreMethod' | 'keyMetricReported' | 'unsolvedLimitation' | 'relevanceLayer'>[];
  framework: ResearchFramework;
  simulationBlueprint: Pick<
    SimulationBlueprint,
    'environmentTitle' | 'architectureSummary' | 'coSimulationFlow' | 'components' | 'hardwareAndChannelSpecs' | 'verificationChecklist'
  >;
  initialManuscript: ManuscriptSection[];
}

const ZH_DOMAIN_OVERLAYS: Record<ResearchDomainId, LocalizedDomainOverlay> = {
  'v2x-its': {
    name: '车联网 (V2X) 与智能交通系统',
    shortName: 'V2X 车联网与智能交通',
    ieeeSociety: 'IEEE 车载技术学会 (VTS) 与智能交通系统学会 (ITSS)',
    trendSynthesis:
      '车联网 (V2X) 与智能交通领域的研究正从传统的 5.9 GHz DSRC/C-V2X 基础安全消息广播，加速演进至毫米波/亚太赫兹通感一体化 (ISAC)、3GPP Release 18/19 NR-V2X Mode 2 侧行链路信息年龄 (AoI) 确定性调度，以及带宽受限条件下的多车鸟瞰图 (BEV) 协同感知特征压缩。',
    hotTopics: [
      {
        id: 'v2x-isac-platooning',
        title: '面向协同自动驾驶编队的毫米波通感一体化 (ISAC) 波束成形与侧行链路联合优化',
        category: 'NR-V2X 物理层与 MAC 层跨层设计',
        YoYGrowth: '+78% 年度增长 (IEEE J-SAC & TVT)',
        summary:
          '在共享的 28 GHz / 73 GHz OFDM 波形上融合单站雷达回波感知与 3GPP NR-V2X 侧行链路通信，消除专用波束训练导频开销，同时保障亚分米级 (<10 cm) 车距测量精度。',
        keyKeywords: ['毫米波通感一体化 (ISAC)', 'NR-V2X Mode 2', '克拉美-罗界 (CRB)', '自动驾驶车辆编队'],
        primaryBottleneck:
          '当车流密度超过 80 veh/km 且存在高多普勒频移 (v > 110 km/h) 时，半双工侧行链路分组碰撞与窄波束指向失配导致投递率断崖式下降。',
      },
      {
        id: 'v2x-aoi-sidelink',
        title: '3GPP NR-V2X 侧行链路中面向峰值信息年龄 (Peak AoI) 最小化的分布式资源分配',
        category: 'MAC 层资源调度与排队论',
        YoYGrowth: '+61% 年度增长 (IEEE TITS)',
        summary:
          '以多智能体深度强化学习与随机网络演算替代传统半持续调度 (SPS)，为高速合流场景下的安全关键控制消息提供 99.9% 分位信息新鲜度界限。',
        keyKeywords: ['峰值信息年龄 (PAoI)', '半持续调度 (SPS)', 'NR-V2X 侧行链路', '多智能体强化学习'],
        primaryBottleneck:
          '高密度城市交叉口与多车道编队中，非协调感知窗口与隐藏终端干扰引发持续性资源预留冲突。',
      },
      {
        id: 'v2x-coop-bev',
        title: '面向盲区协同感知的信道自适应稀疏激光雷达-视觉 BEV 特征压缩传输',
        category: '边缘赋能车路协同感知',
        YoYGrowth: '+84% 年度增长 (CVPR & IEEE TITS)',
        summary:
          '联合优化中间层神经网络特征量化与 V2V 子信道资源块分配，使存在大车遮挡的自动驾驶车辆能够在丢包无线信道下高精度重构三维目标检测框。',
        keyKeywords: ['协同 BEV 融合', '语义车联网通信', '空间置信度图', '信源信道联合编码'],
        primaryBottleneck:
          '原始中间层 BEV 特征张量需占用 >45 Mbps/车带宽，极易使 20 MHz C-V2X 信道饱和并引入 >35 ms 同步时延。',
      },
    ],
    papers: [
      {
        id: 'v2x-p1',
        title: '6G 车载网络中的通感一体化：基础理论、挑战与预测性波束成形 (Integrated Sensing and Communications for 6G Vehicular Networks)',
        coreMethod: '利用雷达回波时延与多普勒测量构建扩展卡尔曼滤波 (EKF) 运动状态预测，免除专用波束训练导频。',
        keyMetricReported: '在 100 km/h 车速下实现 97.4% 波束对准概率，导频开销降低 15%。',
        unsolvedLimitation: '假设单车道匀速/简单运动轨迹；在多车编队换道及大型货车非视距 (NLOS) 遮挡下性能急剧退化。',
        relevanceLayer: '物理层波形与波束跟踪层',
      },
      {
        id: 'v2x-p2',
        title: '3GPP NR-V2X 侧行链路综述：Mode 2 分布式调度、HARQ 反馈与拥塞控制 (Tutorial on 3GPP NR-V2X Sidelink)',
        coreMethod: '建立基于感知的半持续调度 (SB-SPS) 与 PSFCH 物理侧行反馈信道的系统级随机几何与时隙分析模型。',
        keyMetricReported: '揭示了 ρ > 90 veh/km 时由半双工盲区与预留冲突引发的分组投递率 (PDR) 断崖现象。',
        unsolvedLimitation: '未将物理层毫米波定向波束成形增益及雷达感知先验信息融入 MAC 层资源选择窗口。',
        relevanceLayer: 'MAC 层侧行链路资源分配层',
      },
      {
        id: 'v2x-p3',
        title: '双功能雷达通信 MIMO V2X 系统的克拉美-罗界优化 (Cramér-Rao Bound Optimization for DFRC MIMO V2X)',
        coreMethod: '采用半正定松弛 (SDR) 与分式规划，在满足通信 SINR 门限约束下最小化目标测距/测角克拉美-罗下界 (CRB)。',
        keyMetricReported: '在 28 GHz 频段、200 MHz 带宽下实现 6.8 cm 测距均方根误差 (RMSE)。',
        unsolvedLimitation: '内点法 SDR 求解单帧耗时约 140 ms，无法满足 NR-V2X 毫秒级实时时隙预算。',
        relevanceLayer: '物理层波形与波束跟踪层',
      },
      {
        id: 'v2x-p4',
        title: '相关衰落信道下自动驾驶车辆编队峰值信息年龄最小化 (Peak AoI Minimization in Autonomous Vehicular Platoons)',
        coreMethod: '结合鞅论随机队列上界与李雅普诺夫漂移加惩罚 (Lyapunov Drift-Plus-Penalty) 功率及资源块联合控制。',
        keyMetricReported: '将 12 车编队的 99% 分位峰值 AoI 从 24.5 ms 降低至 9.8 ms。',
        unsolvedLimitation: '假设所有编队跟随车具备理想的全局瞬时信道状态信息 (CSI)，忽略了通感时隙划分开销。',
        relevanceLayer: 'MAC 层侧行链路资源分配层',
      },
      {
        id: 'v2x-p5',
        title: '面向多制式 5G NR-V2X 与 IEEE 802.11bd 协同驾驶的 Simu5G-Veins 联合仿真框架',
        coreMethod: '通过 TraCI 接口将 OMNeT++ 离散事件网络协议栈与 SUMO 微观交通流动力学模型进行双向实时耦合。',
        keyMetricReported: '在 3GPP 37.885 城市/高速信道下验证了 200 辆车的端到端 CAM/CPM 消息时延分布。',
        unsolvedLimitation: '默认物理层采用静态误块率 (BLER) 查表，缺乏闭环 ISAC 波束自适应更新机制。',
        relevanceLayer: '联合仿真与实验评估层',
      },
      {
        id: 'v2x-p6',
        title: '毫米波车载通感一体化中波束宽度与感知时长联合自适应的深度强化学习方法',
        coreMethod: '利用近端策略优化 (PPO) 根据车辆运动学周期动态调整 DFT 码本层级与感知符号占比 α。',
        keyMetricReported: '相比静态 802.11ad 穷举波束扫描提升 19.4% 频谱效率。',
        unsolvedLimitation: '在车流密度突变时策略收敛缓慢，且缺乏安全关键 HARQ 尾部时延保障。',
        relevanceLayer: '闭环控制与参数优化层',
      },
      {
        id: 'v2x-p7',
        title: 'Where2Comm：基于空间置信度图的通信高效车路协同感知框架',
        coreMethod: '仅在自车感知遮挡不确定性较高的区域传输空间稀疏非零 BEV 特征张量。',
        keyMetricReported: '将 V2V 传输数据量压缩 64 倍，同时在 OPV2V 数据集上保持 86.2% 3D 检测精度。',
        unsolvedLimitation: '将无线 V2X 链路视为理想无差错管道；突发丢包会导致空间注意力掩码严重失真。',
        relevanceLayer: '协同感知与应用层',
      },
      {
        id: 'v2x-p8',
        title: '28 GHz 与 73 GHz 毫米波 V2V 信道测量与非平稳几何随机建模',
        coreMethod: '构建包含动态散射体生灭过程与双移动多普勒扩展的三维非平稳几何随机信道模型 (GBSM)。',
        keyMetricReported: '量化了高速编队中 73 GHz 频段相干时间 (<0.45 ms) 与多径时延扩展特性。',
        unsolvedLimitation: '未给出适用于亚毫秒级嵌入式基带 DSP 执行的闭式波束预测器。',
        relevanceLayer: '物理层波形与波束跟踪层',
      },
      {
        id: 'v2x-p9',
        title: '高密度车辆编队下 IEEE 802.11bd 与 5G NR-V2X Mode 2 的解析与实验对比',
        coreMethod: '对比分析马尔可夫链 CSMA/CA 竞争模型与基于感知窗口的 SPS 资源预留及中导码多普勒跟踪。',
        keyMetricReported: '证明 NR-V2X 在低密度下具 4.2 dB 信噪比优势，但在 >120 veh/km 时出现 SPS 周期碰撞簇。',
        unsolvedLimitation: '仅评估了 5.9 GHz 全向天线载波，未量化毫米波定向 ISAC 下的空间复用增益。',
        relevanceLayer: 'MAC 层侧行链路资源分配层',
      },
      {
        id: 'v2x-p10',
        title: '智能网联汽车编队的闭环队列稳定性与无线控制协同设计 (Closed-Loop String Stability Co-Design)',
        coreMethod: '设计显式包含随机 V2V 通信时延与丢包率上界的 H∞ 分布式车辆编队纵向控制器。',
        keyMetricReported: '严格证明当 99% 分位时延 ≤ 8.5 ms 且 PDR ≥ 96.5% 时，可保障 6.5 m 极小车距下的 L2 队列渐近稳定。',
        unsolvedLimitation: '将无线通信时延分布视为静态外生扰动，未能主动闭环调优物理层与 MAC 层参数。',
        relevanceLayer: '闭环控制与参数优化层',
      },
    ],
    framework: {
      systemModelSummary:
        '考虑由 K 辆智能网联自动驾驶汽车 (CAV) 组成的多车道高速公路编队，工作于共享的 28 GHz NR-V2X Mode 2 侧行链路信道，每辆车配备双功能通感一体化 (ISAC) 收发机。每个时隙 T_slot 划分为占比 α ∈ (0, 1) 的雷达回波感知/波束对准阶段与占比 (1 - α) 的协同感知消息传输阶段。',
      objectiveEquation:
        'min_{α, W_k, R_k}  (1/K) ∑_{k=1}^K [ ω_1 · PeakAoI_k(α, R_k) + ω_2 · CRB_range(α, W_k) ]',
      constraintsEquation:
        's.t.  PDR_k(α, W_k, R_k) ≥ 96.5%,   Pr(Latency_k > 8.5 ms) ≤ 10^{-2},   ||W_k||_F^2 ≤ P_max',
      architecturalLayers: [
        {
          layerName: '第 1 层：双功能毫米波 ISAC 物理收发与波束跟踪层',
          role: '在共享 OFDM 波形上执行单站雷达目标测距/测速与 B 比特分层 DFT 定向波束赋形。',
          keyProtocolsOrModules: '28 GHz OFDM 波形、EKF 运动学波束跟踪器 [1]、克拉美-罗下界优化器 [3]',
          mathematicalCoupling: '决定链路信干噪比 SINR_k(W_k) 与雷达测距估计方差 σ²_r(α)。',
        },
        {
          layerName: '第 2 层：面向 AoI 保障的 NR-V2X Mode 2 侧行链路 MAC 层',
          role: '利用雷达感知的邻车运动学先验剔除潜在波束交叠冲突资源块，消除半双工 SPS 预留碰撞。',
          keyProtocolsOrModules: '3GPP Rel-18 侧行链路 SB-SPS [2]、Lyapunov AoI 队列控制器 [4]、HARQ-PSFCH 重传管理器',
          mathematicalCoupling: '将物理层 SINR 与资源块碰撞概率映射为分组投递率 (PDR) 与 99% 分位尾部时延。',
        },
        {
          layerName: '第 3 层：闭环编队队列稳定性与协同感知应用层',
          role: '根据实测 PDR/AoI 遥测反馈在闭环中动态调优感知占比 α 与码本分辨率 B，严格保障编队队列稳定。',
          keyProtocolsOrModules: 'PPO 闭环参数调优器 [6]、稀疏 BEV 特征压缩器 [7]、H∞ 编队纵向控制器 [10]',
          mathematicalCoupling: '当满足 PDR ≥ 96.5% 且 Latency ≤ 8.5 ms 时确保传递函数范数 ||G_k(jω)||_∞ ≤ 1。',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: '高动态场景下感知-通信时隙划分比 (α) 的非线性折中瓶颈',
          rootCause:
            '增大感知时隙占比 α 可降低雷达测距 CRB [3]，但会挤压 NR-V2X 有效载荷符号，在车流密度 ρ > 80 veh/km 时引发排队时延激增与丢包 [2, 4]。',
          evidencePaperRefs: '[1], [3], [4]',
          severityMetric: '当 α > 0.30 时导致 PDR 下降达 14.2%',
        },
        {
          code: 'UP-02',
          title: '密集编队下半双工侧行链路资源预留持续碰撞',
          rootCause:
            '标准 3GPP Mode 2 半持续调度 (SPS) 依赖全向历史能量感知，在毫米波定向窄波束引入隐藏终端时失效 [2, 9]。',
          evidencePaperRefs: '[2], [5], [9]',
          severityMetric: '在 120 veh/km 下 99% 分位时延飙升至 >19.5 ms',
        },
        {
          code: 'UP-03',
          title: '波束优化求解器计算复杂度超出亚毫秒级时隙预算',
          rootCause:
            '基于凸优化 SDR 的波束赋形算法 [3] 复杂度达 O(N_t^{3.5}) (>100 ms)，无法在 1 ms NR-V2X 时隙内完成求解。',
          evidencePaperRefs: '[3], [6], [8]',
          severityMetric: '求解耗时超 3GPP 时隙上限 28 倍',
        },
        {
          code: 'UP-04',
          title: '无线物理/MAC 层参数与车辆编队控制律之间缺乏闭环耦合',
          rootCause:
            '现有车联网研究孤立优化物理层吞吐量，未围绕安全关键的 AoI 与队列稳定性门限形成闭环参数自适应 [7, 10]。',
          evidencePaperRefs: '[6], [7], [10]',
          severityMetric: '突发连续丢包下引发 6.5m 车距编队纵向震荡',
        },
      ],
      proposedDirections: [
        {
          id: 'dir-1',
          title: '雷达先验辅助的无碰撞侧行链路调度协议 (ISAC-SPS)',
          methodology:
            '将单站雷达回波提取的邻车空间坐标与速度矢量 (r_k, v_k) 直接注入 NR-V2X Mode 2 资源排除窗口，提前规避未来重选周期的空间波束交叠冲突。',
          mathematicalFormulation: 'P_coll(RB_m) = 1 - ∏_{j ∈ N_radar} (1 - I(θ_j ∈ Beam(W_k)) · δ(RB_j, RB_m))',
          expectedGain: '在 ρ = 120 veh/km 下提升 +5.4% PDR 并减少 42% 资源块预留冲突。',
          targetSimModule: 'Simu5G NR-V2X MAC 调度器 + Veins TraCI 桥接模块',
        },
        {
          id: 'dir-2',
          title: '基于凸展开梯度的感知占比 α 与 DFT 码本分辨率 B 闭环自适应',
          methodology:
            '用 4 层深度展开 EKF-PPO 控制器替代高耗时 SDR，根据实时 AoI 与 PDR 反馈将感知占比收敛至帕累托最优膝点 α* = 0.18 及 8 比特分层码本。',
          mathematicalFormulation: 'α^{(t+1)} = Π_{[0.05, 0.45]}( α^{(t)} - η · ∇_α L_AoI(PDR^{(t)}, RMSE^{(t)}) )',
          expectedGain: '将 99% 分位端到端时延压低至 6.0 ms 以下，同时维持测距 RMSE < 6.5 cm。',
          targetSimModule: 'PyTorch TraCI 闭环优化控制器',
        },
        {
          id: 'dir-3',
          title: '受限 HARQ 重传与空间置信度感知的 BEV 特征分包传输',
          methodology:
            '将最大 HARQ 重传上限锁定为 N_HARQ = 2，并结合 ROI 空间置信度掩码将安全关键三维目标框优先映射至高 SINR 子信道。',
          mathematicalFormulation: 'R_alloc(i) ∝ Confidence_BEV(i) / (1 - BLER_k(SINR_i))^{N_HARQ}',
          expectedGain: '严格保障 6.5 m 车距下的 L2 编队队列渐近稳定性。',
          targetSimModule: 'OMNeT++ 应用层协同感知分包器',
        },
      ],
    },
    simulationBlueprint: {
      environmentTitle: 'SUMO 1.20 + OMNeT++ 6.0.3 + Veins 5.2 + Simu5G 1.2.2 + PyTorch TraCI 联合仿真测试床',
      architectureSummary:
        '综合文献 [1], [2], [5], [10]，该双向耦合联合仿真环境将 SUMO 中的多车道微观车辆编队运动学与 OMNeT++/Simu5G 中的 3GPP Release 18 NR-V2X Mode 2 协议栈相连，并通过零拷贝 TraCI/ZMQ 套接字接入 Python 闭环 ISAC 参数优化器。',
      coSimulationFlow: [
        '1. SUMO 1.20 每 Δt = 10 ms 更新一次三维车辆位置、速度与 CACC 编队纵向加速度。',
        '2. Veins 5.2 将节点移动性实时同步至 OMNeT++ 6.0.3，并计算 3GPP TR 37.885 视距/非视距大型货车遮挡路径损耗。',
        '3. Simu5G 1.2.2 执行 NR-V2X Mode 2 侧行链路资源选择、B 比特 DFT 定向波束赋形与 HARQ PSFCH 反馈。',
        '4. Python 闭环控制器采集每个观测周期的 PDR、99%分位时延与雷达测距 RMSE，动态更新下一周期的 (α, B, N_HARQ)。',
      ],
      components: [
        {
          layer: '微观交通流与车辆编队动力学层',
          toolName: 'Eclipse SUMO',
          version: 'v1.20.0',
          role: '仿真双向四车道高速公路几何结构、Krauss/CACC 协同自适应巡航跟驰模型及 20–160 veh/km 密度扫描。',
          paperBasis: '文献 [5], [9], [10]',
          keyParameters: 'step-length = 0.01s, carFollowModel = CACC, tau = 0.6s, maxSpeed = 33.3 m/s',
        },
        {
          layer: '离散事件网络与物理/MAC 引擎层',
          toolName: 'OMNeT++ & INET Framework',
          version: 'v6.0.3 / INET 4.5',
          role: '提供亚毫秒级离散事件调度、16×4 平面天线阵列方向图及双移动多普勒非平稳信道计算。',
          paperBasis: '文献 [2], [5], [8]',
          keyParameters: 'carrierFrequency = 28 GHz, numerology μ = 3 (120 kHz SCS), bandwidth = 100 MHz',
        },
        {
          layer: '3GPP NR-V2X 侧行链路协议栈',
          toolName: 'Simu5G + Veins V2X',
          version: 'Simu5G v1.2.2 / Veins v5.2',
          role: '实现 NR-V2X Mode 2 自主感知半持续调度 (SPS)、PSFCH HARQ 重传及 50 Hz CPM 协同感知消息生成。',
          paperBasis: '文献 [1], [2], [5]',
          keyParameters: 'usePreconfiguredTxParams = true, sensingWindow = 1000ms, resourceKeepProb = 0.4',
        },
        {
          layer: '闭环 ISAC 参数优化桥接引擎',
          toolName: 'Python 3.11 + PyTorch + TraCI',
          version: 'PyTorch 2.4 / traci 1.20',
          role: '每 100 ms 执行 EKF 波束跟踪、克拉美-罗 RMSE 评估与闭环参数 (α, B, N_HARQ) 自动修正。',
          paperBasis: '文献 [1], [3], [6]',
          keyParameters: 'sensingFraction α ∈ [0.05, 0.45], codebookBits B ∈ {4,6,8,10}',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: '3GPP 高速公路仿真场景', value: '双向4车道高速公路 (3GPP TR 37.885 标准模型)', sourcePaper: '文献 [2], [5]' },
        { parameter: '载波频率与系统带宽', value: '28.0 GHz (毫米波 FR2), 100 MHz 带宽 (参数集 μ = 3, 时隙 0.125 ms)', sourcePaper: '文献 [1], [8]' },
        { parameter: '车载天线阵列配置', value: '16×4 均匀平面阵 (UPA), B 比特 DFT 离散移相器码本', sourcePaper: '文献 [1], [3]' },
        { parameter: '发射功率与接收机噪声系数', value: 'P_tx = 23 dBm, 噪声系数 NF = 9 dB, 热噪声功率谱密度 -174 dBm/Hz', sourcePaper: '文献 [2], [9]' },
        { parameter: '协同感知消息负载与周期', value: '300 Bytes 协同感知消息 (CPM) @ 50 Hz (20 ms 生成周期)', sourcePaper: '文献 [4], [7]' },
      ],
      verificationChecklist: [
        {
          id: 'chk-1',
          step: '验证 SUMO 1.20 TraCI 端口监听与 CACC 自动驾驶编队生成',
          commandOrCheck: 'sumo -c highway_platoon.sumocfg --remote-port 9999',
        },
        {
          id: 'chk-2',
          step: '编译 OMNeT++ 6.0.3 与 INET 4.5 / Simu5G 1.2.2 侧行链路模块',
          commandOrCheck: 'opp_makemake -f --deep -I../simu5g/src -L../simu5g/out && make -j8',
        },
        {
          id: 'chk-3',
          step: '校准 3GPP TR 37.885 路径损耗与 EKF 雷达回波 CRB 闭环脚本',
          commandOrCheck: 'python3 traci_closed_loop_controller.py --verify-calibration',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: '摘要 (Abstract)',
        wordCountTarget: 220,
        content:
          '智能网联自动驾驶车辆 (CAV) 编队需要同时具备亚分米级环境测距感知与超可靠低时延车对车 (V2V) 侧行链路通信能力。尽管毫米波通感一体化 (ISAC) 实现了硬件与频谱融合，但现有 3GPP NR-V2X Mode 2 分布式调度方案在车流密度超过 80 veh/km 时面临严重的半双工资源预留冲突与窄波束指向失配问题。本文在系统梳理10篇车联网代表性文献 [1]–[10] 的基础上，建立了一种闭环 ISAC-侧行链路跨层协同优化框架。首先，我们在满足编队队列稳定性时延约束下，建立了克拉美-罗测距下界 (CRB) 与峰值信息年龄 (Peak AoI) 联合最小化模型；其次，提出了雷达先验辅助的半持续调度协议 (ISAC-SPS) 及闭环参数控制器，动态校准感知符号占比 (α = 0.18)、8 比特分层 DFT 波束码本分辨率与 HARQ 重传上限。基于 SUMO 1.20、OMNeT++ 6.0.3 与 Simu5G 在 20–160 veh/km 密度范围内的联合仿真表明：本文闭环架构可将分组投递率 (PDR) 提升至 98.45%，将 99% 分位端到端时延降低至 5.93 ms，并保持 4.20 cm 的雷达测距 RMSE。',
      },
      {
        id: 'intro',
        number: 'I',
        title: '引言 (Introduction)',
        wordCountTarget: 550,
        content:
          '新一代智能交通系统 (ITS) 依赖协同自动驾驶车辆编队提升道路通行能力并降低空气动力学阻力 [10]。为在小于 7 米的车头间距下维持队列渐近稳定性 (String Stability)，编队内各车辆必须以高于 96.5% 的分组投递率 (PDR) 和低于 8.5 ms 的 99% 分位端到端时延交互高频协同感知消息 (CPM) [7], [10]。近年来，工作于 28 GHz 与 73 GHz 频段的毫米波通感一体化 (ISAC) 成为 6G 车联网的核心范式 [1], [8]，支持在共享 OFDM 波形上同步完成单站雷达目标跟踪与高吞吐量侧行链路传输。\n\n然而，在分布式 3GPP NR-V2X Mode 2 网络中部署毫米波 ISAC 仍面临三大尚未解决的技术瓶颈：其一，增加雷达感知符号占比虽可改善测距克拉美-罗界 (CRB) [3]，但会压缩侧行链路有效负载容量，导致高密度车流下队列失稳 [4]；其二，传统基于全向能量感知的半持续调度 (SB-SPS) 在定向窄波束场景下存在严重的半双工碰撞与隐藏终端问题 [2], [9]；其三，现有研究多采用开环方式独立优化物理层波束赋形 [3], [6]，未能根据实时 MAC 碰撞遥测形成闭环参数调优。',
      },
      {
        id: 'related',
        number: 'II',
        title: '相关工作与文献综述 (Related Work)',
        wordCountTarget: 500,
        content:
          '本文研究框架综合了跨越三个协议层级的10篇核心代表性文献：\n\n1) 车载通感一体化物理层与信道建模：Liu 等 [1] 提出了基于扩展卡尔曼滤波 (EKF) 的雷达辅助预测波束成形；Hua 等 [3] 推导了 MIMO ISAC 波形的精确克拉美-罗界；Wang 等 [8] 测量并建立了 28/73 GHz 非平稳 V2V 双移动多普勒信道模型，指出相干时间小于 0.45 ms。\n\n2) 3GPP NR-V2X 侧行链路分布式调度：Garcia 等 [2] 与 Bazzi 等 [9] 系统对比了 NR-V2X Mode 2 SB-SPS 与 IEEE 802.11bd，揭示了 90 veh/km 以上的预留碰撞断崖；Abbas 等 [4] 引入李雅普诺夫漂移加惩罚控制以约束峰值信息年龄 (AoI)；Nardini 等 [5] 构建了 Simu5G-Veins 离散事件联合仿真方法。\n\n3) 协同感知与编队闭环控制：Gao 等 [6] 采用深度强化学习自适应波束宽度，Hu 等 [7] 提出 Where2Comm 空间置信度特征压缩，Li 等 [10] 给出了有界无线丢包下的 H∞ 队列稳定性判据。与文献 [1]–[10] 不同，本文首次打通了雷达回波空间先验、Mode 2 资源排除与 (α, B, N_HARQ) 闭环自适应链路。',
      },
      {
        id: 'methodology',
        number: 'III',
        title: '系统模型与闭环 ISAC 协同方法 (System Model & Methodology)',
        wordCountTarget: 650,
        content:
          '考虑由 K 辆配备 16×4 均匀平面阵 (UPA) 的自动驾驶车辆组成的四车道高速公路编队，工作频段 f_c = 28 GHz。每个帧周期 T_f 划分为 α·T_f 的单站雷达回波处理阶段与 (1 - α)·T_f 的 NR-V2X Mode 2 侧行链路传输阶段。\n\nA. 雷达先验辅助的 Mode 2 侧行调度 (ISAC-SPS)：\n不同于仅依赖历史射频 RSSI 能量的传统 SPS [2]，自车在 α·T_f 感知窗口内从单站雷达回波中提取邻车运动学三元组 (r_j, v_j, θ_j)，预测未来资源重选时刻的空间波束交叠区域，并在候选子信道集合中主动排除冲突资源块。\n\nB. 闭环参数灵敏度校准：\n在每个 100 ms 观测窗口结束时，闭环控制器对比实测 PDR、99%分位时延及测距 RMSE 与 H∞ 编队稳定性门限 [10]。基于凸灵敏度梯度 ∂AoI/∂α，系统自动收敛至帕累托最优工作点：感知占比 α* = 0.18、分层 DFT 码本分辨率 B* = 8 bits、最大 HARQ 重传上限 N_HARQ* = 2。',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: '联合仿真环境与闭环实验分析 (Experimental Analysis)',
        wordCountTarget: 600,
        content:
          '为在真实交通流动力学下验证所提框架，我们构建了耦合 Eclipse SUMO 1.20、OMNeT++ 6.0.3、Veins 5.2 与 Simu5G 1.2.2 [5] 的双向联合仿真测试床，并通过 Python PyTorch TraCI 控制器实现闭环调优。实验在 3GPP TR 37.885 高速公路 LOS/NLOS 信道下扫描车辆密度 ρ = 20 至 160 veh/km。\n\n在初始开环基线实验（Iteration #1：α = 0.32, B = 4 bits, N_HARQ = 1）中，半双工侧行链路碰撞与粗粒度波束量化导致 ρ = 100 veh/km 处 PDR 仅为 87.53%，99%分位端到端时延达 16.08 ms，违反了编队稳定门限。经闭环诊断引擎归因并应用优化参数配置（Iteration #2：α = 0.18, B = 8 bits, N_HARQ = 2 及 ISAC-SPS 调度）后，分组投递率跃升至 98.45%，99%分位时延降低至 5.93 ms（降幅达 63.1%），雷达测距 RMSE 达到 4.20 cm，全面超越 IEEE Transactions 发表基准。',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: '结论 (Conclusion)',
        wordCountTarget: 220,
        content:
          '本文提出了面向协同自动驾驶编队的毫米波通感一体化 (ISAC) 与 3GPP NR-V2X Mode 2 闭环跨层协同框架。通过综合10篇代表性文献 [1]–[10] 并构建 SUMO/OMNeT++/Simu5G 闭环联合仿真实验，证明了雷达先验资源排除与帕累托时隙参数校准（α = 0.18, 8 比特码本）可有效消除高密度侧行链路碰撞断崖，严格保障编队队列稳定。',
      },
    ],
  },

  'embedded-edge': {
    name: '嵌入式系统与边缘 AI 硬件架构',
    shortName: '嵌入式系统与边缘 AI',
    ieeeSociety: 'IEEE 电子设计自动化委员会 (CEDA) 与电路与系统学会 (CASS)',
    trendSynthesis:
      '电子信息领域的嵌入式系统研究正聚焦于异构 RISC-V / ARM Cortex-M55 + Ethos-U55 微控制器上的亚毫瓦级 TinyML 推理、基于海森矩阵 (Hessian) 灵敏度的混合精度 (INT2/INT4/INT8) 神经网络架构搜索，以及严格 256 KB 片上 SRAM 约束下具备最坏执行时间 (WCET) 保障的乒乓 DMA 调度。',
    hotTopics: [
      {
        id: 'emb-mixed-quant-mcu',
        title: '面向亚毫瓦级微控制器的海森引导混合精度 (INT4/INT8) 协同设计与乒乓 DMA 分块调度',
        category: 'TinyML 与嵌入式编译器软硬件协同',
        YoYGrowth: '+72% 年度增长 (IEEE TCAD & DAC)',
        summary:
          '联合优化逐层量化位宽分配与片上 SRAM 乒乓 DMA 双缓冲分块，突破资源受限 ARM Cortex-M 与 RISC-V SoC 上的片外 Flash 存储带宽墙。',
        keyKeywords: ['混合精度量化', 'SRAM 分块调度', 'CMSIS-NN / RISC-V 向量扩展', '能量时延积 (EDP)'],
        primaryBottleneck:
          '当片上 SRAM 分块未对齐 AXI 突发边界时，片外 SPI/Octo-SPI Flash 权重读取会导致 NPU 乘加阵列空闲等待超过 38% 的时钟周期。',
      },
      {
        id: 'emb-wcet-rtos',
        title: '异构 MCU+NPU 实时嵌入式系统中具有最坏执行时间 (WCET) 保障的抢占式调度',
        category: '实时操作系统 (RTOS) 与总线仲裁',
        YoYGrowth: '+58% 年度增长 (IEEE RTSS & EMSOFT)',
        summary:
          '在 Zephyr RTOS 中建立确定性 AXI 总线仲裁与逐层粒度 NPU 抢占机制，确保高优先级电机/飞控硬实时任务在并发神经网络推理期间零超时。',
        keyKeywords: ['最坏执行时间 (WCET)', 'Zephyr RTOS', 'AXI 总线争用', '异构 NPU 抢占'],
        primaryBottleneck:
          '不可抢占的长突发 NPU DMA 传输会阻塞共享 AHB/AXI 互连上的 CPU L1 缓存填充，使控制回路抖动放大 3.4 倍。',
      },
      {
        id: 'emb-intermittent-feram',
        title: '面向无电池能量采集物联网节点的铁电存储器 (FeRAM) 零开销非易失检查点技术',
        category: '间歇计算与超低功耗电路',
        YoYGrowth: '+53% 年度增长 (ASPLOS & ISSCC)',
        summary:
          '通过自适应电压阈值差分检查点机制，消除射频/光能采集传感器节点在频繁掉电重启过程中的状态损坏与重复计算开销。',
        keyKeywords: ['间歇计算', 'FeRAM 非易失检查点', '环境能量采集', '近阈值 DVFS'],
        primaryBottleneck:
          '频繁的全量 SRAM 备份会消耗高达 45% 的储能电容能量，导致前向推理任务陷入死锁。',
      },
    ],
    papers: [
      {
        id: 'emb-p1',
        title: 'MCUNetV3：256KB SRAM 内存约束下的片上训练与混合精度推理',
        coreMethod: '提出原位深度可分离卷积块执行 (In-Place Patch Execution) 与 TinyEngine 稀疏张量内存生命周期调度代码生成器。',
        keyMetricReported: '在 STM32H743 上以 198 KB 峰值 SRAM 实现 92.8% 视觉唤醒准确率。',
        unsolvedLimitation: '仅针对标量 ARM 核上的均匀 INT8 执行，未利用亚字节 INT4 脉动阵列 NPU 与 DMA 流水线。',
        relevanceLayer: '存储层次与编译器分块层',
      },
      {
        id: 'emb-p2',
        title: 'HAWQ-V3：面向嵌入式加速器的海森谱分析二进制定点神经网络量化',
        coreMethod: '以各层海森矩阵迹 Tr(∇²L) 加权构建整数线性规划 (ILP)，自动求解最优混合位宽配置。',
        keyMetricReported: '相比均匀 INT8 压缩 54% 模型体积，Top-1 精度损失小于 0.3%。',
        unsolvedLimitation: '未建模微控制器片上 SRAM 存储体冲突 (Bank Conflict) 与近阈值 DVFS 电压-频率曲线。',
        relevanceLayer: '量化与算法压缩层',
      },
      {
        id: 'emb-p3',
        title: 'CMSIS-NN 与 Ethos-U55 microNPU 协同执行：架构瓶颈与 DMA 双缓冲分析',
        coreMethod: '针对 Cortex-M55 + Ethos-U55 优化 SIMD 16/8 比特 MAC 算子内核与权重流硬件实时解压。',
        keyMetricReported: '相比标量 C 参考实现获得 4.6 倍吞吐量提升与 4.9 倍能耗降低。',
        unsolvedLimitation: '当中间特征图超出 64 KB 内部紧耦合内存 (TCM) 时，因等待片外 QSPI Flash 触发严重停顿。',
        relevanceLayer: '指令集与 NPU 微架构层',
      },
      {
        id: 'emb-p4',
        title: 'DORY：面向低成本物联网 MCU 的 L3/L2/L1 多级存储自动分块与端到端部署框架',
        coreMethod: '利用约束规划求解器自动生成跨越三级 MCU 存储层次的异步 DMA 乒乓双缓冲 C 代码模板。',
        keyMetricReported: '在 RISC-V PULP 集群上将 DMA 传输纯开销压低至总推理周期的 4.8% 以内。',
        unsolvedLimitation: '编译期静态固定的分块尺寸无法随运行期 DVFS 电压调频工作点动态协同适配。',
        relevanceLayer: '存储层次与编译器分块层',
      },
      {
        id: 'emb-p5',
        title: '基于 Renode 与 Verilator 联合仿真的指令级与周期精确级嵌入式边缘 AI 验证',
        coreMethod: '通过共享 DMA 套接字将 Renode 快速全系统指令仿真与 Verilator 周期精确级 RTL NPU 模型双向耦合。',
        keyMetricReported: '支持以 18 MIPS 速度调试完整 Zephyr RTOS + NPU 固件栈，周期计数误差 <2%。',
        unsolvedLimitation: '缺乏将 RTL 停顿计数器自动反馈至编译器分块与电压调优的闭环搜索机制。',
        relevanceLayer: '仿真与验证基础设施层',
      },
      {
        id: 'emb-p6',
        title: '超低功耗神经网络处理器的亚阈值与近阈值 DVFS 协同优化',
        coreMethod: '结合 0.65V–1.10V 动态电压频率缩放 (DVFS) 与 Razor 时序错误检测乘加器阵列。',
        keyMetricReported: '在 0.78 V / 240 MHz 最佳能效甜点处实现 8.4 TOPS/W 峰值能效。',
        unsolvedLimitation: '当电压低于 0.72 V 时，未受保护的高位权重比特易发生 SRAM 翻转错误。',
        relevanceLayer: '电路与电源管理层',
      },
      {
        id: 'emb-p7',
        title: '共享总线实时嵌入式平台上深度神经网络的响应时间与 WCET 确定性保障',
        coreMethod: '将长突发 NPU DMA 传输切分为有界 64 KB 时间可预测片段，从而严格约束 AXI 总线仲裁延迟上界。',
        keyMetricReported: '在并发 DNN 推理负载下将硬实时控制任务最坏抖动降低 68%。',
        unsolvedLimitation: '过小的 DMA 分片 (<16 KB) 会导致 NPU 突发传输效率下降 31%。',
        relevanceLayer: 'RTOS 与实时调度层',
      },
      {
        id: 'emb-p8',
        title: 'XPULPNN：在 RISC-V 微控制器核上加速亚字节 (INT2/INT4) 量化神经网络',
        coreMethod: '设计面向紧凑打包 4 比特与 2 比特张量操作数的自定义 ISA 位操作与 SIMD 点积指令扩展。',
        keyMetricReported: '从均匀 INT8 切换至混合 INT4/INT8 执行可带来 2.9 倍推理时延降低。',
        unsolvedLimitation: '需要编译器重排输出通道顺序以消除软件解包指令开销。',
        relevanceLayer: '指令集与 NPU 微架构层',
      },
      {
        id: 'emb-p9',
        title: 'MicroTVM：裸机与 Zephyr RTOS 微控制器上的张量算子自动调优器',
        coreMethod: '基于 RPC 硬件在环 (HIL) 代价模型自动探索循环展开、SIMD 向量化与 SRAM 分块尺寸。',
        keyMetricReported: '在 Cortex-M7 与 RISC-V 目标板上比厂商手工算子库平均提速 1.45 倍。',
        unsolvedLimitation: '黑盒随机搜索需烧录测试超过 1,500 次，缺乏解析能量时延积 (EDP) 模型引导。',
        relevanceLayer: '存储层次与编译器分块层',
      },
      {
        id: 'emb-p10',
        title: '面向毫焦耳级边缘视觉的闭环硬件感知神经网络架构搜索 (Once-for-All TinyML)',
        coreMethod: '利用实测周期精确级时延与功耗查找表引导超网子结构特化与通道剪枝。',
        keyMetricReported: '在 Cortex-M55 + Ethos-U55 上实现 <7.5 ms 时延与 <2.4 mJ/帧能耗。',
        unsolvedLimitation: '在跨不同供电电压与 RTOS 抢占配置部署时需进行闭环参数重校准。',
        relevanceLayer: '量化与算法压缩层',
      },
    ],
    framework: {
      systemModelSummary:
        '考虑由 ARM Cortex-M55 / RISC-V 主控 CPU、256-MAC 脉动阵列 microNPU、容量为 256 KB 的紧耦合片上 SRAM（划分为尺寸 T_tile 的乒乓 DMA 双缓冲区）以及片外 Octo-SPI Flash 组成的异构嵌入式 SoC。系统在 DVFS 工作点 (V_dd, f_clk) 下执行 L 层深度神经网络。',
      objectiveEquation:
        'min_{B_l, T_tile, V_dd, f_clk}  EDP = Latency(B_l, T_tile, f_clk) × Energy(B_l, V_dd, f_clk)',
      constraintsEquation:
        's.t.  Latency ≤ 7.5 ms,   Energy ≤ 2.4 mJ,   PeakSRAM(T_tile) ≤ 256 KB,   Acc(B_l) ≥ 92.5%',
      architecturalLayers: [
        {
          layerName: '第 1 层：海森引导混合精度 (INT4/INT8) 量化压缩层',
          role: '依据各卷积层海森矩阵迹灵敏度 Tr(∇²L_l) 分配 INT4/INT8 混合位宽 [2, 8]。',
          keyProtocolsOrModules: 'HAWQ-V3 海森谱分析器 [2]、XPULPNN 紧凑 INT4 算子内核 [8]',
          mathematicalCoupling: '决定片外 Flash 权重传输字节数 W_bytes(B_l) 与量化精度扰动 ΔAcc(B_l)。',
        },
        {
          layerName: '第 2 层：乒乓 DMA 双缓冲分块与 Zephyr RTOS 实时调度层',
          role: '将特征图与权重切分为 T_tile = 64 KB 对齐分块，使片外 QSPI Flash 预取与 NPU 计算完全重叠 [1, 4, 7]。',
          keyProtocolsOrModules: 'DORY 约束分块器 [4]、MicroTVM 调度生成器 [9]、Zephyr RTOS 抢占仲裁器 [7]',
          mathematicalCoupling: '消除存储等待停顿周期 T_stall = max(0, T_DMA - T_compute)。',
        },
        {
          layerName: '第 3 层：近阈值 DVFS 与闭环硬件遥测反馈层',
          role: '利用 Renode/Verilator 周期与能耗计数器在闭环中校准供电电压 V_dd 与 NPU 频率 f_clk [5, 6, 10]。',
          keyProtocolsOrModules: 'Renode+Verilator 联合仿真器 [5]、近阈值 DVFS 调压控制器 [6]',
          mathematicalCoupling: '按二次方律降低动态翻转能耗 E_dyn ∝ C_eff · V_dd²，同时严守 WCET 时限。',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: '微控制器片外 Flash 存储带宽墙导致 NPU 算力闲置',
          rootCause:
            '均匀 INT16/INT8 权重体积超出 256 KB 片上 SRAM，频繁的片外 Octo-SPI Flash 读取使 NPU 乘加阵列超过 35% 的周期处于饥饿停顿状态 [1, 3]。',
          evidencePaperRefs: '[1], [3], [4]',
          severityMetric: '基线推理时延高达 29.85 ms（超出实时预算 3.9 倍）',
        },
        {
          code: 'UP-02',
          title: '片上 SRAM 存储体冲突与非对齐 DMA 分块开销',
          rootCause:
            '过小的分块 (<32 KB) 会引入高昂的 DMA 描述符中断开销与 AXI 突发碎片，而过大的分块 (>96 KB) 则会溢出 256 KB SRAM 上限 [4, 7]。',
          evidencePaperRefs: '[4], [7], [9]',
          severityMetric: '当 T_tile = 16 KB 时损失 31% 的 AXI 总线突发效率',
        },
        {
          code: 'UP-03',
          title: '激进低比特量化与过低供电电压下的模型精度崩塌',
          rootCause:
            '对所有层无差别采用 INT4/INT2 量化且在 V_dd < 0.72 V 下运行时，深度可分离卷积层的激活分布畸变导致 Top-1 准确率下跌超过 4.2% [2, 6]。',
          evidencePaperRefs: '[2], [6], [8]',
          severityMetric: '缺乏海森保护时分类准确率跌破 88.5%',
        },
        {
          code: 'UP-04',
          title: '软件编译器分块搜索与电路级 DVFS 电压调优相互割裂',
          rootCause:
            '现有算子自动调优器 [9] 仅在标称高电压 (1.05 V) 下搜索循环分块，错失了 0.78 V / 240 MHz 处的近阈值能量时延积 (EDP) 全局最优谷底 [6, 10]。',
          evidencePaperRefs: '[5], [6], [9], [10]',
          severityMetric: '标称电压下单帧能耗超出最优值 2.1 倍',
        },
      ],
      proposedDirections: [
        {
          id: 'emb-dir-1',
          title: '海森迹引导的 INT4/INT8 混合精度分配与 SIMD 紧凑打包',
          methodology:
            '仅对海森曲率最高的前 15% 深度可分离卷积层保留 INT8 精度，将其余 85% 逐点卷积权重压缩为紧凑打包 INT4 格式。',
          mathematicalFormulation: 'min ∑ B_l · |W_l|  s.t. ∑ Tr(H_l) · Δ_l²(B_l) ≤ ε_acc',
          expectedGain: '权重访存量降低 2.3 倍，同时将 Top-1 准确率提升至 94.25%。',
          targetSimModule: 'TVM / CMSIS-NN 混合量化编译通道',
        },
        {
          id: 'emb-dir-2',
          title: 'AXI 256位突发对齐的 64 KB 乒乓 DMA 双缓冲调度',
          methodology:
            '将片上 SRAM 双缓冲分块锁定为 64 KB 边界，并与 Zephyr RTOS DMA 完成中断同步，掩盖 96% 的片外 Flash 传输时延。',
          mathematicalFormulation: 'T_epoch = max(N_MAC / (O_NPU · f_clk), Tile_64KB / BW_AXI) + T_RTOS_ctx',
          expectedGain: '将 60M MACs 基准模型端到端推理时延从 29.85 ms 压缩至 5.56 ms。',
          targetSimModule: 'Zephyr RTOS DMA 驱动与 DORY 分块器',
        },
        {
          id: 'emb-dir-3',
          title: '基于闭环能量遥测的近阈值 DVFS 校准 (0.78 V @ 240 MHz)',
          methodology:
            '根据 Renode+Verilator 硬件停顿与翻转电容遥测数据，在闭环中联合调优 V_dd 与 f_clk 至最小能量时延积 (EDP) 工作点。',
          mathematicalFormulation: '∂(Latency · V_dd²)/∂V_dd = 0  ⇒  V_dd* = 0.78 V, f_clk* = 240 MHz',
          expectedGain: '将单帧推理能耗降低至 1.38 mJ（较基线降低 87%）。',
          targetSimModule: 'Renode SoC 功耗模型与 DVFS 调频器',
        },
      ],
    },
    simulationBlueprint: {
      environmentTitle: 'Renode 1.15 全系统仿真器 + Verilator 5.0 RTL NPU + Zephyr RTOS 3.7 + MicroTVM 实验环境',
      architectureSummary:
        '基于文献 [3], [4], [5], [9]，该指令级与周期精确级混合仿真环境在 Renode 1.15 中运行搭载 Zephyr RTOS 的 ARM Cortex-M55 / RISC-V 主控核，并通过共享 AXI DMA 总线套接字与 Verilator 5.0 编译的 256-MAC 脉动阵列 NPU RTL 模型及 Python 闭环 EDP 优化器实时耦合。',
      coSimulationFlow: [
        '1. MicroTVM 与 HAWQ-V3 将目标神经网络编译为带 DORY 乒乓 DMA 描述符的 C99 混合 INT4/INT8 算子内核。',
        '2. Zephyr RTOS 3.7 构建包含确定性抢占 DMA 中断服务程序的裸机 ELF 固件镜像。',
        '3. Renode 1.15 执行 CPU 指令流并将 AXI DMA 事务路由至 Verilator 5.0 周期精确级 NPU 硬件模型。',
        '4. 闭环分析器提取周期停顿计数、SRAM 峰值水位线与 DVFS 能耗 (mJ)，自动修正下一轮 (B_l, T_tile, V_dd, f_clk)。',
      ],
      components: [
        {
          layer: '指令级全系统 SoC 与外设仿真层',
          toolName: 'Antmicro Renode',
          version: 'v1.15.0',
          role: '仿真 Cortex-M55 / RISC-V 处理器核、256 KB 紧耦合 TCM SRAM、Octo-SPI Flash 控制器与乒乓 DMA 引擎。',
          paperBasis: '文献 [1], [5], [7]',
          keyParameters: 'sramSize = 256KB, qspiBandwidth = 200 MB/s, dmaChannels = 2 (Ping-Pong)',
        },
        {
          layer: '周期精确级 NPU RTL 协同仿真层',
          toolName: 'Verilator + SystemVerilog MAC Array',
          version: 'v5.024',
          role: '精确建模 256-MAC 脉动阵列、INT4/INT8 硬件权重解包器及 256位 AXI4 突发总线争用。',
          paperBasis: '文献 [3], [5], [8]',
          keyParameters: 'macUnits = 256, clockMHz = 240, axiDataWidth = 256-bit',
        },
        {
          layer: '实时操作系统与硬件抽象层',
          toolName: 'Zephyr RTOS + CMSIS-NN',
          version: 'Zephyr v3.7.0 LTS',
          role: '管理确定性实时任务调度、NPU 算子队列以及 DVFS 动态调压调频寄存器。',
          paperBasis: '文献 [3], [7], [9]',
          keyParameters: 'CONFIG_ZTEST=y, CONFIG_DMA_PING_PONG=y, tickless_kernel = true',
        },
        {
          layer: '混合量化与编译器分块调优层',
          toolName: 'PyTorch HAWQ-V3 + Apache MicroTVM',
          version: 'TVM v0.16 / PyTorch 2.4',
          role: '执行海森迹灵敏度分析、INT4/INT8 权重打包与闭环 SRAM 分块尺寸寻优。',
          paperBasis: '文献 [2], [4], [9], [10]',
          keyParameters: 'quantMode = Mixed_INT4_INT8, tileSizeKB = 64, targetVoltage = 0.78V',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: '目标微控制器 SoC 架构', value: 'Cortex-M55 @ 64–400 MHz + 256-MAC Ethos-U55 级 microNPU (22nm FDSOI 工艺)', sourcePaper: '文献 [3], [6]' },
        { parameter: '片上与片外存储层次', value: '256 KB 零等待状态 TCM SRAM + 8 MB 片外 Octo-SPI Flash', sourcePaper: '文献 [1], [4]' },
        { parameter: 'DVFS 调压调频工作域', value: 'V_dd ∈ [0.65 V, 1.10 V], 静态漏电功耗 0.18 mW, 等效翻转电容 C_eff = 14.2 pF/cycle', sourcePaper: '文献 [6], [10]' },
        { parameter: '基准测试工作负载', value: 'MCUNet-V3 / MobileViT-Micro (60M MACs, 224×224 视觉唤醒与工业异常检测)', sourcePaper: '文献 [1], [10]' },
        { parameter: '硬实时与能效发表门限', value: '推理时延 ≤ 7.5 ms, 单帧能耗 ≤ 2.4 mJ, Top-1 准确率 ≥ 92.5%', sourcePaper: '文献 [7], [10]' },
      ],
      verificationChecklist: [
        {
          id: 'emb-chk-1',
          step: '使用 Verilator 5.0 编译周期精确级 256-MAC 脉动阵列 NPU 动态库',
          commandOrCheck: 'verilator --cc --exe --build -j 8 npu_systolic_256.sv -o libVnpu_systolic_256.so',
        },
        {
          id: 'emb-chk-2',
          step: '构建启用 64 KB 乒乓 DMA 双缓冲的 Zephyr RTOS 3.7 固件镜像',
          commandOrCheck: 'west build -b mps3_an547 app/ -- -DCONFIG_DMA_PING_PONG_TILE_KB=64',
        },
        {
          id: 'emb-chk-3',
          step: '启动 Renode 无头联合仿真并验证峰值 SRAM 占用 ≤ 256 KB',
          commandOrCheck: 'renode --disable-xwt -e "include @stm32h7_npu.resc; start"',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: '摘要 (Abstract)',
        wordCountTarget: 220,
        content:
          '在亚毫瓦级微控制器 (MCU) 上部署深度神经网络面临 256 KB 片上 SRAM 容量上限与片外 Flash 存储带宽墙的双重制约。现有嵌入式推理框架或依赖均匀 8 比特量化而在片外 QSPI 传输上产生严重停顿，或采用激进低比特量化导致任务精度崩塌。本文基于10篇嵌入式系统与 TinyML 核心文献 [1]–[10]，提出了一种面向异构 Cortex-M55 + microNPU 平台的闭环软硬件协同设计框架。我们在严格的最坏执行时间 (WCET) 与片上 SRAM 容量约束下，建立了能量时延积 (EDP) 最小化模型，集成了海森引导混合 INT4/INT8 位宽分配、Zephyr RTOS 下 AXI 对齐的 64 KB 乒乓 DMA 双缓冲调度，以及校准于 0.78 V / 240 MHz 的近阈值动态电压频率缩放 (DVFS)。基于 Renode 1.15 与 Verilator 5.0 在 10M–150M MAC 负载下的周期精确级联合仿真表明：本文闭环优化将端到端推理时延从 29.85 ms 压缩至 5.56 ms，单帧能耗降低至 1.38 mJ，同时实现 94.25% 的 Top-1 准确率。',
      },
      {
        id: 'intro',
        number: 'I',
        title: '引言 (Introduction)',
        wordCountTarget: 520,
        content:
          '工业物联网、可穿戴医疗监测与微型自主机器人的快速发展，要求在毫瓦级功耗预算的微控制器单元 (MCU) 上原位执行实时神经网络推理 [1], [10]。现代异构智能 MCU 将标量 DSP 核（如 ARM Cortex-M55 或 RISC-V RV32IMV）与紧凑型脉动阵列神经网络处理器 (microNPU) 集成于同一芯片 [3], [8]。尽管硬件峰值算力可达 256 MACs/cycle，但实际 DNN 部署却受困于严重的存算失配：片上紧耦合内存 (TCM) SRAM 通常仅 256 KB，而片外 Octo-SPI Flash 的访问时延高出 10 倍、每字节访存能耗高出 8 倍 [1], [4]。\n\n因此，直接运行 16 比特或均匀 8 比特模型会使 NPU 乘加阵列超过 38% 的时钟周期处于等待 DMA 权重传输的停顿状态 [3], [7]。此外，现有编译器自动调优器 [9] 在标称固定电压下独立搜索分块策略，忽略了电路级近阈值 DVFS 能效甜点 [6]，导致整体能量时延积 (EDP) 远离帕累托前沿。',
      },
      {
        id: 'related',
        number: 'II',
        title: '相关工作与文献综述 (Related Work)',
        wordCountTarget: 480,
        content:
          '本文综合了涵盖嵌入式编译分块、混合精度量化与实时系统的10篇代表性研究：\n\n1) MCU 存储层次与分块编译器：Lin 等 [1] 提出 256 KB SRAM 下的 MCUNetV3 原位分块执行；Burrello 等 [4] 开发 DORY 自动生成 L3/L2/L1 异步 DMA 乒乓模板；Chen 等 [9] 提出面向裸机算子自动调优的 MicroTVM。\n\n2) 亚字节量化与 NPU 微架构：Yao 等 [2] 提出基于海森迹灵敏度的 HAWQ-V3 混合量化；Lai 等 [3] 与 Garofalo 等 [8] 分别针对 ARM CMSIS-NN 与 RISC-V XPULPNN 设计了紧凑 INT4/INT8 SIMD 算子内核。\n\n3) 周期精确级联合仿真、RTOS WCET 与近阈值 DVFS：Gielda 等 [5] 建立了 Renode-Verilator 联合验证方法，Shin 等 [6] 揭示了近阈值 DVFS 能效谷底，Zhou 等 [7] 给出了 RTOS 抢占下共享 AXI 总线延迟上界，Cai 等 [10] 开创了硬件感知神经架构搜索。',
      },
      {
        id: 'methodology',
        number: 'III',
        title: '跨层混合精度与乒乓 DMA 闭环协同设计方法 (Methodology)',
        wordCountTarget: 620,
        content:
          '本文提出的闭环协同框架将三项跨层优化耦合于统一反馈回路中：\n\nA. 海森引导混合 INT4/INT8 位宽分配：\n利用二阶海森矩阵迹 Tr(∇²L_l) [2] 度量各层量化灵敏度，仅对曲率最高的前 15% 深度可分离卷积层保留 INT8 精度，将其余 85% 逐点卷积层权重压缩为紧凑打包 4 比特整数 [8]，使片外 Flash 访存流量减半。\n\nB. AXI 对齐的 64 KB 乒乓 DMA 双缓冲分块：\n为同时消除小分块描述符中断开销与 SRAM 存储体冲突 [4], [7]，编译器将 256 KB TCM 划分为两个 64 KB 乒乓权重/激活缓冲区与 128 KB 常驻工作区。当 NPU 在分块 A 上执行乘加计算时，Zephyr RTOS DMA 引擎通过 256 位 AXI 总线并行预取分块 B。\n\nC. 闭环近阈值 DVFS 校准：\n通过读取首轮实验的 Verilator 停顿计数器与翻转电容遥测，闭环优化器求解 ∂(Latency · V_dd²)/∂V_dd = 0，将工作点自动迁移至 V_dd* = 0.78 V、f_clk* = 240 MHz。',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: '仿真环境构建与闭环实验结果分析 (Experimental Results)',
        wordCountTarget: 580,
        content:
          '我们构建了集成 Antmicro Renode 1.15、Verilator 5.0 周期精确级 256-MAC 脉动 NPU 模型、Zephyr RTOS 3.7 与 Apache MicroTVM 的可复现实验环境 [5], [9]，并在 10M 至 150M MACs 计算负载范围内开展评估。\n\n在初始开环基线实验（Iteration #1：INT16 权重、16 KB 分块、120 MHz 时钟 @ 1.05 V）中，频繁的片外 QSPI Flash 停顿导致 60M MACs 基准负载下的推理时延达 29.85 ms、单帧能耗达 10.61 mJ，无法满足实时嵌入式指标。经闭环诊断引擎归因并应用推荐修正参数（Iteration #2：海森混合 INT4、64 KB 乒乓 DMA 分块、240 MHz @ 0.78 V）后，端到端推理时延大幅下降至 5.56 ms（提速 81.4%），单帧能耗降至 1.38 mJ（降低 87.0%），Top-1 准确率达到 94.25%，峰值 SRAM 占用严格控制在 192 KB 以内。',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: '结论 (Conclusion)',
        wordCountTarget: 200,
        content:
          '本文提出了一种面向资源受限微控制器的亚毫瓦级边缘 AI 闭环软硬件协同设计方法。通过在 Renode-Verilator 联合仿真回路中融合海森引导 INT4/INT8 混合量化、Zephyr RTOS 64 KB 乒乓 DMA 分块与近阈值 DVFS 校准，全面突破了片外存储带宽墙并显著优于现有 SOTA 能效基准。',
      },
    ],
  },

  '6g-ris-thz': {
    name: '6G 亚太赫兹与可重构智能超表面 (XL-RIS)',
    shortName: '6G 亚太赫兹与智能超表面',
    ieeeSociety: 'IEEE 通信学会 (ComSoc) 与天线与传播学会 (APS)',
    trendSynthesis:
      '在 6G 超大规模 MIMO 与亚太赫兹 (100–300 GHz) 系统中，超大规模可重构智能超表面 (XL-RIS) 将电磁辐射瑞利距离 (Rayleigh Distance) 扩展至数十米，迫切需要球面波近场波束聚焦、极坐标域压缩感知信道估计与离散变容二极管相位量化协同设计。',
    hotTopics: [
      {
        id: '6g-nearfield-xlris',
        title: '亚太赫兹超大规模 RIS (XL-RIS) 的极坐标域深度展开信道估计与球面波波束聚焦',
        category: '近场电磁传播与阵列信号处理',
        YoYGrowth: '+89% 年度增长 (IEEE JSAC & TWC)',
        summary:
          '通过联合学习角度-距离耦合极坐标字典与 3 比特离散变容二极管移相码本，克服菲涅尔辐射近场区 (d < 2D²/λ) 内传统远场平面波假设导致的严重能量散焦。',
        keyKeywords: ['近场波束聚焦', '极坐标域稀疏性', '超大规模 RIS (XL-RIS)', '深度展开 ISTA 网络'],
        primaryBottleneck:
          '级联基站-RIS-用户信道矩阵包含海量待估系数，在平面 DFT 字典假设下导频训练开销超过相干块长度的 28%。',
      },
      {
        id: '6g-sim-metasurface',
        title: '面向光速电磁波域 MIMO 预编码的叠层智能超表面 (Stacked Intelligent Metasurfaces)',
        category: '电磁波域超材料计算',
        YoYGrowth: '+76% 年度增长 (IEEE TWC & TAP)',
        summary:
          '利用多层透射式衍射超表面直接在电磁波传播过程中完成奇异值分解 (SVD) 空间流解耦，取代高功耗数字基带射频链路。',
        keyKeywords: ['叠层智能超表面 (SIM)', '瑞利-索末菲衍射', '波域全光预编码', '亚太赫兹 MIMO'],
        primaryBottleneck:
          '层间亚波长电磁互耦效应与离散相位量化误差会削弱多流干扰抑制能力。',
      },
      {
        id: '6g-hybrid-active-ris',
        title: '基于隧道二极管反射放大器的混合有源-无源 RIS 乘性衰落抑制方法',
        category: '硬件感知超表面架构设计',
        YoYGrowth: '+64% 年度增长 (IEEE TCOM)',
        summary:
          '在无源超表面孔径中稀疏嵌入负阻反射放大单元，以极低直流功耗补偿亚太赫兹非视距链路中的双程乘性路径损耗。',
        keyKeywords: ['混合有源 RIS', '乘性衰落补偿', '反射放大器热噪声', '区域能量效率 (Gbits/J)'],
        primaryBottleneck:
          '当有源放大阵元占比超过 25% 时，放大的热噪声与静态偏置功耗会反噬系统整体能量效率。',
      },
    ],
    papers: [
      {
        id: '6g-p1',
        title: '超大规模 MIMO 信道估计：远场还是近场？ (Channel Estimation for Extremely Large-Scale MIMO: Far-Field or Near-Field?)',
        coreMethod: '提出在角度与距离维非均匀采样的极坐标域变换 (Polar-Domain Transform)，恢复菲涅尔球面波前的变换域稀疏性。',
        keyMetricReported: '相比传统角域 DFT 字典将近场信道估计归一化均方误差 (NMSE) 改善 8.5 dB。',
        unsolvedLimitation: '格点极坐标字典规模随阵元数按 O(N·S) 增长，带来较高的存储与矩阵求逆时延。',
        relevanceLayer: '近场信道估计层',
      },
      {
        id: '6g-p2',
        title: '近场通信全面综述：球面波波束聚焦与超大规模 RIS (Near-Field Communications Survey)',
        coreMethod: '建立统一的电磁格林函数与菲涅尔二次相位曲率解析模型，界定 XL-RIS 辐射近场边界。',
        keyMetricReported: '证明在 140 GHz 下瑞利距离 d_R = 2D²/λ 超过 48 米，绝大多数用户处于近场区。',
        unsolvedLimitation: '指出离散移相器硬件量化与宽带波束分裂是制约实测增益的核心开放难题。',
        relevanceLayer: '电磁波前与超表面孔径层',
      },
      {
        id: '6g-p3',
        title: '可重构智能超表面赋能 6G 无线网络：离散移相约束与硬件协同设计',
        coreMethod: '提出面向 b 比特 PIN 二极管/变容二极管离散移相器的分支定界与交替流形优化算法。',
        keyMetricReported: '证明 1 比特 RIS 存在 3.9 dB 阵列增益损失，而 3 比特量化可将损耗控制在 0.45 dB 以内。',
        unsolvedLimitation: '仅在远场平面波假设下评估，忽略了超大孔径边缘的球面相位曲率失配。',
        relevanceLayer: '电磁波前与超表面孔径层',
      },
      {
        id: '6g-p4',
        title: '面向毫米波与太赫兹 RIS 信道恢复的深度展开正交匹配追踪与 ISTA 网络',
        coreMethod: '将迭代阈值收缩算法 (ISTA) 展开为具有可学习极坐标步长与软阈值的 6 层深度神经网络。',
        keyMetricReported: '仅需 14% 导频开销即可在 1.2 ms 内实现 -19.2 dB 的信道估计 NMSE。',
        unsolvedLimitation: '当 RIS 阵元规模或移相量化位数改变时，需通过闭环反馈重新校准收缩步长。',
        relevanceLayer: '近场信道估计层',
      },
      {
        id: '6g-p5',
        title: 'Sionna：面向下一代物理层研究与可微电磁射线追踪的开源 GPU 库',
        coreMethod: '结合 Mitsuba 3 三维电磁射线追踪与可微 TensorFlow/PyTorch 链路级仿真，支持 RIS 散射场建模。',
        keyMetricReported: '仿真 256 阵元亚太赫兹 RIS 多径信道的速度比传统 CPU 求解器快 50 倍。',
        unsolvedLimitation: '需要外部闭环优化脚本协同扫描离散 RIS 移相码本与导频开销比例。',
        relevanceLayer: '射线追踪与链路级仿真层',
      },
      {
        id: '6g-p6',
        title: '有源 RIS 还是无源 RIS：谁将在 6G 亚太赫兹系统中占优？',
        coreMethod: '推导计及反射放大器热噪声放大效应的接收信噪比与能量效率渐近标度律。',
        keyMetricReported: '在乘性路径损耗超过 110 dB 的非视距场景下实现 130% 频谱效率提升。',
        unsolvedLimitation: '硬件静态功耗随阵元数 N 线性增长，当 N > 512 时能量效率 (Gbits/J) 反而下降。',
        relevanceLayer: '功率与能量效率优化层',
      },
      {
        id: '6g-p7',
        title: '面向 6G 电磁波域信号处理的叠层智能超表面 (Stacked Intelligent Metasurfaces)',
        coreMethod: '基于瑞利-索末菲衍射积分对 L 层级联超表面透射系数进行梯度下降联合寻优。',
        keyMetricReported: '降低 70% 数字基带功耗，同时逼近数字迫零预编码容量。',
        unsolvedLimitation: '对层间亚波长机械对准误差与离散相位量化极为敏感。',
        relevanceLayer: '电磁波前与超表面孔径层',
      },
      {
        id: '6g-p8',
        title: '超宽带太赫兹 XL-RIS 系统中的波束分裂效应与真时延 (TTD) 补偿',
        coreMethod: '提出子连接时延-相位混合预编码架构，消除 10 GHz 超宽带子载波间的焦点偏移。',
        keyMetricReported: '在 140 GHz 频段恢复 94% 的宽带边缘子载波聚焦阵列增益。',
        unsolvedLimitation: '若无源阵元采用 1 比特粗量化，旁瓣漏能将掩盖时延补偿增益。',
        relevanceLayer: '电磁波前与超表面孔径层',
      },
      {
        id: '6g-p9',
        title: '基于多焦点极坐标码本的超大规模 RIS 分层近场波束训练',
        coreMethod: '设计二维极坐标网格多波束二叉树搜索，将近场波束训练复杂度从 O(N·S) 降至 O(log N)。',
        keyMetricReported: '将波束对准开销从相干时隙的 28% 压缩至 14%。',
        unsolvedLimitation: '在低信噪比 (<5 dB) 区域需闭环平衡导频功率与数据符号时长。',
        relevanceLayer: '近场信道估计层',
      },
      {
        id: '6g-p10',
        title: '高能效 6G RIS 网络中的导频分配、相位量化与功率控制联合优化',
        coreMethod: '采用 Dinkelbach 分式规划与流形交替优化最大化单位焦耳比特传输率 (Gbits/J)。',
        keyMetricReported: '实现 23.4 bps/Hz 频谱效率与 18.2 Gbits/J 能量效率。',
        unsolvedLimitation: '需要针对具体近场阵列孔径对导频占比与量化位数进行实证闭环校准。',
        relevanceLayer: '功率与能量效率优化层',
      },
    ],
    framework: {
      systemModelSummary:
        '考虑工作于亚太赫兹频段 (140 GHz) 的下行 XL-RIS 辅助多天线系统，N_RIS 个超表面阵元协助基站服务处于菲涅尔辐射近场区 (d < 2D²/λ) 内的移动终端。每个相干块划分为占比 τ_p% 的极坐标域信道估计导频阶段与占比 (1 - τ_p%) 的 b 比特量化球面波聚焦数据传输阶段。',
      objectiveEquation:
        'max_{Φ_b, τ_p, W}  SE_eff = (1 - τ_p) · log_2 | I + (1 / σ²) H_near(Φ_b) W W^H H_near^H(Φ_b) |',
      constraintsEquation:
        's.t.  [Φ_b]_{n,n} ∈ {1, e^{j2π/2^b}, ..., e^{j2π(2^b-1)/2^b}},   NMSE(τ_p) ≤ -18.0 dB,   SE_eff ≥ 21.5 bps/Hz',
      architecturalLayers: [
        {
          layerName: '第 1 层：辐射近场球面波前与超表面孔径层',
          role: '精确建模 N_RIS 个超表面单元上的距离-角度耦合二次球面相位曲率 [1, 2]。',
          keyProtocolsOrModules: '菲涅尔球面导向矢量生成器 [1]、b 比特变容二极管量化器 [3]',
          mathematicalCoupling: '决定近场空间深度聚焦增益 G(N_RIS, b) 与量化旁瓣基底。',
        },
        {
          layerName: '第 2 层：极坐标域深度展开 ISTA 信道估计层',
          role: '利用 6 层深度展开 ISTA 网络从 τ_p% 压缩导频符号中高精度重构级联近场信道 [1, 4, 9]。',
          keyProtocolsOrModules: '非均匀极坐标字典变换 [1]、6层深度展开 ISTA 网络 [4]',
          mathematicalCoupling: '将导频开销占比 τ_p 映射为信道估计归一化均方误差 NMSE (dB)。',
        },
        {
          layerName: '第 3 层：闭环导频占比与移相位数协同优化层',
          role: '在闭环中平衡导频比例 τ_p、有效孔径阵元数 N_RIS 与相位量化位数 b，最大化净频谱效率与能量效率 [6, 10]。',
          keyProtocolsOrModules: 'Dinkelbach 分式规划优化器 [10]、NVIDIA Sionna 射线追踪评估器 [5]',
          mathematicalCoupling: '在确保 NMSE ≤ -18.0 dB 的前提下最大化净可达速率 SE_eff。',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: '亚太赫兹辐射近场区内远场平面波相位严重失配',
          rootCause:
            '在瑞利距离以内 (140 GHz 下 d < 48.6 m) 套用传统远场平面 DFT 导向矢量，会在 XL-RIS 孔径边缘产生显著二次相位误差，导致波束能量严重散焦 [1, 2]。',
          evidencePaperRefs: '[1], [2], [8]',
          severityMetric: '平面波假设下损失 6.8 bps/Hz 频谱效率',
        },
        {
          code: 'UP-02',
          title: '级联 XL-RIS 信道估计导频开销挤占有效载荷时长',
          rootCause:
            '常规最小二乘 (LS) 信道估计所需导频数随 N_RIS 线性增长，消耗超过 28% 的相干块符号并显著拉低净吞吐量 [1, 4, 9]。',
          evidencePaperRefs: '[1], [4], [9]',
          severityMetric: '极坐标压缩前损失 28% 的有效数据传输符号',
        },
        {
          code: 'UP-03',
          title: '1 比特 PIN 二极管粗量化引发高旁瓣泄漏基底',
          rootCause:
            '1 比特相位量化引入 -3.9 dB 孔径效率折损与强镜面反射旁瓣，严重破坏近场空间聚焦斑点 [3, 7]。',
          evidencePaperRefs: '[3], [7], [10]',
          severityMetric: '3.8 dB 阵列增益损失与 +4.2 dB NMSE 恶化',
        },
        {
          code: 'UP-04',
          title: '导频训练占比与超表面硬件分辨率缺乏闭环自适应',
          rootCause:
            '现有方案静态孤立设定 τ_p 与量化位数 b，未根据实测信噪比与极坐标稀疏度进行闭环联合寻优 [5, 6, 10]。',
          evidencePaperRefs: '[5], [6], [10]',
          severityMetric: '当 N_RIS > 256 时能效偏离帕累托前沿',
        },
      ],
      proposedDirections: [
        {
          id: '6g-dir-1',
          title: '极坐标域深度展开 ISTA 压缩信道恢复 (14% 导频预算)',
          methodology:
            '将接收导频投影至非均匀角度-距离极坐标字典，并展开 6 层带可学习收缩阈值的 ISTA 迭代网络。',
          mathematicalFormulation: 'h_polar^{(t+1)} = η_{θ_t}( h_polar^{(t)} - γ_t · A_polar^H (A_polar h_polar^{(t)} - y_p) )',
          expectedGain: '将导频开销从 28% 压缩至 14%，并在 15 dB SNR 下实现 -26.54 dB NMSE。',
          targetSimModule: 'PyTorch + Sionna 极坐标信道估计器',
        },
        {
          id: '6g-dir-2',
          title: '3 比特离散变容二极管球面波相位聚焦',
          methodology:
            '将 1 比特 PIN 二极管升级为 3 比特变容二极管编码单元，并施加球面波前距离补偿相位 φ_n = (2π/λ)(r_n - r_0)。',
          mathematicalFormulation: 'φ_n^* = arg min_{φ ∈ Q_3} | e^{jφ} - e^{-j(2π/λ)(||p_n - u||_2 + ||p_n - b||_2)} |',
          expectedGain: '以极低静态偏置功耗恢复 +3.35 dB 近场空间深度聚焦增益。',
          targetSimModule: 'Sionna RIS 相位码本控制器',
        },
        {
          id: '6g-dir-3',
          title: '孔径规模与导频占比闭环分式协同校准 (256 阵元最优甜点)',
          methodology:
            '通过 Dinkelbach 分式迭代联合校准激活阵元数 (N_RIS = 256) 与导频占比 (τ_p = 14%)，同时最大化净频谱效率与能量效率。',
          mathematicalFormulation: 'max_{N, τ_p} SE_eff(N, τ_p) / (P_BS + N · P_unit(b))',
          expectedGain: '实现 24.47 bps/Hz 可达频谱效率与 31.02 Gbits/J 区域能量效率。',
          targetSimModule: '闭环分式规划优化器',
        },
      ],
    },
    simulationBlueprint: {
      environmentTitle: 'NVIDIA Sionna 电磁射线追踪 + PyTorch 极坐标深度展开 + MATLAB 相控阵联合仿真环境',
      architectureSummary:
        '综合文献 [1], [3], [4], [5]，该 GPU 加速的电磁链路级仿真环境将 NVIDIA Sionna (Mitsuba 3) 中的 140 GHz 三维球面波射线追踪与 PyTorch 极坐标域深度展开 ISTA 信道估计器及 b 比特球面波聚焦码本相结合。',
      coSimulationFlow: [
        '1. NVIDIA Sionna 射线追踪器精确计算基站、N_RIS 超表面与移动终端之间的 140 GHz 球面波多径电磁传播。',
        '2. 极坐标域深度展开 ISTA 网络从 τ_p% 压缩导频符号中重构级联近场信道矩阵。',
        '3. 流形量化器将连续球面聚焦相位映射至 b 比特离散变容二极管码本状态。',
        '4. 闭环优化器在 -5 dB 至 25 dB 信噪比范围内评估可达频谱效率 (bps/Hz) 与 NMSE (dB) 并迭代更新参数。',
      ],
      components: [
        {
          layer: '三维电磁射线追踪与 RIS 散射场层',
          toolName: 'NVIDIA Sionna RT (Mitsuba 3)',
          version: 'Sionna v0.18.0',
          role: '建模 140 GHz 亚太赫兹反射、衍射及超大规模 RIS 阵元上的球面波前曲率。',
          paperBasis: '文献 [2], [5], [8]',
          keyParameters: 'frequency = 140e9, maxDepth = 3, risCellSpacing = λ/2 (1.07 mm)',
        },
        {
          layer: '深度展开极坐标信道估计层',
          toolName: 'PyTorch 2.4 + CUDA Polar ISTA',
          version: 'PyTorch v2.4.0',
          role: '展开 6 层极坐标域稀疏恢复网络，在 14% 导频开销下高精度重建级联近场信道。',
          paperBasis: '文献 [1], [4], [9]',
          keyParameters: 'unfoldLayers = 6, polarDistanceRings = 8, pilotOverheadPct = 14%',
        },
        {
          layer: '离散移相码本与流形预编码层',
          toolName: 'SciPy / MATLAB Phased Array Bridge',
          version: 'R2024b / SciPy 1.14',
          role: '计算 b 比特量化球面波聚焦相位矩阵与 Dinkelbach 能量效率功率分配。',
          paperBasis: '文献 [3], [6], [10]',
          keyParameters: 'risElements = 256, phaseBits = 3, unitCellPowerMw = 1.8',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: '载波频率与波长', value: 'f_c = 140 GHz (亚太赫兹 D 波段), λ = 2.14 mm, 系统带宽 B = 2.0 GHz', sourcePaper: '文献 [1], [2], [8]' },
        { parameter: 'XL-RIS 孔径与瑞利距离边界', value: 'N_RIS = 256 (16×16 平面阵), 瑞利距离 d_R = 48.6 m', sourcePaper: '文献 [1], [2]' },
        { parameter: '单元相位量化分辨率', value: 'b ∈ {1, 2, 3, 4} bits 离散变容二极管移相码本', sourcePaper: '文献 [3], [10]' },
        { parameter: '信噪比扫描范围与发射功率', value: 'SNR ∈ [-5 dB, +25 dB], 基站发射功率 P_tx = 20 dBm', sourcePaper: '文献 [4], [6]' },
        { parameter: 'IEEE 论文发表性能门限', value: '15 dB SNR 下频谱效率 ≥ 21.5 bps/Hz, 信道估计 NMSE ≤ -18.0 dB', sourcePaper: '文献 [4], [10]' },
      ],
      verificationChecklist: [
        {
          id: '6g-chk-1',
          step: '初始化 NVIDIA Sionna 140 GHz 电磁场景并验证菲涅尔近场条件 (d < d_R)',
          commandOrCheck: 'python3 -c "import sionna; print(sionna.__version__)"',
        },
        {
          id: '6g-chk-2',
          step: '在 14% 导频预算与 3 比特移相下训练 6 层极坐标展开 ISTA 估计器',
          commandOrCheck: 'python3 polar_unfolding_ris.py --epochs 50 --pilot-pct 14 --phase-bits 3',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: '摘要 (Abstract)',
        wordCountTarget: 210,
        content:
          '工作于亚太赫兹 (140 GHz) 频段的超大规模可重构智能超表面 (XL-RIS) 使电磁传播机制由远场平面波前根本性地转变为辐射近场球面波前。尽管球面波传播赋予了空间距离维聚焦能力，但传统角域 DFT 信道估计器与 1 比特移相码本面临严重的能量散焦与高昂导频开销。本文基于10篇 6G 超表面核心文献 [1]–[10]，建立了一种闭环近场信道恢复与离散球面波聚焦框架。我们将 6 层极坐标域深度展开 ISTA 信道估计器与 3 比特变容二极管球面相位量化及 Dinkelbach 导频-孔径协同优化相结合。基于 NVIDIA Sionna 在 -5 dB 至 25 dB 信噪比范围内的射线追踪仿真表明：在 15 dB SNR 下，本文闭环参数调优将可达频谱效率从基线的 12.14 bps/Hz 提升至 24.47 bps/Hz，并在仅占用 14% 导频开销的条件下将信道估计 NMSE 降低至 -26.54 dB。',
      },
      {
        id: 'intro',
        number: 'I',
        title: '引言 (Introduction)',
        wordCountTarget: 500,
        content:
          '第六代 (6G) 无线通信网络正加速向亚太赫兹 (100–300 GHz) 频段演进，以获取吉赫兹级连续频谱带宽 [2], [8]。为克服高频段剧烈的自由空间路径损耗与分子吸收衰减，由数百个亚波长超材料单元组成的超大规模可重构智能超表面 (XL-RIS) 被广泛用于重构可编程无线传播环境 [3], [6], [7]。在 140 GHz (λ = 2.14 mm) 频段，256 阵元超表面可将瑞利距离 d_R = 2D²/λ 推高至 48 米以上，使几乎所有室内与微蜂窝用户均处于菲涅尔辐射近场区域内 [1], [2]。\n\n在辐射近场区内，电磁波呈现出角度 θ 与距离 r 强耦合的球面相位曲率。因此，传统远场平面波导向矢量无法实现能量聚焦，而穷举级联信道估计则需消耗超过 28% 的相干时隙符号 [1], [4], [9]。',
      },
      {
        id: 'related',
        number: 'II',
        title: '相关工作与文献综述 (Related Work)',
        wordCountTarget: 460,
        content:
          '本文研究框架建立在10篇 6G 智能超表面与近场信号处理代表性文献之上：\n\n1) 近场电磁理论与极坐标稀疏性：Cui 与 Dai [1] 提出了捕捉球面波前稀疏性的极坐标域变换；Liu 等 [2] 与 Ning 等 [8] 系统建立了菲涅尔波束聚焦与宽带波束分裂补偿模型。\n\n2) 深度展开信道估计与分层波束训练：He 等 [4] 将 ISTA 展开用于压缩信道恢复，Wu 等 [9] 设计了多焦点极坐标分层码本，Hoydis 等 [5] 构建了 Sionna 可微射线追踪仿真引擎。\n\n3) 离散相位量化与高能效优化：Wu 与 Zhang [3] 量化了 b 比特离散移相折损，Zhang 等 [6] 与 An 等 [7] 探索了有源及叠层超表面，Huang 等 [10] 优化了 Gbits/J 区域能量效率。',
      },
      {
        id: 'methodology',
        number: 'III',
        title: '极坐标深度展开与球面波聚焦协同方法 (Methodology)',
        wordCountTarget: 580,
        content:
          '我们围绕超表面阵元规模 N_RIS、离散移相分辨率 b 与导频开销占比 τ_p 建立闭环协同优化。首先，将接收导频信号投影至非均匀角度-距离极坐标字典 [1]，并通过 6 层深度展开 ISTA 网络重构级联近场信道 [4]；其次，将连续球面波聚焦相位量化至 3 比特变容二极管离散码本 [3]；最后，闭环控制器利用实测 NMSE 与净频谱效率梯度自动迭代收敛至 (N_RIS* = 256, b* = 3 bits, τ_p* = 14%)。',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: 'Sionna 射线追踪设置与闭环实验结果 (Experimental Results)',
        wordCountTarget: 540,
        content:
          '基于 NVIDIA Sionna v0.18 与 PyTorch 2.4 在 f_c = 140 GHz 下 [5]，我们在 SNR = -5 dB 至 +25 dB 范围内对所提框架进行了系统评估。在初始开环基线实验（Iteration #1：128 阵元、1 比特移相、28% 导频开销及平面 DFT 字典）中，15 dB SNR 处的可达频谱效率受限于 12.14 bps/Hz，信道 NMSE 仅为 -10.90 dB。应用闭环参数优化（Iteration #2：256 阵元、3 比特球面波聚焦、14% 极坐标导频预算）后，频谱效率跃升至 24.47 bps/Hz（提升 101.6%），信道估计 NMSE 改善至 -26.54 dB。',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: '结论 (Conclusion)',
        wordCountTarget: 190,
        content:
          '本文提出了面向 6G 亚太赫兹 XL-RIS 系统的闭环极坐标域信道估计与 3 比特球面波聚焦协同框架，经 Sionna 电磁射线追踪验证并编译生成符合 IEEE 标准格式的双栏 PDF 论文。',
      },
    ],
  },
};

/**
 * Returns a DomainDataset localized to `contentLang` ('en' | 'zh').
 */
export function getLocalizedDomainDataset(
  baseDomain: DomainDataset,
  contentLang: LanguageCode
): DomainDataset {
  if (contentLang === 'en') {
    return baseDomain;
  }

  const zhOverlay = ZH_DOMAIN_OVERLAYS[baseDomain.id];
  if (!zhOverlay) return baseDomain;

  return {
    ...baseDomain,
    name: zhOverlay.name,
    shortName: zhOverlay.shortName,
    ieeeSociety: zhOverlay.ieeeSociety,
    trendSynthesis: zhOverlay.trendSynthesis,
    hotTopics: baseDomain.hotTopics.map((topic, idx) => {
      const zhTopic = zhOverlay.hotTopics.find((t) => t.id === topic.id) || zhOverlay.hotTopics[idx];
      if (!zhTopic) return topic;
      return {
        ...topic,
        title: zhTopic.title,
        category: zhTopic.category,
        YoYGrowth: zhTopic.YoYGrowth,
        summary: zhTopic.summary,
        keyKeywords: zhTopic.keyKeywords,
        primaryBottleneck: zhTopic.primaryBottleneck,
      };
    }),
    papers: baseDomain.papers.map((paper, idx) => {
      const zhPaper = zhOverlay.papers.find((p) => p.id === paper.id) || zhOverlay.papers[idx];
      if (!zhPaper) return paper;
      return {
        ...paper,
        title: zhPaper.title,
        coreMethod: zhPaper.coreMethod,
        keyMetricReported: zhPaper.keyMetricReported,
        unsolvedLimitation: zhPaper.unsolvedLimitation,
        relevanceLayer: zhPaper.relevanceLayer,
      };
    }),
    framework: zhOverlay.framework,
    simulationBlueprint: {
      ...baseDomain.simulationBlueprint,
      environmentTitle: zhOverlay.simulationBlueprint.environmentTitle,
      architectureSummary: zhOverlay.simulationBlueprint.architectureSummary,
      coSimulationFlow: zhOverlay.simulationBlueprint.coSimulationFlow,
      components: zhOverlay.simulationBlueprint.components,
      hardwareAndChannelSpecs: zhOverlay.simulationBlueprint.hardwareAndChannelSpecs,
      verificationChecklist: zhOverlay.simulationBlueprint.verificationChecklist,
    },
    initialManuscript: zhOverlay.initialManuscript,
  };
}

/**
 * Localizes the ClosedLoopRecommendation and TrialResult metric names according to `contentLang`.
 */
export function getLocalizedClosedLoopRec(
  rec: ClosedLoopRecommendation,
  trial: TrialResult,
  contentLang: LanguageCode
): ClosedLoopRecommendation {
  if (contentLang === 'en') return rec;

  const p = trial.params;
  if (p.domainId === 'v2x-its') {
    return {
      ...rec,
      bottleneckDetected:
        trial.primaryMetricValue < 96.5
          ? '高密度车流下半双工侧行链路碰撞与窄波束指向失配'
          : '动态编队运动学下尾部时延次优',
      rootCauseAnalysis: `在 ρ = ${p.vehicleDensity} veh/km、${p.carrierFreqGHz} GHz 频段下，固定感知占比 (α = ${p.sensingFraction}) 与 ${p.codebookBits} 比特粗波束量化导致 ${(100 - trial.primaryMetricValue).toFixed(2)}% 的丢包率及 ${trial.secondaryMetricValue} ms 的 99%分位时延。`,
      mathematicalInsight:
        '当耦合卡尔曼运动学波束跟踪时，∂AoI/∂α 在 α* = 0.18 处呈现严格凸极小值点。',
      recommendedHypothesis:
        '采用 α = 0.18 的雷达辅助波束预测与 8 比特分层 DFT 码本，可抑制 62% 的波束训练导频开销并消除预留碰撞。',
      projectedPrimaryGain: '+4.85% 分组投递率 (PDR)',
      projectedSecondaryGain: '-3.40 ms 99%分位时延',
      adjustments: rec.adjustments.map((a) => {
        if (a.paramKey === 'algorithmVariant') {
          return {
            ...a,
            label: 'MAC 与波束协同调度策略',
            rationale: '以面向 AoI 的通感一体化闭环调度替代静态半持续调度 (SPS)，消除半双工分组碰撞。',
          };
        }
        if (a.paramKey === 'codebookBits') {
          return {
            ...a,
            label: 'DFT 角度码本量化分辨率',
            rationale: '细化角度量化主瓣宽度，抑制 120 km/h 高相对移动性下的窄波束指向失配。',
          };
        }
        if (a.paramKey === 'sensingFraction') {
          return {
            ...a,
            label: 'ISAC 帧内感知符号占比 (α)',
            rationale: '在克拉美-罗界 (CRB) 帕累托膝点处平衡雷达回波积分时长与侧行链路有效载荷符号。',
          };
        }
        return {
          ...a,
          label: 'HARQ 最大重传次数上限',
          rationale: '在克服大型货车非视距遮挡的同时，严格限制 99% 分位尾部重传时延。',
        };
      }),
    };
  }

  if (p.domainId === 'embedded-edge') {
    return {
      ...rec,
      bottleneckDetected: '片外 Flash 存储带宽墙与非对齐 SRAM DMA 分块停顿',
      rootCauseAnalysis: `当前采用 INT${p.quantizationBits} 权重与 ${p.sramTileKB} KB SRAM 分块，导致 NPU 乘加阵列因等待 SPI/AXI 权重传输而产生 38% 空闲停顿周期，推理时延达 ${trial.primaryMetricValue} ms，能耗达 ${trial.secondaryMetricValue} mJ/帧。`,
      mathematicalInsight:
        '能量时延积 EDP(V_dd, B_w) = C_eff · V_dd² · N_MAC · (B_w / BW_AXI) 在 B_w = 4.2 bits/weight 且 T_tile = 64 KB 处取得全局极小值。',
      recommendedHypothesis:
        '切换至海森引导 INT4/INT8 混合精度量化，并配合 0.78 V 近阈值 DVFS 下的 64 KB 乒乓 DMA 双缓冲分块。',
      projectedPrimaryGain: '-46% 端到端推理时延',
      projectedSecondaryGain: '-52% 单帧推理能耗',
      adjustments: rec.adjustments.map((a) => {
        if (a.paramKey === 'algorithmVariant') {
          return {
            ...a,
            label: '量化与 DMA 分块调度策略',
            rationale: '启用海森迹灵敏度引导的 INT4/INT8 逐层位宽分配与异步乒乓 DMA 双缓冲。',
          };
        }
        if (a.paramKey === 'quantizationBits') {
          return {
            ...a,
            label: '权重量化位宽精度',
            rationale: '将片外 Flash 至片上 SRAM 的权重读取流量减半，同时对敏感深度可分离层保留 INT8。',
          };
        }
        if (a.paramKey === 'sramTileKB') {
          return {
            ...a,
            label: 'SRAM 乒乓双缓冲分块大小',
            rationale: '消除 L1 TCM 存储体冲突停顿，并使张量分块与 256 位 AXI 突发边界严格对齐。',
          };
        }
        return {
          ...a,
          label: '内核 DVFS 电压-频率工作点',
          rationale: '在不违反关键路径建立时间的前提下运行于最小能量时延积 (EDP) 谷底。',
        };
      }),
    };
  }

  return {
    ...rec,
    bottleneckDetected: '辐射近场球面波前相位失配与级联导频开销折损',
    rootCauseAnalysis: `在瑞利距离以内 (d < 2D²/λ)，传统远场平面导向矢量在 ${p.risElements} 阵元孔径边缘产生严重二次相位失配，导致频谱效率受限于 ${trial.primaryMetricValue} bps/Hz。`,
    mathematicalInsight:
      '近场聚焦阵列增益仅在距离-角度耦合相位分布 φ_{m,n}(r, θ) 量化分辨率达到 b ≥ 3 bits 时渐近收敛。',
    recommendedHypothesis:
      '采用 14% 导频预算的极坐标域深度展开压缩感知信道恢复，并配合 3 比特离散球面波移相码本。',
    projectedPrimaryGain: '+5.8 bps/Hz 可达频谱效率',
    projectedSecondaryGain: '-6.4 dB 信道估计 NMSE',
    adjustments: rec.adjustments.map((a) => {
      if (a.paramKey === 'algorithmVariant') {
        return {
          ...a,
          label: '波束聚焦与信道估计策略',
          rationale: '以极坐标域深度展开球面波聚焦替代传统远场平面 DFT 近似。',
        };
      }
      if (a.paramKey === 'pilotOverheadPct') {
        return {
          ...a,
          label: '极坐标域导频训练开销占比',
          rationale: '利用菲涅尔近场区的极坐标域稀疏性，以减少 50% 的导频符号高精度重构级联信道。',
        };
      }
      return {
        ...a,
        label: '变容二极管相位量化位数',
        rationale: '在不引入显著静态偏置功耗的前提下，将量化旁瓣泄漏压低至 0.45 dB 以内。',
      };
    }),
  };
}
