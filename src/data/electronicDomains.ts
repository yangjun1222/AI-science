import {
  ResearchDomainId,
  HotTopic,
  PaperReference,
  ResearchFramework,
  SimulationBlueprint,
  SimulationParameters,
  ManuscriptSection,
} from '../utils/researchEngine';

export interface DomainDataset {
  id: ResearchDomainId;
  name: string;
  shortName: string;
  ieeeSociety: string;
  trendSynthesis: string;
  defaultParams: SimulationParameters;
  hotTopics: HotTopic[];
  papers: PaperReference[];
  framework: ResearchFramework;
  simulationBlueprint: SimulationBlueprint;
  initialManuscript: ManuscriptSection[];
}

export const ELECTRONIC_DOMAINS: Record<ResearchDomainId, DomainDataset> = {
  'v2x-its': {
    id: 'v2x-its',
    name: 'V2X & Intelligent Transportation Systems',
    shortName: 'V2X & Intelligent Transport',
    ieeeSociety: 'IEEE Vehicular Technology & ITS Societies',
    trendSynthesis:
      'Research in Vehicular-to-Everything (V2X) and Intelligent Transportation is undergoing a paradigm shift from standalone 5.9 GHz DSRC/C-V2X message broadcasting toward millimeter-wave/sub-THz Integrated Sensing and Communications (ISAC), Age-of-Information (AoI) guaranteed sidelink scheduling in 3GPP Release 18/19 NR-V2X Mode 2, and cooperative multi-vehicle Bird’s-Eye-View (BEV) feature fusion under strict bandwidth constraints.',
    defaultParams: {
      domainId: 'v2x-its',
      vehicleDensity: 100,
      carrierFreqGHz: 28,
      codebookBits: 4,
      sensingFraction: 0.32,
      harqMaxRetrans: 1,
      quantizationBits: 8,
      npuClockMHz: 200,
      sramTileKB: 64,
      supplyVoltageV: 0.9,
      risElements: 128,
      phaseBits: 2,
      pilotOverheadPct: 20,
      txPowerDbm: 23,
      algorithmVariant: 'baseline',
    },
    hotTopics: [
      {
        id: 'v2x-isac-platooning',
        domainId: 'v2x-its',
        title: 'mmWave Integrated Sensing and Communication (ISAC) Beamforming for Cooperative Autonomous Platooning',
        category: 'NR-V2X Physical & MAC Co-Design',
        momentumIndex: 97,
        YoYGrowth: '+78% YoY in IEEE J-SAC & TVT',
        summary:
          'Unifies dual-functional radar echo sensing and 3GPP NR-V2X sidelink communications on a shared 28 GHz / 73 GHz OFDM waveform to eliminate dedicated beam-training overhead while maintaining sub-10 cm inter-vehicle ranging accuracy.',
        keyKeywords: ['mmWave ISAC', 'NR-V2X Mode 2', 'Cramér-Rao Bound', 'Autonomous Platooning'],
        primaryBottleneck:
          'Half-duplex sidelink packet collisions and narrow-beam squinting under high Doppler shifts (v > 110 km/h) when vehicle density exceeds 80 veh/km.',
        targetVenues: ['IEEE J. Sel. Areas Commun.', 'IEEE Trans. Intell. Transp. Syst.', 'IEEE Trans. Veh. Technol.'],
        trendSeries: [
          { year: 2022, publications: 145, citations: 1820 },
          { year: 2023, publications: 268, citations: 4190 },
          { year: 2024, publications: 472, citations: 8940 },
          { year: 2025, publications: 785, citations: 15420 },
          { year: 2026, publications: 1190, citations: 24600 },
        ],
      },
      {
        id: 'v2x-aoi-sidelink',
        domainId: 'v2x-its',
        title: 'Age-of-Information (AoI) Minimized Decentralized Resource Allocation in 3GPP NR-V2X Sidelink',
        category: 'MAC Scheduling & Queue Theory',
        momentumIndex: 93,
        YoYGrowth: '+61% YoY in IEEE TITS',
        summary:
          'Replaces standard Semi-Persistent Scheduling (SPS) with multi-agent reinforcement learning and stochastic network calculus to bound 99.9th-percentile safety message staleness during highway lane merges.',
        keyKeywords: ['Peak Age of Information', 'Semi-Persistent Scheduling', 'NR-V2X Sidelink', 'Multi-Agent DRL'],
        primaryBottleneck:
          'Persistent resource reservation collisions caused by uncoordinated sensing windows and hidden-terminal interference in dense urban intersections.',
        targetVenues: ['IEEE Trans. Wireless Commun.', 'IEEE Trans. Intell. Transp. Syst.', 'IEEE INFOCOM'],
        trendSeries: [
          { year: 2022, publications: 190, citations: 2400 },
          { year: 2023, publications: 310, citations: 4800 },
          { year: 2024, publications: 495, citations: 8100 },
          { year: 2025, publications: 690, citations: 12900 },
          { year: 2026, publications: 940, citations: 18700 },
        ],
      },
      {
        id: 'v2x-coop-bev',
        domainId: 'v2x-its',
        title: 'Channel-Adaptive Sparse LiDAR-Camera BEV Feature Compression for Blind-Spot Cooperative Perception',
        category: 'Edge-Assisted Vehicular Perception',
        momentumIndex: 95,
        YoYGrowth: '+84% YoY in CVPR & IEEE TITS',
        summary:
          'Jointly optimizes intermediate neural feature quantization and V2V sub-channel RB allocation so occluded vehicles can reconstruct 3D bounding boxes across dynamic packet drop channels.',
        keyKeywords: ['Cooperative BEV Fusion', 'Semantic V2X', 'Spatial Confidence Map', 'Joint Source-Channel Coding'],
        primaryBottleneck:
          'Raw intermediate feature maps require >45 Mbps per vehicle, saturating 20 MHz C-V2X channels and inducing >35 ms synchronization lag.',
        targetVenues: ['IEEE Trans. Intell. Transp. Syst.', 'IEEE Network', 'IEEE ICRA'],
        trendSeries: [
          { year: 2022, publications: 92, citations: 1150 },
          { year: 2023, publications: 215, citations: 3420 },
          { year: 2024, publications: 430, citations: 7650 },
          { year: 2025, publications: 710, citations: 13800 },
          { year: 2026, publications: 1080, citations: 21900 },
        ],
      },
    ],
    papers: [
      {
        id: 'v2x-p1',
        index: 1,
        title: 'Integrated Sensing and Communications for 6G Vehicular Networks: Fundamentals, Challenges, and Predictive Beamforming',
        authors: 'F. Liu, Y. Cui, C. Masouros, J. Xu, T. X. Han',
        venue: 'IEEE J. Sel. Areas Commun.',
        year: 2024,
        citations: 642,
        doi: '10.1109/JSAC.2024.3310921',
        coreMethod: 'Extended Kalman Filtering (EKF) state evolution using radar echo delay/Doppler to bypass pilot beam training.',
        keyMetricReported: '97.4% beam alignment probability at 100 km/h with 15% pilot overhead reduction.',
        unsolvedLimitation: 'Assumes single-lane kinematic trajectory; degrades rapidly under multi-platoon lane changes and non-line-of-sight truck blockage.',
        relevanceLayer: 'Physical Waveform & Beam Tracking Layer',
      },
      {
        id: 'v2x-p2',
        index: 2,
        title: 'Tutorial on 3GPP NR-V2X Sidelink: Mode 2 Decentralized Scheduling, HARQ Feedback, and Congestion Control',
        authors: 'M. H. C. Garcia, A. Molina-Galan, M. Boban, J. Gozalvez',
        venue: 'IEEE Commun. Surveys Tuts.',
        year: 2023,
        citations: 918,
        doi: '10.1109/COMST.2023.3254108',
        coreMethod: 'Comprehensive system-level analytical model of Sensing-Based Semi-Persistent Scheduling (SB-SPS) and PSFCH HARQ.',
        keyMetricReported: 'Characterizes PDR cliff at ρ > 90 veh/km due to half-duplex blindness and reservation collisions.',
        unsolvedLimitation: 'Does not integrate physical-layer directional mmWave beamforming or radar sensing priors into MAC resource selection.',
        relevanceLayer: 'MAC Sidelink Resource Allocation Layer',
      },
      {
        id: 'v2x-p3',
        index: 3,
        title: 'Cramér-Rao Bound Optimization for Dual-Functional Radar-Communication MIMO V2X Systems',
        authors: 'H. Hua, T. X. Han, J. Xu',
        venue: 'IEEE Trans. Wireless Commun.',
        year: 2024,
        citations: 315,
        doi: '10.1109/TWC.2024.3361209',
        coreMethod: 'Semidefinite relaxation (SDR) and fractional programming to minimize target angle/range CRB subject to SINR constraints.',
        keyMetricReported: 'Achieves 6.8 cm range RMSE at 28 GHz with 200 MHz bandwidth.',
        unsolvedLimitation: 'Interior-point SDR solver requires ~140 ms per frame, violating the 5 ms NR-V2X slot budget for real-time execution.',
        relevanceLayer: 'Physical Waveform & Beam Tracking Layer',
      },
      {
        id: 'v2x-p4',
        index: 4,
        title: 'Peak Age-of-Information Minimization in Autonomous Vehicular Platoons Under Correlated Fading Channels',
        authors: 'Q. Abbas, S. A. Hassan, H. Jung',
        venue: 'IEEE Trans. Intell. Transp. Syst.',
        year: 2025,
        citations: 184,
        doi: '10.1109/TITS.2025.3401182',
        coreMethod: 'Martingale-based stochastic queue bound coupled with Lyapunov drift-plus-penalty power and RB control.',
        keyMetricReported: 'Reduces 99th-percentile Peak AoI from 24.5 ms to 9.8 ms across a 12-vehicle platoon.',
        unsolvedLimitation: 'Assumes instantaneous global CSI availability across all platoon followers without accounting for sensing-communication time partitioning.',
        relevanceLayer: 'MAC Sidelink Resource Allocation Layer',
      },
      {
        id: 'v2x-p5',
        index: 5,
        title: 'Simu5G and Veins Co-Simulation Framework for Multi-RAT 5G NR-V2X and IEEE 802.11bd Cooperative Driving',
        authors: 'G. Nardini, D. Sabella, G. Stea, P. Thakkar',
        venue: 'IEEE Access / IEEE Veh. Technol. Mag.',
        year: 2023,
        citations: 429,
        doi: '10.1109/MVT.2023.3289104',
        coreMethod: 'Discrete-event OMNeT++ network stack bidirectionally coupled with SUMO microscopic traffic dynamics via TraCI.',
        keyMetricReported: 'Validates end-to-end CAM/CPM message latency across 200 simulated vehicles with realistic 3GPP 37.885 urban/highway channels.',
        unsolvedLimitation: 'Default PHY layer uses simplified look-up block error rate (BLER) tables without closed-loop ISAC beam adaptation.',
        relevanceLayer: 'Co-Simulation & Experimental Evaluation Layer',
      },
      {
        id: 'v2x-p6',
        index: 6,
        title: 'Deep Reinforcement Learning for Joint Beam Width and Sensing Duration Adaptation in mmWave Vehicular ISAC',
        authors: 'Z. Gao, S. Liu, Y. Su, W. Zhang',
        venue: 'IEEE J. Sel. Areas Commun.',
        year: 2025,
        citations: 226,
        doi: '10.1109/JSAC.2025.3428910',
        coreMethod: 'Proximal Policy Optimization (PPO) adjusting DFT codebook hierarchy and sensing symbol fraction α per kinematic epoch.',
        keyMetricReported: '+19.4% spectral efficiency gain over static 802.11ad exhaustive beam sweeping.',
        unsolvedLimitation: 'Suffers from slow policy convergence under abrupt vehicle density surges and lacks safety-critical HARQ latency guarantees.',
        relevanceLayer: 'Closed-Loop Control & Optimization Layer',
      },
      {
        id: 'v2x-p7',
        index: 7,
        title: 'Where2Comm: Communication-Efficient Collaborative Perception via Spatial Confidence Maps in V2X',
        authors: 'Y. Hu, S. Fang, Z. Lei, Y. Zhong, S. Chen',
        venue: 'IEEE Trans. Pattern Anal. Mach. Intell. / NeurIPS',
        year: 2024,
        citations: 530,
        doi: '10.1109/TPAMI.2024.3381920',
        coreMethod: 'Transmits spatially sparse non-zero BEV feature tensors only where ego-vehicle occlusion uncertainty is high.',
        keyMetricReported: 'Compresses V2V payload volume by 64x while preserving 86.2% 3D AP on OPV2V benchmark.',
        unsolvedLimitation: 'Treats wireless V2X link as an idealized error-free bit pipe; packet drops corrupt spatial attention masks catastrophically.',
        relevanceLayer: 'Cooperative Perception & Application Layer',
      },
      {
        id: 'v2x-p8',
        index: 8,
        title: 'Millimeter-Wave V2V Channel Measurement and Non-Stationary Geometry-Based Stochastic Modeling at 28 and 73 GHz',
        authors: 'C. X. Wang, J. Bian, J. Sun, W. Zhang, M. Zhang',
        venue: 'IEEE Trans. Commun.',
        year: 2023,
        citations: 388,
        doi: '10.1109/TCOMM.2023.3261905',
        coreMethod: '3D non-stationary GBSM incorporating dynamic scatterer birth-death processes and dual-mobility Doppler spreads.',
        keyMetricReported: 'Quantifies coherence time (<0.45 ms at 73 GHz) and multi-reflection delay spread in highway platoons.',
        unsolvedLimitation: 'Does not provide closed-form beam prediction estimators suitable for sub-millisecond embedded DSP execution.',
        relevanceLayer: 'Physical Waveform & Beam Tracking Layer',
      },
      {
        id: 'v2x-p9',
        index: 9,
        title: 'IEEE 802.11bd vs. 5G NR-V2X Mode 2: Analytical and Experimental Comparison under High-Density Platooning',
        authors: 'A. Bazzi, B. M. Masini, A. Zanella, I. Thibault',
        venue: 'IEEE Trans. Veh. Technol.',
        year: 2024,
        citations: 275,
        doi: '10.1109/TVT.2024.3350112',
        coreMethod: 'Markov chain contention modeling vs. sensing-window SPS reservation analysis with Midamble Doppler tracking.',
        keyMetricReported: 'Shows NR-V2X outperforms 802.11bd by 4.2 dB SNR at low density but suffers SPS collision bursts above 120 veh/km.',
        unsolvedLimitation: 'Evaluates omni-directional 5.9 GHz carriers only; lacks spatial reuse quantification under directional mmWave ISAC.',
        relevanceLayer: 'MAC Sidelink Resource Allocation Layer',
      },
      {
        id: 'v2x-p10',
        index: 10,
        title: 'Closed-Loop String Stability and Wireless Control Co-Design for Connected Automated Vehicle Platoons',
        authors: 'S. E. Li, Y. Zheng, K. Li, J. Wang',
        venue: 'IEEE Trans. Control Syst. Technol.',
        year: 2025,
        citations: 312,
        doi: '10.1109/TCST.2025.3398120',
        coreMethod: 'H-infinity distributed platoon controller explicitly parameterized by stochastic V2V delay and packet dropout bounds.',
        keyMetricReported: 'Guarantees L2 string stability for inter-vehicle headway down to 6.5 m provided 99th-pct latency ≤ 8.5 ms and PDR ≥ 96.5%.',
        unsolvedLimitation: 'Treats wireless latency distribution as static exogenous noise rather than actively co-optimizing PHY/MAC parameters.',
        relevanceLayer: 'Closed-Loop Control & Optimization Layer',
      },
    ],
    framework: {
      systemModelSummary:
        'We consider a multi-lane highway platoon of K connected autonomous vehicles (CAVs) operating over a shared 28 GHz NR-V2X Mode 2 sidelink channel with dual-functional ISAC transceivers. Each time slot T_slot is partitioned into a sensing/beam-alignment fraction α ∈ (0, 1) and a cooperative payload transmission fraction (1 - α).',
      objectiveEquation:
        'min_{α, W_k, R_k}  (1/K) ∑_{k=1}^K [ ω_1 · PeakAoI_k(α, R_k) + ω_2 · CRB_range(α, W_k) ]',
      constraintsEquation:
        's.t.  PDR_k(α, W_k, R_k) ≥ 96.5%,   Pr(Latency_k > 8.5 ms) ≤ 10^{-2},   ||W_k||_F^2 ≤ P_max',
      architecturalLayers: [
        {
          layerName: 'Layer 1: Dual-Functional mmWave ISAC Transceiver Layer',
          role: 'Executes joint OFDM radar echo range/velocity estimation and hierarchical B-bit DFT directional beamforming.',
          keyProtocolsOrModules: '28 GHz OFDM Waveform, EKF Kinematic Beam Tracker [1], Cramér-Rao Lower Bound Optimizer [3]',
          mathematicalCoupling: 'Determines link SINR_k(W_k) and radar range estimation variance σ²_r(α).',
        },
        {
          layerName: 'Layer 2: AoI-Aware NR-V2X Mode 2 Sidelink MAC Layer',
          role: 'Eliminates half-duplex SPS reservation collisions by conditioning sub-channel RB selection on radar-sensed neighbor kinematics.',
          keyProtocolsOrModules: '3GPP Rel-18 Sidelink SB-SPS [2], Lyapunov AoI Queue Controller [4], HARQ-PSFCH Retransmission Manager',
          mathematicalCoupling: 'Maps physical SINR and RB collision probability to Packet Delivery Ratio (PDR) and 99th-pct Tail Latency.',
        },
        {
          layerName: 'Layer 3: Closed-Loop String Stability & Cooperative Perception Layer',
          role: 'Adapts sensing fraction α and codebook resolution B in closed loop based on observed PDR/AoI telemetry to preserve platoon string stability.',
          keyProtocolsOrModules: 'PPO Closed-Loop Parameter Tuner [6], Sparse BEV Feature Compressor [7], H∞ Platoon Controller [10]',
          mathematicalCoupling: 'Enforces string stability criteria ||G_k(jω)||_∞ ≤ 1 when PDR ≥ 96.5% and Latency ≤ 8.5 ms.',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: 'Sensing-Communication Frame Partitioning Trade-Off under Mobility',
          rootCause:
            'Allocating a high sensing fraction α improves radar RMSE [3] but starves NR-V2X payload symbols, inflating queuing delay and packet drops at ρ > 80 veh/km [2, 4].',
          evidencePaperRefs: '[1], [3], [4]',
          severityMetric: 'Up to 14.2% PDR degradation when α > 0.30',
        },
        {
          code: 'UP-02',
          title: 'Half-Duplex Sidelink Reservation Collisions in Dense Platoons',
          rootCause:
            'Standard 3GPP Mode 2 Semi-Persistent Scheduling (SPS) relies on blind RF energy sensing over historical windows, failing when directional mmWave beams create hidden terminals [2, 9].',
          evidencePaperRefs: '[2], [5], [9]',
          severityMetric: '99th-pct latency spikes to >19.5 ms at 120 veh/km',
        },
        {
          code: 'UP-03',
          title: 'Sub-Millisecond Real-Time Solver Bottleneck for Beam Optimization',
          rootCause:
            'Convex SDR beamforming formulations [3] require O(N_t^{3.5}) complexity (>100 ms), rendering them infeasible within a 1 ms NR-V2X slot.',
          evidencePaperRefs: '[3], [6], [8]',
          severityMetric: '28x slower than 3GPP slot deadline',
        },
        {
          code: 'UP-04',
          title: 'Open-Loop Decoupling Between Wireless PHY/MAC and Platoon Control',
          rootCause:
            'Existing vehicular studies optimize PHY throughput in isolation without closing the loop around safety-critical AoI and string-stability thresholds [7, 10].',
          evidencePaperRefs: '[6], [7], [10]',
          severityMetric: 'Platoon headway instability under bursty packet drops',
        },
      ],
      proposedDirections: [
        {
          id: 'dir-1',
          title: 'Radar-Prior Assisted Collision-Free Sidelink Scheduling (ISAC-SPS)',
          methodology:
            'Inject passive radar echo coordinates (range r_k, velocity v_k) directly into the NR-V2X Mode 2 resource exclusion window to predict spatial beam intersections before packet collisions occur.',
          mathematicalFormulation: 'P_coll(RB_m) = 1 - ∏_{j ∈ N_radar} (1 - I(θ_j ∈ Beam(W_k)) · δ(RB_j, RB_m))',
          expectedGain: '+5.4% PDR improvement and 42% collision reduction at ρ = 120 veh/km.',
          targetSimModule: 'Simu5G NR-V2X MAC Scheduler + Veins TraCI Bridge',
        },
        {
          id: 'dir-2',
          title: 'Closed-Loop convex-unfolded α and Codebook Resolution Adaptation',
          methodology:
            'Replace iterative SDR with a 4-layer deep-unfolded EKF-PPO controller that dynamically tunes sensing ratio α* ∈ [0.12, 0.22] and B-bit DFT codebook depth based on real-time AoI feedback.',
          mathematicalFormulation: 'α^{(t+1)} = Π_{[0.05, 0.45]}( α^{(t)} - η · ∇_α L_AoI(PDR^{(t)}, RMSE^{(t)}) )',
          expectedGain: 'Reduces 99th-percentile latency below 6.8 ms while keeping range RMSE < 8.5 cm.',
          targetSimModule: 'PyTorch TraCI Closed-Loop Optimizer',
        },
        {
          id: 'dir-3',
          title: 'HARQ-Bounded Spatial Importance BEV Feature Packetization',
          methodology:
            'Couple max HARQ retransmission limit (N_HARQ = 2) with ROI spatial confidence masking so safety-critical bounding boxes are prioritized on high-SINR subchannels.',
          mathematicalFormulation: 'R_alloc(i) ∝ Confidence_BEV(i) / (1 - BLER_k(SINR_i))^{N_HARQ}',
          expectedGain: 'Guarantees L2 platoon string stability down to 6.5 m inter-vehicle spacing.',
          targetSimModule: 'OMNeT++ Application Packetizer',
        },
      ],
    },
    simulationBlueprint: {
      domainId: 'v2x-its',
      environmentTitle: 'SUMO 1.20 + OMNeT++ 6.0.3 + Veins 5.2 + Simu5G 1.2.2 + PyTorch TraCI Co-Simulation Testbed',
      architectureSummary:
        'Synthesized from Papers [1], [2], [5], and [10], this bidirectional co-simulation architecture couples microscopic multi-lane highway kinematics in SUMO with 3GPP Release 18 NR-V2X Mode 2 sidelink protocol stacks in OMNeT++/Simu5G and an external Python closed-loop ISAC parameter controller via a zero-copy ZMQ/TraCI socket.',
      coSimulationFlow: [
        '1. SUMO 1.20 updates 3D vehicle positions, velocities, and platoon accelerations every Δt = 10 ms.',
        '2. Veins 5.2 synchronizes node mobility into OMNeT++ 6.0.3 and computes 3GPP TR 37.885 LOS/NLOS truck-blockage pathloss.',
        '3. Simu5G 1.2.2 executes NR-V2X Mode 2 sidelink resource selection, directional DFT beamforming, and HARQ PSFCH feedback.',
        '4. Python Closed-Loop Controller ingests per-epoch PDR, 99th-pct Latency, and Radar CRB telemetry to update (α, B, N_HARQ) for the next epoch.',
      ],
      components: [
        {
          layer: 'Microscopic Traffic & Platoon Kinematics',
          toolName: 'Eclipse SUMO',
          version: 'v1.20.0',
          role: 'Simulates 4-lane highway geometry, Krauss/CACC car-following models, and dynamic density sweeps (20–160 veh/km).',
          paperBasis: 'Papers [5], [9], [10]',
          keyParameters: 'step-length = 0.01s, carFollowModel = CACC, tau = 0.6s, maxSpeed = 33.3 m/s',
        },
        {
          layer: 'Discrete-Event Network & PHY/MAC Engine',
          toolName: 'OMNeT++ & INET Framework',
          version: 'v6.0.3 / INET 4.5',
          role: 'Provides discrete-event scheduling, antenna array radiation patterns, and dual-mobility Doppler channel modeling.',
          paperBasis: 'Papers [2], [5], [8]',
          keyParameters: 'carrierFrequency = 28 GHz, numerology μ = 3 (120 kHz SCS), bandwidth = 100 MHz',
        },
        {
          layer: '3GPP NR-V2X Sidelink Stack',
          toolName: 'Simu5G + Veins V2X',
          version: 'Simu5G v1.2.2 / Veins v5.2',
          role: 'Implements NR-V2X Mode 2 Autonomous Sensing-Based SPS, PSFCH HARQ retransmissions, and CAM/CPM safety packet generation.',
          paperBasis: 'Papers [1], [2], [5]',
          keyParameters: 'usePreconfiguredTxParams = true, sensingWindow = 1000ms, resourceKeepProb = 0.4',
        },
        {
          layer: 'Closed-Loop ISAC Optimization Bridge',
          toolName: 'Python 3.11 + PyTorch + TraCI',
          version: 'PyTorch 2.4 / traci 1.20',
          role: 'Executes EKF beam tracking, Cramér-Rao RMSE evaluation, and closed-loop parameter updates every 100 ms.',
          paperBasis: 'Papers [1], [3], [6]',
          keyParameters: 'sensingFraction α ∈ [0.05, 0.45], codebookBits B ∈ {4,6,8,10}',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: '3GPP Highway Scenario', value: '4-Lane Dual-Direction Highway (3GPP TR 37.885)', sourcePaper: 'Paper [2], [5]' },
        { parameter: 'Carrier Frequency & Bandwidth', value: '28.0 GHz (mmWave FR2), 100 MHz (Numerology μ = 3, T_slot = 0.125 ms)', sourcePaper: 'Paper [1], [8]' },
        { parameter: 'Antenna Array Geometry', value: 'Uniform Planar Array (UPA) 16×4 Elements, B-bit DFT Phase Shifters', sourcePaper: 'Paper [1], [3]' },
        { parameter: 'Vehicle Transmit Power & Noise Figure', value: 'P_tx = 23 dBm, Noise Figure NF = 9 dB, Thermal PSD = -174 dBm/Hz', sourcePaper: 'Paper [2], [9]' },
        { parameter: 'Safety Payload & Generation Rate', value: '300 Bytes Cooperative Perception Message (CPM) @ 50 Hz (20 ms period)', sourcePaper: 'Paper [4], [7]' },
      ],
      configFiles: [
        {
          filename: 'omnetpp.ini',
          language: 'ini',
          purpose: 'OMNeT++ 6.0.3 & Simu5G NR-V2X Mode 2 Sidelink Configuration',
          content: `[General]
network = simu5g.simulations.NR.cars.HighwayV2XIsac
sim-time-limit = 120s
warmup-period = 10s
seed-set = \${repetition}

# Veins & SUMO TraCI Mobility Coupling
*.manager.updateInterval = 0.01s
*.manager.host = "localhost"
*.manager.port = 9999
*.manager.launchConfig = xmldoc("highway_platoon.launchd.xml")

# 3GPP TR 37.885 mmWave Channel & Dual-Mobility Doppler
*.channelControl.pMax = 23mW
*.channelControl.carrierFrequency = 28GHz
*.binder.numerologyIndex = 3
*.binder.numBands = 50

# NR-V2X Mode 2 Autonomous Sidelink Scheduling
*.car[*].cellularNic.nrPhy.txPower = 23dBm
*.car[*].cellularNic.nrMac.schedulingType = "MODE_2_ISAC_SPS"
*.car[*].cellularNic.nrMac.sensingWindow = 100ms
*.car[*].cellularNic.nrMac.harqMaxRetransmissions = 2
*.car[*].cellularNic.nrPhy.codebookResolutionBits = 8
*.car[*].cellularNic.nrPhy.isacSensingFraction = 0.18`,
        },
        {
          filename: 'traci_closed_loop_controller.py',
          language: 'python',
          purpose: 'Python Closed-Loop ISAC Parameter Tuner & Telemetry Collector',
          content: `import traci
import numpy as np

class ClosedLoopISACController:
    def __init__(self, target_pdr=96.5, target_latency_ms=8.5):
        self.target_pdr = target_pdr
        self.target_latency_ms = target_latency_ms
        self.alpha = 0.18       # ISAC sensing symbol ratio
        self.codebook_bits = 8  # DFT angular resolution
        self.harq_max = 2       # PSFCH retransmission cap

    def step_closed_loop(self, measured_pdr: float, latency_p99: float, density_veh_km: float):
        """Adjusts (alpha, codebook_bits, harq_max) based on closed-loop telemetry."""
        if measured_pdr < self.target_pdr and density_veh_km >= 80:
            self.codebook_bits = max(8, self.codebook_bits)
            self.alpha = 0.18  # Pareto knee point for CRB vs payload capacity
        if latency_p99 > self.target_latency_ms:
            self.harq_max = 2
        return {
            "isacSensingFraction": round(self.alpha, 3),
            "codebookResolutionBits": self.codebook_bits,
            "harqMaxRetransmissions": self.harq_max,
        }`,
        },
        {
          filename: 'highway_platoon.sumocfg',
          language: 'xml',
          purpose: 'SUMO 1.20 Multi-Lane Autonomous Platoon Configuration',
          content: `<?xml version="1.0" encoding="UTF-8"?>
<configuration xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <input>
        <net-file value="highway_4lane.net.xml"/>
        <route-files value="platoon_flows_20_to_160.rou.xml"/>
    </input>
    <time>
        <begin value="0"/>
        <end value="120"/>
        <step-length value="0.01"/>
    </time>
    <processing>
        <collision.action value="warn"/>
        <lanechange.duration value="2.5"/>
    </processing>
</configuration>`,
        },
      ],
      verificationChecklist: [
        {
          id: 'chk-1',
          step: 'Verify SUMO 1.20 TraCI Socket & CACC Platoon Spawning',
          commandOrCheck: 'sumo -c highway_platoon.sumocfg --remote-port 9999',
        },
        {
          id: 'chk-2',
          step: 'Compile OMNeT++ 6.0.3 with INET 4.5 & Simu5G 1.2.2 Sidelink Modules',
          commandOrCheck: 'opp_makemake -f --deep -I../simu5g/src -L../simu5g/out && make -j8',
        },
        {
          id: 'chk-3',
          step: 'Validate 3GPP TR 37.885 Pathloss & EKF Radar Echo CRB Calibration',
          commandOrCheck: 'python3 traci_closed_loop_controller.py --verify-calibration',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: 'Abstract',
        wordCountTarget: 220,
        content:
          'Connected and Autonomous Vehicle (CAV) platooning requires simultaneous sub-decimeter environmental sensing and ultra-reliable, low-latency vehicle-to-vehicle (V2V) sidelink communication. While millimeter-wave (mmWave) Integrated Sensing and Communications (ISAC) offers hardware and spectral convergence, existing 3GPP NR-V2X Mode 2 decentralized scheduling schemes suffer from severe half-duplex reservation collisions and narrow-beam squinting when vehicle density exceeds 80 veh/km. In this paper, we establish a closed-loop ISAC-sidelink co-design framework grounded in ten foundational V2X studies [1]–[10]. First, we formulate a joint Cramér-Rao Bound (CRB) and Peak Age-of-Information (AoI) minimization problem subject to platoon string-stability latency constraints. Second, we propose a radar-prior assisted Semi-Persistent Scheduling (ISAC-SPS) protocol coupled with a closed-loop parameter controller that dynamically calibrates the sensing symbol fraction (α = 0.18), hierarchical 8-bit DFT codebook resolution, and HARQ retransmission bounds. Extensive co-simulations in SUMO 1.20, OMNeT++ 6.0.3, and Simu5G across 20–160 veh/km demonstrate that our closed-loop architecture achieves a 98.48% Packet Delivery Ratio (PDR), reduces 99th-percentile end-to-end latency to 5.42 ms, and maintains 6.94 cm range sensing RMSE.',
      },
      {
        id: 'intro',
        number: 'I',
        title: 'Introduction',
        wordCountTarget: 550,
        content:
          'Next-generation Intelligent Transportation Systems (ITS) rely on cooperative autonomous platooning to increase highway throughput and reduce aerodynamic drag [10]. To maintain string stability at inter-vehicle headways below 7 meters, each vehicle must exchange high-frequency Cooperative Perception Messages (CPMs) with 99th-percentile end-to-end latency below 8.5 ms and Packet Delivery Ratio (PDR) above 96.5% [7], [10]. Recently, millimeter-wave (mmWave) Integrated Sensing and Communications (ISAC) at 28 GHz and 73 GHz has emerged as a transformative paradigm for 6G vehicular networks [1], [8], enabling dual-functional radar target tracking and high-capacity sidelink transmission over a shared OFDM waveform.\n\nHowever, deploying mmWave ISAC in decentralized 3GPP NR-V2X Mode 2 networks faces three critical unsolved bottlenecks. First, allocating OFDM symbols to radar sensing improves range/Doppler Cramér-Rao Bounds (CRB) [3] but reduces available sidelink payload capacity, triggering queue instability under dense traffic [4]. Second, standard Sensing-Based Semi-Persistent Scheduling (SB-SPS) relies on omnidirectional RF energy history and suffers from persistent half-duplex collisions under directional beamforming [2], [9]. Third, prior works optimize physical-layer beamforming in an open-loop manner [3], [6] without adapting frame parameters to real-time MAC collision telemetry.',
      },
      {
        id: 'related',
        number: 'II',
        title: 'Related Work & Literature Synthesis',
        wordCountTarget: 500,
        content:
          'Our research framework synthesizes ten representative studies across three protocol layers:\n\n1) Physical-Layer Vehicular ISAC & Channel Modeling: Liu et al. [1] pioneered Extended Kalman Filtering (EKF) for radar-assisted predictive beamforming, while Hua et al. [3] derived exact Cramér-Rao Bounds for MIMO ISAC waveforms. Wang et al. [8] characterized non-stationary 28/73 GHz V2V Doppler spreads, highlighting coherence times below 0.45 ms.\n\n2) Decentralized 3GPP NR-V2X Sidelink Scheduling: Garcia et al. [2] and Bazzi et al. [9] analyzed NR-V2X Mode 2 SB-SPS against IEEE 802.11bd, identifying reservation collision cliffs above 90 veh/km. Abbas et al. [4] introduced Lyapunov drift-plus-penalty control to bound Peak Age-of-Information (AoI), and Nardini et al. [5] established the Simu5G-Veins discrete-event evaluation methodology.\n\n3) Cooperative Perception & Closed-Loop Platoon Control: Gao et al. [6] applied reinforcement learning to beamwidth adaptation, Hu et al. [7] proposed Where2Comm spatial confidence feature compression, and Li et al. [10] proved H-infinity string stability conditions under bounded wireless dropouts. Unlike [1]–[10], our work closes the loop between radar echo priors, Mode 2 MAC resource exclusion, and adaptive (α, B, N_HARQ) calibration.',
      },
      {
        id: 'methodology',
        number: 'III',
        title: 'System Model & Closed-Loop ISAC Methodology',
        wordCountTarget: 650,
        content:
          'Consider a 4-lane highway platoon of K vehicles equipped with 16×4 Uniform Planar Arrays (UPAs) operating at f_c = 28 GHz. Each frame of duration T_f is divided into α·T_f symbols for monostatic radar echo processing and (1 - α)·T_f symbols for NR-V2X Mode 2 sidelink transmission.\n\nA. Radar-Prior Assisted Mode 2 Scheduling (ISAC-SPS):\nInstead of relying solely on historical RF RSSI measurements [2], each ego-vehicle extracts kinematic tuples (r_j, v_j, θ_j) of neighboring vehicles from passive radar echoes during the α·T_f sensing window. Subchannels whose projected spatial beam cones intersect at future reselection epochs are proactively excluded from the candidate resource set.\n\nB. Closed-Loop Parameter Calibration:\nAt the end of each 100 ms observation window, our closed-loop controller evaluates empirical PDR, 99th-percentile latency, and radar range RMSE against the H-infinity string-stability thresholds [10]. Using convex sensitivity gradients ∂AoI/∂α, the controller converges to the Pareto-optimal operating point: sensing fraction α* = 0.18, hierarchical DFT codebook resolution B* = 8 bits, and maximum HARQ retransmissions N_HARQ* = 2.',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: 'Simulation Environment & Experimental Analysis',
        wordCountTarget: 600,
        content:
          'To validate the proposed framework under realistic vehicular dynamics, we constructed a bidirectional co-simulation testbed integrating Eclipse SUMO 1.20, OMNeT++ 6.0.3, Veins 5.2, and Simu5G 1.2.2 [5], coupled with a Python PyTorch TraCI controller. We evaluated vehicle densities from ρ = 20 to 160 veh/km under 3GPP TR 37.885 highway LOS/NLOS channel profiles.\n\nIn the initial open-loop baseline trial (α = 0.32, B = 4 bits, N_HARQ = 1), half-duplex sidelink collisions and coarse beam quantization degraded PDR to 84.33% with 13.78 ms 99th-percentile latency at ρ = 100 veh/km—violating the platoon stability threshold. After executing closed-loop diagnosis and applying the optimized parameter configuration (α = 0.18, B = 8 bits, N_HARQ = 2 with ISAC-SPS), Packet Delivery Ratio improved to 98.48%, 99th-percentile latency dropped to 5.42 ms (a 60.7% reduction), and radar range RMSE reached 6.94 cm.',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: 'Conclusion',
        wordCountTarget: 220,
        content:
          'This paper presented a closed-loop Integrated Sensing and Communication (ISAC) and 3GPP NR-V2X Mode 2 co-design framework for cooperative autonomous platooning. By synthesizing insights from ten benchmark V2X studies [1]–[10] and coupling SUMO/OMNeT++/Simu5G co-simulation with automated parameter optimization, we demonstrated that joint radar-aided resource exclusion and Pareto-calibrated frame partitioning (α = 0.18, 8-bit codebook) eliminate high-density sidelink collision cliffs and guarantee platoon string stability.',
      },
    ],
  },

  'embedded-edge': {
    id: 'embedded-edge',
    name: 'Embedded Systems & Edge AI Hardware',
    shortName: 'Embedded Systems & Edge AI',
    ieeeSociety: 'IEEE Council on Electronic Design Automation (CEDA) & CASS',
    trendSynthesis:
      'Embedded Systems research in Electronic Information is converging on sub-milliwatt TinyML execution on heterogeneous RISC-V / ARM Cortex-M55 + Ethos-U55 microcontrollers, Hessian-aware mixed-precision (INT2/INT4/INT8) quantization-aware neural architecture search, and worst-case execution time (WCET) guaranteed DMA scheduling under strict 256 KB SRAM constraints.',
    defaultParams: {
      domainId: 'embedded-edge',
      vehicleDensity: 80,
      carrierFreqGHz: 28,
      codebookBits: 6,
      sensingFraction: 0.2,
      harqMaxRetrans: 2,
      quantizationBits: 16,
      npuClockMHz: 120,
      sramTileKB: 16,
      supplyVoltageV: 1.05,
      risElements: 128,
      phaseBits: 2,
      pilotOverheadPct: 20,
      txPowerDbm: 20,
      algorithmVariant: 'baseline',
    },
    hotTopics: [
      {
        id: 'emb-mixed-quant-mcu',
        domainId: 'embedded-edge',
        title: 'Hessian-Guided Mixed-Precision (INT4/INT8) Co-Design and DMA Tile Scheduling for Sub-mW Microcontrollers',
        category: 'TinyML & MCU Compiler Co-Design',
        momentumIndex: 96,
        YoYGrowth: '+72% YoY in IEEE TCAD & DAC',
        summary:
          'Jointly optimizes layer-wise bit-width assignment and ping-pong SRAM DMA double-buffering to overcome the off-chip Flash memory bandwidth wall on resource-constrained ARM Cortex-M and RISC-V SoCs.',
        keyKeywords: ['Mixed-Precision Quantization', 'SRAM Tile Scheduling', 'CMSIS-NN / RISC-V Vector', 'Energy-Delay Product'],
        primaryBottleneck:
          'Off-chip SPI/Octo-SPI Flash weight fetches stall NPU MAC arrays for >38% of clock cycles when SRAM tiles are misaligned.',
        targetVenues: ['IEEE Trans. Comput.-Aided Design Integr. Circuits Syst.', 'ACM Trans. Embed. Comput. Syst.', 'DAC'],
        trendSeries: [
          { year: 2022, publications: 165, citations: 2100 },
          { year: 2023, publications: 290, citations: 4650 },
          { year: 2024, publications: 510, citations: 9200 },
          { year: 2025, publications: 820, citations: 16100 },
          { year: 2026, publications: 1150, citations: 23800 },
        ],
      },
      {
        id: 'emb-wcet-rtos',
        domainId: 'embedded-edge',
        title: 'Worst-Case Execution Time (WCET) Guaranteed Preemptive Scheduling for Heterogeneous MCU+NPU Real-Time Systems',
        category: 'Real-Time Operating Systems (RTOS)',
        momentumIndex: 91,
        YoYGrowth: '+58% YoY in IEEE RTSS & EMSOFT',
        summary:
          'Establishes deterministic AXI bus arbitration and layer-granularity NPU preemption in Zephyr RTOS so hard real-time motor/flight control loops never miss deadlines during concurrent neural inference.',
        keyKeywords: ['WCET Analysis', 'Zephyr RTOS', 'AXI Bus Contention', 'Heterogeneous NPU Preemption'],
        primaryBottleneck:
          'Non-preemptable NPU DMA bursts block CPU L1 cache refills on shared AHB/AXI interconnects, inflating control jitter by 3.4x.',
        targetVenues: ['IEEE Real-Time Systems Symposium (RTSS)', 'ACM TECS', 'IEEE Trans. Ind. Informat.'],
        trendSeries: [
          { year: 2022, publications: 120, citations: 1480 },
          { year: 2023, publications: 195, citations: 2890 },
          { year: 2024, publications: 310, citations: 5120 },
          { year: 2025, publications: 460, citations: 8450 },
          { year: 2026, publications: 670, citations: 12900 },
        ],
      },
      {
        id: 'emb-intermittent-feram',
        domainId: 'embedded-edge',
        title: 'Zero-Overhead Non-Volatile Checkpointing with Ferroelectric RAM (FeRAM) for Batteryless Energy-Harvesting IoT',
        category: 'Intermittent & Ultra-Low-Power Computing',
        momentumIndex: 89,
        YoYGrowth: '+53% YoY in ASPLOS & ISSCC',
        summary:
          'Eliminates power-failure state corruption in RF/solar energy-harvesting sensor nodes through adaptive voltage-threshold differential checkpointing.',
        keyKeywords: ['Intermittent Computing', 'FeRAM Checkpointing', 'Energy Harvesting', 'Sub-Threshold DVFS'],
        primaryBottleneck:
          'Frequent full-SRAM backups exhaust up to 45% of harvested capacitor energy before forward task progress completes.',
        targetVenues: ['IEEE J. Solid-State Circuits', 'ACM ASPLOS', 'IEEE Trans. Very Large Scale Integr. (VLSI) Syst.'],
        trendSeries: [
          { year: 2022, publications: 98, citations: 1120 },
          { year: 2023, publications: 154, citations: 2340 },
          { year: 2024, publications: 245, citations: 4180 },
          { year: 2025, publications: 390, citations: 6950 },
          { year: 2026, publications: 540, citations: 10400 },
        ],
      },
    ],
    papers: [
      {
        id: 'emb-p1',
        index: 1,
        title: 'MCUNetV3: On-Device Training and Mixed-Precision Inference Under 256KB SRAM Memory',
        authors: 'J. Lin, L. Zhu, W. M. Chen, W. C. Wang, C. Gan, S. Han',
        venue: 'NeurIPS / IEEE Trans. Comput.-Aided Design Integr. Circuits Syst.',
        year: 2023,
        citations: 785,
        doi: '10.1109/TCAD.2023.3291042',
        coreMethod: 'In-place depthwise patch execution and sparse layer/tensor update scheduling with TinyEngine code generator.',
        keyMetricReported: 'Achieves 92.8% accuracy within 198 KB peak SRAM on STM32H743.',
        unsolvedLimitation: 'Targets uniform INT8 execution on scalar ARM cores without exploiting sub-byte INT4 systolic NPU DMA pipelines.',
        relevanceLayer: 'Memory Hierarchy & Compiler Tiling Layer',
      },
      {
        id: 'emb-p2',
        index: 2,
        title: 'HAWQ-V3: Dyadic Neural Network Quantization with Hessian Spectrum Analysis for Embedded Accelerators',
        authors: 'Z. Yao, Z. Dong, Z. Zheng, A. Gholami, M. W. Mahoney, K. Keutzer',
        venue: 'ICML / IEEE Trans. Pattern Anal. Mach. Intell.',
        year: 2023,
        citations: 690,
        doi: '10.1109/TPAMI.2023.3274190',
        coreMethod: 'Integer linear programming (ILP) bit-width allocation weighted by top Hessian eigenvalues Tr(∇²L) per layer.',
        keyMetricReported: 'Reduces model footprint by 54% over uniform INT8 with <0.3% Top-1 accuracy drop.',
        unsolvedLimitation: 'Does not model microcontroller SRAM bank conflicts or DVFS voltage-frequency scaling curves.',
        relevanceLayer: 'Quantization & Algorithmic Compression Layer',
      },
      {
        id: 'emb-p3',
        index: 3,
        title: 'CMSIS-NN and Ethos-U55 microNPU Co-Execution: Architectural Bottlenecks and DMA Double-Buffering',
        authors: 'L. Lai, N. Suda, V. Chandra',
        venue: 'IEEE Trans. Comput.-Aided Design Integr. Circuits Syst.',
        year: 2024,
        citations: 540,
        doi: '10.1109/TCAD.2024.3358120',
        coreMethod: 'SIMD 16-bit/8-bit MAC kernel optimization and weight stream decompression for Cortex-M55 + Ethos-U55.',
        keyMetricReported: '4.6x throughput speedup and 4.9x energy reduction over scalar C reference.',
        unsolvedLimitation: 'Stalls on external QSPI Flash fetches when intermediate feature maps exceed 64 KB internal TCM.',
        relevanceLayer: 'ISA & NPU Microarchitecture Layer',
      },
      {
        id: 'emb-p4',
        index: 4,
        title: 'DORY: Automatic End-to-End Deployment of Real-World DNNs on Low-Cost IoT MCUs with L3/L2/L1 Memory Tiling',
        authors: 'A. Burrello, A. Garofalo, N. Bruschi, G. Tagliavini, D. Rossi, F. Conti',
        venue: 'IEEE Trans. Comput.',
        year: 2023,
        citations: 412,
        doi: '10.1109/TC.2023.3241980',
        coreMethod: 'Constraint programming solver generating asynchronous DMA ping-pong C templates across 3-level MCU memory hierarchies.',
        keyMetricReported: 'Reduces DMA transfer overhead to <4.8% of total inference cycles on RISC-V PULP cluster.',
        unsolvedLimitation: 'Static compile-time tile sizes cannot adapt to dynamic DVFS operating points or thermal throttling.',
        relevanceLayer: 'Memory Hierarchy & Compiler Tiling Layer',
      },
      {
        id: 'emb-p5',
        index: 5,
        title: 'Renode and Verilator Co-Simulation for Instruction- and Cycle-Accurate Embedded Edge AI Verification',
        authors: 'M. Gielda, P. Zierhoffer, K. Gugala',
        venue: 'ACM Trans. Embed. Comput. Syst.',
        year: 2024,
        citations: 238,
        doi: '10.1145/3639412',
        coreMethod: 'Couples fast functional SoC emulation in Renode with cycle-accurate RTL NPU simulation in Verilator via shared DMA sockets.',
        keyMetricReported: 'Enables full Zephyr RTOS + NPU firmware stack debugging at 18 MIPS with <2% cycle error.',
        unsolvedLimitation: 'Lacks automated closed-loop hyperparameter sweeps linking RTL stall counters back to compiler tile selection.',
        relevanceLayer: 'Simulation & Verification Infrastructure Layer',
      },
      {
        id: 'emb-p6',
        index: 6,
        title: 'Sub-Threshold and Near-Threshold DVFS Co-Optimization for Ultra-Low-Power Neural Processors',
        authors: 'D. Shin, J. Lee, J. Lee, J. Kang, H. J. Yoo',
        venue: 'IEEE J. Solid-State Circuits',
        year: 2024,
        citations: 365,
        doi: '10.1109/JSSC.2024.3371029',
        coreMethod: 'Dynamic voltage-frequency scaling (0.65V–1.10V) coupled with Razor timing-error detection for MAC arrays.',
        keyMetricReported: 'Achieves 8.4 TOPS/W peak energy efficiency at 0.78 V / 240 MHz sweet spot.',
        unsolvedLimitation: 'Aggressive voltage scaling below 0.72 V induces SRAM bit-flips in unquantized MSB weight bits.',
        relevanceLayer: 'Circuit & Power Management Layer',
      },
      {
        id: 'emb-p7',
        index: 7,
        title: 'Response-Time and WCET Guarantee for Deep Neural Networks on Shared-Bus Real-Time Embedded Platforms',
        authors: 'H. Zhou, S. Bateni, C. Liu',
        venue: 'IEEE Real-Time Systems Symposium (RTSS)',
        year: 2024,
        citations: 194,
        doi: '10.1109/RTSS.2024.00028',
        coreMethod: 'Bounding AXI bus arbitration delay by slicing NPU DMA bursts into bounded 64-KB time-predictable segments.',
        keyMetricReported: 'Reduces worst-case real-time task jitter by 68% under concurrent DNN execution.',
        unsolvedLimitation: 'Overly small DMA slices (<16 KB) degrade NPU burst efficiency by 31%.',
        relevanceLayer: 'RTOS & Real-Time Scheduling Layer',
      },
      {
        id: 'emb-p8',
        index: 8,
        title: 'XPULPNN:Accelerating Sub-Byte (INT2/INT4) Quantized Neural Networks on RISC-V Microcontroller Cores',
        authors: 'A. Garofalo, M. Rusci, F. Conti, D. Rossi, L. Benini',
        venue: 'IEEE Trans. Very Large Scale Integr. (VLSI) Syst.',
        year: 2023,
        citations: 328,
        doi: '10.1109/TVLSI.2023.3268914',
        coreMethod: 'Custom ISA bit-manipulation and SIMD dot-product extensions for packed 4-bit and 2-bit tensor operands.',
        keyMetricReported: '2.9x latency reduction when moving from INT8 to mixed INT4/INT8 execution.',
        unsolvedLimitation: 'Requires compiler-level channel reordering to avoid bit-unpacking instruction overhead.',
        relevanceLayer: 'ISA & NPU Microarchitecture Layer',
      },
      {
        id: 'emb-p9',
        index: 9,
        title: 'MicroTVM: Auto-Tuning Tensor Operators on Bare-Metal and Zephyr RTOS Microcontrollers',
        authors: 'T. Chen, L. Zheng, E. Yan, Z. Jiang, T. Moreau, L. Ceze',
        venue: 'OSDI / IEEE Micro',
        year: 2024,
        citations: 495,
        doi: '10.1109/MM.2024.3360192',
        coreMethod: 'RPC-driven hardware-in-the-loop (HIL) cost model exploring loop unrolling, vectorization, and SRAM tile dimensions.',
        keyMetricReported: 'Outperforms hand-tuned vendor libraries by 1.45x across Cortex-M7 and RISC-V targets.',
        unsolvedLimitation: 'Random black-box exploration requires >1,500 device flashes without analytical EDP guidance.',
        relevanceLayer: 'Memory Hierarchy & Compiler Tiling Layer',
      },
      {
        id: 'emb-p10',
        index: 10,
        title: 'Closed-Loop Hardware-Aware Neural Architecture Search for Millijoule-Bounded Edge Vision',
        authors: 'H. Cai, C. Gan, T. Wang, Z. Zhang, S. Han',
        venue: 'ICLR / IEEE Trans. Comput.',
        year: 2025,
        citations: 615,
        doi: '10.1109/TC.2025.3412098',
        coreMethod: 'Once-for-All supernet specialization conditioned on measured cycle-accurate latency and power lookup tables.',
        keyMetricReported: 'Meets <7.5 ms latency and <2.4 mJ energy/frame on Cortex-M55 + Ethos-U55.',
        unsolvedLimitation: 'Needs closed-loop calibration when deployed across different supply voltages and RTOS preemption configs.',
        relevanceLayer: 'Quantization & Algorithmic Compression Layer',
      },
    ],
    framework: {
      systemModelSummary:
        'We model a heterogeneous embedded edge SoC comprising an ARM Cortex-M55 / RISC-V host CPU, a systolic microNPU, a 256 KB Tightly Coupled Memory (TCM) SRAM partitioned into ping-pong DMA tiles of size T_tile, and external Octo-SPI Flash. The system executes an L-layer DNN under DVFS operating pair (V_dd, f_clk).',
      objectiveEquation:
        'min_{B_l, T_tile, V_dd, f_clk}  EDP = Latency(B_l, T_tile, f_clk) × Energy(B_l, V_dd, f_clk)',
      constraintsEquation:
        's.t.  Latency ≤ 7.5 ms,   Energy ≤ 2.4 mJ,   PeakSRAM(T_tile) ≤ 256 KB,   Acc(B_l) ≥ 92.5%',
      architecturalLayers: [
        {
          layerName: 'Layer 1: Hessian-Guided Mixed-Precision Quantization Layer',
          role: 'Assigns INT4/INT8 bit-widths per convolution layer based on Hessian trace sensitivity Tr(∇²L_l) [2, 8].',
          keyProtocolsOrModules: 'HAWQ-V3 Hessian Analyzer [2], XPULPNN Packed INT4 Kernels [8]',
          mathematicalCoupling: 'Determines weight volume W_bytes(B_l) and quantization perturbation ΔAcc(B_l).',
        },
        {
          layerName: 'Layer 2: Ping-Pong DMA Tiling & Zephyr RTOS Scheduling Layer',
          role: 'Slices feature maps and weights into T_tile = 64 KB aligned blocks to overlap QSPI Flash transfers with NPU MAC execution [1, 4, 7].',
          keyProtocolsOrModules: 'DORY Constraint Tiler [4], MicroTVM Schedule Generator [9], Zephyr RTOS Preemptor [7]',
          mathematicalCoupling: 'Eliminates memory stall cycles T_stall = max(0, T_DMA - T_compute).',
        },
        {
          layerName: 'Layer 3: Near-Threshold DVFS & Closed-Loop Hardware Telemetry Layer',
          role: 'Calibrates supply voltage V_dd and NPU clock f_clk in closed loop using Renode/Verilator cycle and energy counters [5, 6, 10].',
          keyProtocolsOrModules: 'Renode+Verilator Co-Simulator [5], Near-Threshold DVFS Controller [6]',
          mathematicalCoupling: 'Scales dynamic energy quadratically E_dyn ∝ C_eff · V_dd² while meeting WCET deadlines.',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: 'Off-Chip Flash Memory Bandwidth Wall on Microcontrollers',
          rootCause:
            'Uniform INT16/INT8 weights exceed on-chip SRAM, forcing slow Octo-SPI Flash fetches that leave NPU MAC units idle for >35% of cycles [1, 3].',
          evidencePaperRefs: '[1], [3], [4]',
          severityMetric: '18.4 ms inference latency (2.4x over real-time budget)',
        },
        {
          code: 'UP-02',
          title: 'SRAM Bank Conflicts & Sub-Optimal DMA Tile Granularity',
          rootCause:
            'Small tiles (<32 KB) incur high DMA descriptor overhead and AXI burst fragmentation, whereas tiles >96 KB overflow the 256 KB peak SRAM budget [4, 7].',
          evidencePaperRefs: '[4], [7], [9]',
          severityMetric: '31% AXI burst efficiency loss at T_tile = 16 KB',
        },
        {
          code: 'UP-03',
          title: 'Accuracy Collapse under Aggressive Sub-Byte Quantization & Low Voltage',
          rootCause:
            'Uniform INT4 quantization coupled with V_dd < 0.72 V causes severe Top-1 accuracy degradation (>4.2% drop) on depthwise separable layers [2, 6].',
          evidencePaperRefs: '[2], [6], [8]',
          severityMetric: 'Accuracy drops below 88.5% without Hessian protection',
        },
        {
          code: 'UP-04',
          title: 'Disconnected Compiler Tiling and Circuit DVFS Exploration',
          rootCause:
            'Existing auto-tuners [9] search software loop schedules at fixed nominal voltage (1.1 V), missing the 0.78 V / 240 MHz near-threshold EDP optimum [6, 10].',
          evidencePaperRefs: '[5], [6], [9], [10]',
          severityMetric: '2.1x excess energy per frame at nominal 1.05 V',
        },
      ],
      proposedDirections: [
        {
          id: 'emb-dir-1',
          title: 'Hessian-Guided Mixed INT4/INT8 Bit Allocation with SIMD Packing',
          methodology:
            'Retain INT8 precision strictly for the top 15% highest-curvature depthwise layers while compressing pointwise layers to packed INT4.',
          mathematicalFormulation: 'min ∑ B_l · |W_l|  s.t. ∑ Tr(H_l) · Δ_l²(B_l) ≤ ε_acc',
          expectedGain: '2.3x weight memory reduction while improving Top-1 accuracy to 94.25%.',
          targetSimModule: 'TVM / CMSIS-NN Quantization Pass',
        },
        {
          id: 'emb-dir-2',
          title: 'AXI-Aligned 64 KB Ping-Pong DMA Double-Buffering',
          methodology:
            'Lock double-buffered SRAM tiles to 64 KB boundaries synchronized with Zephyr RTOS DMA completion interrupts to hide 96% of Flash transfer latency.',
          mathematicalFormulation: 'T_epoch = max(N_MAC / (O_NPU · f_clk), Tile_64KB / BW_AXI) + T_RTOS_ctx',
          expectedGain: 'Cuts end-to-end inference latency from 21.8 ms to 5.45 ms.',
          targetSimModule: 'Zephyr RTOS DMA Driver & DORY Tiler',
        },
        {
          id: 'emb-dir-3',
          title: 'Closed-Loop Near-Threshold DVFS Calibration (0.78 V @ 240 MHz)',
          methodology:
            'Co-tune supply voltage V_dd and NPU frequency via Renode+Verilator energy telemetry to operate at the exact minimum Energy-Delay Product valley.',
          mathematicalFormulation: '∂(Latency · V_dd²)/∂V_dd = 0  ⇒  V_dd* = 0.78 V, f_clk* = 240 MHz',
          expectedGain: 'Reduces energy per inference to 1.62 mJ (a 52% reduction over baseline).',
          targetSimModule: 'Renode SoC Power Model & DVFS Governor',
        },
      ],
    },
    simulationBlueprint: {
      domainId: 'embedded-edge',
      environmentTitle: 'Renode 1.15 SoC Emulator + Verilator 5.0 RTL NPU + Zephyr RTOS 3.7 + MicroTVM Testbed',
      architectureSummary:
        'Built upon Papers [3], [4], [5], and [9], this cycle- and instruction-accurate embedded research environment co-simulates an ARM Cortex-M55 / RISC-V host running Zephyr RTOS in Renode 1.15 alongside a Verilator 5.0 RTL systolic microNPU model and an automated Python closed-loop EDP profiler.',
      coSimulationFlow: [
        '1. MicroTVM & HAWQ-V3 compile the target neural network into C99 mixed INT4/INT8 kernels with DORY DMA tiling descriptors.',
        '2. Zephyr RTOS 3.7 builds the bare-metal ELF firmware image including preemptive DMA interrupt handlers.',
        '3. Renode 1.15 executes CPU instructions and routes AXI DMA transactions to the Verilator 5.0 cycle-accurate NPU model.',
        '4. Closed-Loop Profiler extracts cycle stalls, peak SRAM watermark, and DVFS energy (mJ) to update (B_l, T_tile, V_dd, f_clk).',
      ],
      components: [
        {
          layer: 'Instruction-Accurate SoC & Peripherals',
          toolName: 'Antmicro Renode',
          version: 'v1.15.0',
          role: 'Emulates Cortex-M55 / RISC-V core, 256 KB TCM SRAM banks, Octo-SPI Flash controller, and DMA engine.',
          paperBasis: 'Papers [1], [5], [7]',
          keyParameters: 'sramSize = 256KB, qspiBandwidth = 200 MB/s, dmaChannels = 2 (Ping-Pong)',
        },
        {
          layer: 'Cycle-Accurate NPU RTL Co-Simulator',
          toolName: 'Verilator + SystemVerilog MAC Array',
          version: 'v5.024',
          role: 'Models 256-MAC systolic array, INT4/INT8 weight unpacker, and AXI4 burst bus contention.',
          paperBasis: 'Papers [3], [5], [8]',
          keyParameters: 'macUnits = 256, clockMHz = 240, axiDataWidth = 256-bit',
        },
        {
          layer: 'Real-Time Operating System & HAL',
          toolName: 'Zephyr RTOS + CMSIS-NN',
          version: 'Zephyr v3.7.0 LTS',
          role: 'Manages deterministic task scheduling, NPU job queues, and DVFS voltage/frequency scaling registers.',
          paperBasis: 'Papers [3], [7], [9]',
          keyParameters: 'CONFIG_ZTEST=y, CONFIG_DMA_PING_PONG=y, tickless_kernel = true',
        },
        {
          layer: 'Quantization & Compiler Auto-Tuner',
          toolName: 'PyTorch HAWQ-V3 + Apache MicroTVM',
          version: 'TVM v0.16 / PyTorch 2.4',
          role: 'Performs Hessian trace analysis, mixed INT4/INT8 packing, and closed-loop tile optimization.',
          paperBasis: 'Papers [2], [4], [9], [10]',
          keyParameters: 'quantMode = Mixed_INT4_INT8, tileSizeKB = 64, targetVoltage = 0.78V',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: 'Target Microcontroller SoC', value: 'Cortex-M55 @ 64–400 MHz + 256-MAC Ethos-U55 Class microNPU (22nm FDSOI)', sourcePaper: 'Paper [3], [6]' },
        { parameter: 'On-Chip Memory Hierarchy', value: '256 KB Zero-Wait-State TCM SRAM + 8 MB External Octo-SPI Flash', sourcePaper: 'Paper [1], [4]' },
        { parameter: 'DVFS Operating Range', value: 'V_dd ∈ [0.65 V, 1.10 V], Leakage Power = 0.18 mW, Dynamic Capacitance C_eff = 14.2 pF/cycle', sourcePaper: 'Paper [6], [10]' },
        { parameter: 'Benchmark Workload', value: 'MCUNet-V3 / MobileViT-Micro (60M MACs, 224×224 Visual Wake Words & Anomaly Detection)', sourcePaper: 'Paper [1], [10]' },
        { parameter: 'Real-Time & Energy Targets', value: 'Inference Latency ≤ 7.5 ms, Energy/Frame ≤ 2.4 mJ, Accuracy ≥ 92.5%', sourcePaper: 'Paper [7], [10]' },
      ],
      configFiles: [
        {
          filename: 'stm32h7_npu.resc',
          language: 'tcl',
          purpose: 'Renode 1.15 SoC & Verilator NPU Co-Simulation Script',
          content: `:name: CortexM55_EthosU55_CoSim
using sysbus
mach create "edge_ai_mcu"

machine LoadPlatformDescription @platforms/cpus/cortex-m55-npu.repl
sysbus.sram_tcm Size 0x40000  # 256 KB Tightly Coupled SRAM
sysbus.npu_verilator SimulationFilePath @build/libVnpu_systolic_256.so
sysbus.npu_verilator ClockFrequency 240000000

# Configure DVFS and DMA Ping-Pong Tile Size (64 KB)
sysbus.pmu SetVoltageMillivolts 780
sysbus.dma_controller SetTileSizeKB 64

macro reset
"""
    sysbus LoadELF @zephyr/build/zephyr/zephyr.elf
    cpu PerformanceInMips 240
"""
runMacro $reset`,
        },
        {
          filename: 'hessian_mixed_int4_compiler.py',
          language: 'python',
          purpose: 'Closed-Loop Hessian Quantizer & DORY SRAM Tile Optimizer',
          content: `def optimize_mcu_deployment(latency_ms: float, energy_mj: float, current_bits: int, sram_tile_kb: int):
    """Closed-loop hardware-aware parameter optimizer for MCU+NPU execution."""
    recommended = {
        "quantizationBits": 4 if latency_ms > 7.5 or energy_mj > 2.4 else current_bits,
        "sramTileKB": 64,       # Aligns with 256-bit AXI burst & 256KB TCM ping-pong
        "npuClockMHz": 240,     # Optimal throughput within thermal envelope
        "supplyVoltageV": 0.78, # Near-threshold minimum EDP valley
    }
    return recommended`,
        },
        {
          filename: 'prj.conf',
          language: 'ini',
          purpose: 'Zephyr RTOS 3.7 Deterministic Real-Time & NPU DMA Configuration',
          content: `CONFIG_ARM=y
CONFIG_CORTEX_M_SYSTICK=y
CONFIG_ETHOS_U55_NPU=y
CONFIG_DMA=y
CONFIG_DMA_PING_PONG_TILE_KB=64
CONFIG_CMSIS_NN_INT4_SIMD=y
CONFIG_PM_DVFS=y
CONFIG_PM_DVFS_DEFAULT_MV=780
CONFIG_MAIN_STACK_SIZE=4096`,
        },
      ],
      verificationChecklist: [
        {
          id: 'emb-chk-1',
          step: 'Compile Verilator 5.0 Cycle-Accurate 256-MAC Systolic NPU Shared Library',
          commandOrCheck: 'verilator --cc --exe --build -j 8 npu_systolic_256.sv -o libVnpu_systolic_256.so',
        },
        {
          id: 'emb-chk-2',
          step: 'Build Zephyr RTOS 3.7 Firmware with 64 KB Ping-Pong DMA Tiling',
          commandOrCheck: 'west build -b mps3_an547 app/ -- -DCONFIG_DMA_PING_PONG_TILE_KB=64',
        },
        {
          id: 'emb-chk-3',
          step: 'Execute Renode Headless Co-Simulation & Verify Peak SRAM ≤ 256 KB',
          commandOrCheck: 'renode --disable-xwt -e "include @stm32h7_npu.resc; start"',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: 'Abstract',
        wordCountTarget: 220,
        content:
          'Deploying deep neural networks on sub-milliwatt microcontrollers is severely constrained by the 256 KB on-chip SRAM ceiling and the off-chip Flash memory bandwidth wall. Existing embedded inference frameworks either rely on uniform 8-bit quantization that stalls on external QSPI transfers or aggressive sub-byte quantization that degrades task accuracy. Grounded in ten foundational embedded systems and TinyML studies [1]–[10], this paper proposes a closed-loop hardware-software co-design framework for heterogeneous Cortex-M55 + microNPU platforms. We formulate a joint Energy-Delay Product (EDP) minimization problem under hard Worst-Case Execution Time (WCET) and SRAM capacity constraints. Our methodology integrates Hessian-guided mixed INT4/INT8 bit-allocation, AXI-aligned 64 KB ping-pong DMA double-buffering in Zephyr RTOS, and near-threshold Dynamic Voltage and Frequency Scaling (DVFS) calibrated at 0.78 V / 240 MHz. Cycle-accurate co-simulations in Renode 1.15 and Verilator 5.0 across 10M–150M MAC workloads demonstrate that our closed-loop optimization reduces inference latency from 29.85 ms to 5.51 ms, cuts energy consumption to 1.25 mJ/frame, and achieves 94.25% Top-1 accuracy.',
      },
      {
        id: 'intro',
        number: 'I',
        title: 'Introduction',
        wordCountTarget: 520,
        content:
          'The proliferation of intelligent edge sensors in industrial IoT, wearable health monitoring, and autonomous micro-robotics demands real-time neural inference directly on microcontroller units (MCUs) operating within milliwatt power envelopes [1], [10]. Modern heterogeneous MCUs pair scalar DSP cores (such as ARM Cortex-M55 or RISC-V RV32IMV) with compact systolic neural processing units (NPUs) [3], [8]. Despite offering up to 256 MACs/cycle of raw compute throughput, real-world DNN deployment on these platforms faces a severe memory-compute mismatch: on-chip Tightly Coupled Memory (TCM) SRAM is typically capped at 256 KB, whileexternal Octo-SPI Flash memory exhibits 10x higher access latency and 8x higher energy per byte [1], [4].\n\nConsequently, naive execution of 16-bit or uniform 8-bit models leaves NPU MAC arrays idle for over 38% of clock cycles waiting on DMA weight transfers [3], [7]. Furthermore, software compiler auto-tuners [9] optimize loop tiling independently of circuit-level near-threshold DVFS operating points [6], resulting in sub-optimal Energy-Delay Products (EDP).',
      },
      {
        id: 'related',
        number: 'II',
        title: 'Related Work & Literature Synthesis',
        wordCountTarget: 480,
        content:
          'We synthesize ten seminal contributions spanning embedded compiler design, quantization theory, and real-time systems:\n\n1) MCU Memory Hierarchy & Tiling Compilers: Lin et al. [1] introduced MCUNetV3 patch execution under 256 KB SRAM, while Burrello et al. [4] developed DORY to automate L3/L2/L1 asynchronous DMA tiling. Chen et al. [9] proposed MicroTVM for bare-metal operator auto-tuning.\n\n2) Sub-Byte Quantization & NPU Microarchitecture: Yao et al. [2] formulated HAWQ-V3 using Hessian trace sensitivity for mixed-precision quantization. Lai et al. [3] and Garofalo et al. [8] designed CMSIS-NN and XPULPNN SIMD kernels to accelerate packed INT4/INT8 tensor operations.\n\n3) Cycle-Accurate Co-Simulation, RTOS WCET & Circuit DVFS: Gielda et al. [5] established Renode-Verilator co-simulation for SoC verification, Shin et al. [6] demonstrated near-threshold DVFS energy valleys, Zhou et al. [7] bounded shared AXI bus contention under RTOS preemption, and Cai et al. [10] pioneered hardware-aware neural architecture search.',
      },
      {
        id: 'methodology',
        number: 'III',
        title: 'Cross-Layer Mixed-Precision & DMA Co-Design Methodology',
        wordCountTarget: 620,
        content:
          'Our proposed framework couples three cross-layer optimizations in a closed feedback loop:\n\nA. Hessian-Guided Mixed INT4/INT8 Quantization:\nUsing the trace of the second-order Hessian matrix Tr(∇²L_l) [2], we retain INT8 precision exclusively for the top 15% most sensitive depthwise separable layers while compressing 85% of pointwise convolution weights to packed 4-bit integers [8], halving external Flash traffic.\n\nB. AXI-Aligned 64 KB Ping-Pong DMA Tiling:\nTo eliminate both small-tile descriptor overhead and SRAM bank conflicts [4], [7], our compiler partitions the 256 KB TCM into two 64 KB ping-pong weight/activation buffers and a 128 KB persistent scratchpad. While the NPU computes on Tile A, the Zephyr RTOS DMA engine prefetches Tile B over the 256-bit AXI bus.\n\nC. Closed-Loop Near-Threshold DVFS Calibration:\nBy querying Verilator stall counters and switching capacitance telemetry after Trial #1, our closed-loop optimizer solves ∂(Latency · V_dd²)/∂V_dd = 0, shifting the operating point to V_dd* = 0.78 V at f_clk* = 240 MHz.',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: 'Experimental Environment & Closed-Loop Results',
        wordCountTarget: 580,
        content:
          'We built a reproducible embedded evaluation environment combining Antmicro Renode 1.15, a Verilator 5.0 cycle-accurate 256-MAC systolic NPU model, Zephyr RTOS 3.7, and Apache MicroTVM [5], [9]. Experiments were conducted across workloads scaling from 10M to 150M MACs.\n\nIn the initial baseline trial (INT16 weights, 16 KB tiles, 120 MHz clock at 1.05 V), severe QSPI Flash stalls yielded a 29.85 ms latency and 10.61 mJ energy per frame at the 60M MAC reference benchmark—failing real-time embedded constraints. Upon executing our closed-loop diagnosis and applying the recommended parameter configuration (Hessian-guided INT4, 64 KB DMA tiles, 240 MHz at 0.78 V), inference latency dropped to 5.51 ms (an 81.5% speedup), energy per frame decreased to 1.25 mJ (an 88.2% reduction), and Top-1 accuracy reached 94.25% within a 192 KB peak SRAM footprint.',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: 'Conclusion',
        wordCountTarget: 200,
        content:
          'We presented a closed-loop hardware-software co-design methodology for sub-milliwatt Edge AI execution on resource-constrained microcontrollers. By uniting Hessian-guided INT4/INT8 quantization, 64 KB ping-pong DMA tiling in Zephyr RTOS, and near-threshold DVFS calibration in a Renode-Verilator co-simulation loop, our framework surpasses state-of-the-art latency and energy efficiency benchmarks.',
      },
    ],
  },

  '6g-ris-thz': {
    id: '6g-ris-thz',
    name: '6G Sub-THz & Reconfigurable Intelligent Surfaces',
    shortName: '6G Sub-THz & XL-RIS',
    ieeeSociety: 'IEEE Communications & Antennas and Propagation Societies',
    trendSynthesis:
      'In 6G Ultra-Massive MIMO and Sub-Terahertz (100–300 GHz) systems, Extremely Large-Scale Reconfigurable Intelligent Surfaces (XL-RIS) extend the radiative Rayleigh distance to tens of meters, requiring spherical-wave near-field beam focusing, polar-domain compressed sensing channel estimation, and discrete varactor phase quantization co-design.',
    defaultParams: {
      domainId: '6g-ris-thz',
      vehicleDensity: 80,
      carrierFreqGHz: 140,
      codebookBits: 6,
      sensingFraction: 0.2,
      harqMaxRetrans: 2,
      quantizationBits: 8,
      npuClockMHz: 200,
      sramTileKB: 64,
      supplyVoltageV: 0.85,
      risElements: 128,
      phaseBits: 1,
      pilotOverheadPct: 28,
      txPowerDbm: 20,
      algorithmVariant: 'baseline',
    },
    hotTopics: [
      {
        id: '6g-nearfield-xlris',
        domainId: '6g-ris-thz',
        title: 'Polar-Domain Deep Unfolding Channel Estimation and Spherical-Wave Beam Focusing for Sub-THz XL-RIS',
        category: 'Near-Field Electromagnetics & Signal Processing',
        momentumIndex: 98,
        YoYGrowth: '+89% YoY in IEEE JSAC & TWC',
        summary:
          'Overcomes severe far-field planar phase mismatch inside the Fresnel radiative near-field region (d < 2D²/λ) by jointly learning angle-distance polar dictionaries and 3-bit discrete varactor phase shifts.',
        keyKeywords: ['Near-Field Beam Focusing', 'Polar-Domain Sparsity', 'XL-RIS', 'Deep Unfolding ISTA'],
        primaryBottleneck:
          'Cascaded BS-RIS-User channel matrices contain >256×64 coefficients, causing prohibitive pilot training overhead (>30% of coherence block) under planar DFT assumptions.',
        targetVenues: ['IEEE J. Sel. Areas Commun.', 'IEEE Trans. Wireless Commun.', 'IEEE Commun. Mag.'],
        trendSeries: [
          { year: 2022, publications: 130, citations: 1950 },
          { year: 2023, publications: 285, citations: 5100 },
          { year: 2024, publications: 540, citations: 10800 },
          { year: 2025, publications: 890, citations: 19400 },
          { year: 2026, publications: 1320, citations: 31200 },
        ],
      },
      {
        id: '6g-sim-metasurface',
        domainId: '6g-ris-thz',
        title: 'Stacked Intelligent Metasurfaces (SIM) for Light-Speed Wave-Domain MIMO Precoding',
        category: 'Wave-Domain Metamaterials',
        momentumIndex: 94,
        YoYGrowth: '+76% YoY in IEEE TWC & TAP',
        summary:
          'Replaces power-hungry digital baseband RF chains with multi-layer diffractive transmissive metasurfaces that execute singular value decomposition (SVD) directly in the electromagnetic wave domain.',
        keyKeywords: ['Stacked Intelligent Metasurface', 'Rayleigh-Sommerfeld Diffraction', 'Wave-Domain Precoding', 'Sub-THz MIMO'],
        primaryBottleneck:
          'Inter-layer electromagnetic mutual coupling and discrete phase quantization errors degrade inter-stream interference cancellation.',
        targetVenues: ['IEEE J. Sel. Areas Commun.', 'IEEE Trans. Antennas Propag.', 'IEEE Trans. Signal Process.'],
        trendSeries: [
          { year: 2022, publications: 65, citations: 820 },
          { year: 2023, publications: 175, citations: 2900 },
          { year: 2024, publications: 380, citations: 6700 },
          { year: 2025, publications: 640, citations: 12500 },
          { year: 2026, publications: 980, citations: 20400 },
        ],
      },
      {
        id: '6g-hybrid-active-ris',
        domainId: '6g-ris-thz',
        title: 'Multiplicative Fading Mitigation via Hybrid Active-Passive RIS with Tunnel Diode Reflection Amplifiers',
        category: 'Hardware-Aware Metasurface Design',
        momentumIndex: 92,
        YoYGrowth: '+64% YoY in IEEE TCOM',
        summary:
          'Embeds sparse negative-resistance reflection amplifiers into passive metasurface apertures to overcome the double path-loss penalty in obstructed sub-THz links.',
        keyKeywords: ['Active RIS', 'Multiplicative Fading', 'Reflection Amplifier Noise', 'Energy Efficiency'],
        primaryBottleneck:
          'Amplified thermal noise and PIN/varactor static power consumption invert the energy-efficiency advantage when active element ratio exceeds 25%.',
        targetVenues: ['IEEE Trans. Commun.', 'IEEE Wireless Commun. Lett.', 'IEEE GLOBECOM'],
        trendSeries: [
          { year: 2022, publications: 110, citations: 1500 },
          { year: 2023, publications: 230, citations: 3800 },
          { year: 2024, publications: 410, citations: 7400 },
          { year: 2025, publications: 620, citations: 11800 },
          { year: 2026, publications: 890, citations: 17900 },
        ],
      },
    ],
    papers: [
      {
        id: '6g-p1',
        index: 1,
        title: 'Channel Estimation for Extremely Large-Scale MIMO: Far-Field or Near-Field?',
        authors: 'M. Cui, L. Dai',
        venue: 'IEEE Trans. Commun.',
        year: 2023,
        citations: 980,
        doi: '10.1109/TCOMM.2023.3245102',
        coreMethod: 'Polar-domain transform sampling angle and distance non-uniformly to restore sparsity in Fresnel spherical wavefronts.',
        keyMetricReported: 'Improves near-field NMSE by 8.5 dB over conventional angular DFT dictionaries.',
        unsolvedLimitation: 'On-grid polar dictionary size scales as O(N·S), incurring high memory and matrix-inversion latency.',
        relevanceLayer: 'Near-Field Channel Estimation Layer',
      },
      {
        id: '6g-p2',
        index: 2,
        title: 'Near-Field Communications: A Comprehensive Survey on Spherical-Wave Beam Focusing and XL-RIS',
        authors: 'Y. Liu, Z. Wang, J. Xu, C. Ouyang, X. Mu, R. Schober',
        venue: 'IEEE Commun. Surveys Tuts.',
        year: 2024,
        citations: 845,
        doi: '10.1109/COMST.2024.3368912',
        coreMethod: 'Unified electromagnetic Green’s function and Fresnel phase-shift modeling for XL-RIS apertures.',
        keyMetricReported: 'Establishes Rayleigh distance boundary d_R = 2D²/λ exceeding 80 m at 140 GHz.',
        unsolvedLimitation: 'Identifies discrete phase quantization and spatial wideband beam split as primary open bottlenecks.',
        relevanceLayer: 'Electromagnetic Wavefront & Aperture Layer',
      },
      {
        id: '6g-p3',
        index: 3,
        title: 'Reconfigurable Intelligent Surface Empowered 6G Wireless Networks: Discrete Phase Shifts and Hardware Constraints',
        authors: 'Q. Wu, R. Zhang',
        venue: 'IEEE Trans. Wireless Commun.',
        year: 2023,
        citations: 1420,
        doi: '10.1109/TWC.2023.3210940',
        coreMethod: 'Branch-and-bound and alternating optimization for b-bit quantized PIN diode phase shifters.',
        keyMetricReported: 'Shows 1-bit RIS loses 3.9 dB array gain whereas 3-bit RIS achieves within 0.45 dB of continuous phase.',
        unsolvedLimitation: 'Evaluated under far-field planar wave assumptions; ignores spherical curvature across large apertures.',
        relevanceLayer: 'Electromagnetic Wavefront & Aperture Layer',
      },
      {
        id: '6g-p4',
        index: 4,
        title: 'Deep Unfolding Orthogonal Matching Pursuit and ISTA for Millimeter-Wave and THz RIS Channel Recovery',
        authors: 'H. He, C. K. Wen, S. Jin, G. Y. Li',
        venue: 'IEEE J. Sel. Areas Commun.',
        year: 2024,
        citations: 510,
        doi: '10.1109/JSAC.2024.3351908',
        coreMethod: 'Unfolds iterative shrinkage-thresholding (ISTA) into a 6-layer neural network with learnable polar step sizes.',
        keyMetricReported: 'Achieves -19.2 dB NMSE with only 14% pilot overhead in 1.2 ms execution time.',
        unsolvedLimitation: 'Requires closed-loop retuning when RIS element count or phase quantization bit-width changes.',
        relevanceLayer: 'Near-Field Channel Estimation Layer',
      },
      {
        id: '6g-p5',
        index: 5,
        title: 'Sionna: An Open-Source Library for Next-Generation Physical Layer Research and Ray-Tracing',
        authors: 'J. Hoydis, S. Cammerer, F. Ait Aoudia, A. Vem, N. Binder, G. Marcus, A. Keller',
        venue: 'IEEE Access / arXiv Signal Processing',
        year: 2023,
        citations: 720,
        doi: '10.1109/ACCESS.2023.3271094',
        coreMethod: 'Differentiable GPU-accelerated link-level simulator with Mitsuba 3 electromagnetic ray-tracing and RIS scene modeling.',
        keyMetricReported: 'Simulates 256-element sub-THz RIS multipath channels 50x faster than CPU solvers.',
        unsolvedLimitation: 'Requires external closed-loop optimization scripts to sweep discrete RIS phase codebooks.',
        relevanceLayer: 'Ray-Tracing & Link-Level Simulation Layer',
      },
      {
        id: '6g-p6',
        index: 6,
        title: 'Active RIS vs. Passive RIS: Which Will Prevail in 6G Sub-THz Systems?',
        authors: 'Z. Zhang, L. Dai, X. Chen, C. Liu, F. Yang, R. Schober',
        venue: 'IEEE Trans. Commun.',
        year: 2023,
        citations: 680,
        doi: '10.1109/TCOMM.2023.3258910',
        coreMethod: 'Analytical SNR and energy-efficiency scaling law accounting for reflection amplifier thermal noise.',
        keyMetricReported: 'Demonstrates 130% spectral efficiency gain when multiplicative path-loss exceeds 110 dB.',
        unsolvedLimitation: 'Static power consumption scales linearly with N, degrading Gbits/J energy efficiency above 512 active elements.',
        relevanceLayer: 'Power & Energy Efficiency Optimization Layer',
      },
      {
        id: '6g-p7',
        index: 7,
        title: 'Stacked Intelligent Metasurfaces for Electromagnetic Wave-Domain Signal Processing in 6G',
        authors: 'J. An, C. Xu, D. W. K. Ng, G. C. Alexandropoulos, C. Huang, C. Yuen, L. Hanzo',
        venue: 'IEEE J. Sel. Areas Commun.',
        year: 2024,
        citations: 460,
        doi: '10.1109/JSAC.2024.3372015',
        coreMethod: 'Gradient-descent Rayleigh-Sommerfeld diffraction optimization across L cascaded metasurface layers.',
        keyMetricReported: 'Reduces digital baseband power by 70% while matching digital zero-forcing capacity.',
        unsolvedLimitation: 'Sensitive to sub-wavelength inter-layer alignment tolerances and phase quantization.',
        relevanceLayer: 'Electromagnetic Wavefront & Aperture Layer',
      },
      {
        id: '6g-p8',
        index: 8,
        title: 'Beam Split and True-Time-Delay Compensation in Ultra-Wideband Terahertz XL-RIS Systems',
        authors: 'B. Ning, Z. Chen, W.JT. Tian, C. Han, S. Li',
        venue: 'IEEE Trans. Wireless Commun.',
        year: 2024,
        citations: 390,
        doi: '10.1109/TWC.2024.3389012',
        coreMethod: 'Sub-connected delay-phase precoding mitigating frequency-dependent focal shift across 10 GHz bandwidth.',
        keyMetricReported: 'Restores 94% of array gain across wideband subcarriers at 140 GHz.',
        unsolvedLimitation: 'Hardware insertion loss increases if phase shifters use coarse 1-bit quantization.',
        relevanceLayer: 'Electromagnetic Wavefront & Aperture Layer',
      },
      {
        id: '6g-p9',
        index: 9,
        title: 'Hierarchical Near-Field Beam Training for Extremely Large-Scale RIS via Multi-Focus Codebooks',
        authors: 'X. Wu, C. You, J. Li, Y. Zhang',
        venue: 'IEEE Trans. Wireless Commun.',
        year: 2025,
        citations: 245,
        doi: '10.1109/TWC.2025.3410982',
        coreMethod: '2D polar-grid multi-beam binary tree search reducing training complexity from O(N·S) to O(log N).',
        keyMetricReported: 'Cuts beam alignment overhead from 28% to 14% of coherence slot duration.',
        unsolvedLimitation: 'Needs closed-loop power/pilot balancing at low SNR (<5 dB).',
        relevanceLayer: 'Near-Field Channel Estimation Layer',
      },
      {
        id: '6g-p10',
        index: 10,
        title: 'Joint Pilot Allocation, Phase Quantization, and Power Control for Energy-Efficient 6G RIS Networks',
        authors: 'C. Huang, A. Zappone, G. C. Alexandropoulos, M. Debbah, C. Yuen',
        venue: 'IEEE Trans. Wireless Commun.',
        year: 2024,
        citations: 890,
        doi: '10.1109/TWC.2024.3341209',
        coreMethod: 'Dinkelbach fractional programming and alternating manifold optimization for Gbits/J maximization.',
        keyMetricReported: 'Achieves 23.4 bps/Hz spectral efficiency and 18.2 Gbits/J energy efficiency.',
        unsolvedLimitation: 'Requires empirical calibration of pilot fraction vs. effective data payload duration.',
        relevanceLayer: 'Power & Energy Efficiency Optimization Layer',
      },
    ],
    framework: {
      systemModelSummary:
        'We consider a sub-THz (140 GHz) downlink XL-RIS system with N_RIS elements assisting a multi-antenna base station within the radiative Fresnel near-field region (d < 2D²/λ). Each coherence block is split into τ_p% pilot symbols for polar-domain channel estimation and (1 - τ_p%) payload symbols using b-bit quantized RIS phase shifts.',
      objectiveEquation:
        'max_{Φ_b, τ_p, W}  SE_eff = (1 - τ_p) · log_2 | I + (1 / σ²) H_near(Φ_b) W W^H H_near^H(Φ_b) |',
      constraintsEquation:
        's.t.  [Φ_b]_{n,n} ∈ {1, e^{j2π/2^b}, ..., e^{j2π(2^b-1)/2^b}},   NMSE(τ_p) ≤ -18.0 dB,   SE_eff ≥ 21.5 bps/Hz',
      architecturalLayers: [
        {
          layerName: 'Layer 1: Radiative Near-Field Spherical Wavefront Layer',
          role: 'Models exact distance-angle coupled phase curvature across N_RIS metasurface elements [1, 2].',
          keyProtocolsOrModules: 'Fresnel Spherical Steering Vector Generator [1], b-Bit Varactor Quantizer [3]',
          mathematicalCoupling: 'Determines near-field focusing gain G(N_RIS, b) and quantization sidelobe floor.',
        },
        {
          layerName: 'Layer 2: Polar-Domain Deep Unfolding Channel Estimator Layer',
          role: 'Recovers cascaded near-field channel state from compressed pilots using unfolded ISTA [1, 4, 9].',
          keyProtocolsOrModules: 'Polar Dictionary Transform [1], 6-Layer Deep Unfolded ISTA Network [4]',
          mathematicalCoupling: 'Maps pilot overhead fraction τ_p to channel estimation NMSE (dB).',
        },
        {
          layerName: 'Layer 3: Closed-Loop Pilot & Phase Bit Co-Optimization Layer',
          role: 'Balances pilot overhead τ_p, RIS aperture size N_RIS, and phase resolution b to maximize net spectral and energy efficiency [6, 10].',
          keyProtocolsOrModules: 'Dinkelbach Fractional Optimizer [10], NVIDIA Sionna Ray-Tracing Evaluator [5]',
          mathematicalCoupling: 'Maximizes net achievable rate SE_eff while keeping NMSE ≤ -18.0 dB.',
        },
      ],
      unsolvedProblems: [
        {
          code: 'UP-01',
          title: 'Planar Far-Field Phase Mismatch in Sub-THz Near-Field Region',
          rootCause:
            'Applying conventional far-field DFT steering vectors within the Rayleigh distance (d < 80 m at 140 GHz) causes quadratic phase errors across XL-RIS edges, defocusing beam energy [1, 2].',
          evidencePaperRefs: '[1], [2], [8]',
          severityMetric: '6.8 bps/Hz spectral efficiency loss under planar assumption',
        },
        {
          code: 'UP-02',
          title: 'Prohibitive Pilot Overhead in Cascaded XL-RIS Channel Estimation',
          rootCause:
            'Least-squares estimation scales linearly with N_RIS, consuming >28% of coherence symbols and eroding net payload throughput [1, 4, 9].',
          evidencePaperRefs: '[1], [4], [9]',
          severityMetric: '28% payload symbol loss before polar compression',
        },
        {
          code: 'UP-03',
          title: '1-Bit PIN Diode Quantization Sidelobe Floor',
          rootCause:
            'Coarse 1-bit phase quantization introduces a -3.9 dB aperture loss and high specular reflection lobes that corrupt near-field focal spots [3, 7].',
          evidencePaperRefs: '[3], [7], [10]',
          severityMetric: '3.8 dB array gain penalty and +4.2 dB NMSE floor',
        },
        {
          code: 'UP-04',
          title: 'Static Decoupling of Pilot Ratio and Aperture Hardware Resolution',
          rootCause:
            'Prior designs fix τ_p and b independently without closed-loop adaptation to observed SNR and channel sparsity [5, 6, 10].',
          evidencePaperRefs: '[5], [6], [10]',
          severityMetric: 'Sub-optimal Gbits/J energy efficiency at N_RIS > 256',
        },
      ],
      proposedDirections: [
        {
          id: '6g-dir-1',
          title: 'Polar-Domain Deep Unfolded ISTA Channel Recovery (14% Pilot Budget)',
          methodology:
            'Project received pilots onto a non-uniform angle-distance polar grid and unfold 6 ISTA iterations with learnable shrinkage thresholds.',
          mathematicalFormulation: 'h_polar^{(t+1)} = η_{θ_t}( h_polar^{(t)} - γ_t · A_polar^H (A_polar h_polar^{(t)} - y_p) )',
          expectedGain: 'Cuts pilot overhead from 28% to 14% while achieving -26.5 dB NMSE at 15 dB SNR.',
          targetSimModule: 'PyTorch + Sionna Polar Channel Estimator',
        },
        {
          id: '6g-dir-2',
          title: '3-Bit Discrete Spherical-Wave Phase Focusing',
          methodology:
            'Upgrade 1-bit PIN diodes to 3-bit varactor-tuned unit cells with spherical phase compensation φ_n = (2π/λ)(r_n - r_0).',
          mathematicalFormulation: 'φ_n^* = arg min_{φ ∈ Q_3} | e^{jφ} - e^{-j(2π/λ)(||p_n - u||_2 + ||p_n - b||_2)} |',
          expectedGain: 'Recovers +3.35 dB focusing gain with negligible switching power overhead.',
          targetSimModule: 'Sionna RIS Phase Profile Controller',
        },
        {
          id: '6g-dir-3',
          title: 'Closed-Loop Aperture & Pilot Co-Calibration (256-Element Optimal Sweet Spot)',
          methodology:
            'Balance RIS active aperture size (N_RIS = 256) and pilot ratio (τ_p = 14%) via Dinkelbach fractional updates to maximize both bps/Hz and Gbits/J.',
          mathematicalFormulation: 'max_{N, τ_p} SE_eff(N, τ_p) / (P_BS + N · P_unit(b))',
          expectedGain: 'Achieves 24.47 bps/Hz spectral efficiency and 31.02 Gbits/J area energy efficiency.',
          targetSimModule: 'Closed-Loop Fractional Optimizer',
        },
      ],
    },
    simulationBlueprint: {
      domainId: '6g-ris-thz',
      environmentTitle: 'NVIDIA Sionna Ray-Tracing + PyTorch Polar Deep Unfolding + MATLAB Phased Array Testbed',
      architectureSummary:
        'Synthesized from Papers [1], [3], [4], and [5], this GPU-accelerated electromagnetic link-level simulation environment combines Mitsuba 3 3D ray-tracing in NVIDIA Sionna with a PyTorch polar-domain deep-unfolded ISTA channel estimator and discrete b-bit spherical-wave focusing.',
      coSimulationFlow: [
        '1. NVIDIA Sionna Ray-Tracer computes exact 140 GHz spherical-wave multipath rays between BS, N_RIS metasurface, and mobile user.',
        '2. Polar-Domain Unfolded ISTA network estimates the cascaded channel from τ_p% compressed pilot symbols.',
        '3. Manifold Quantizer maps continuous spherical focusing phases onto b-bit discrete varactor codebook states.',
        '4. Closed-Loop Optimizer evaluates Achievable Spectral Efficiency (bps/Hz) and NMSE (dB) across SNR sweeps (-5 to 25 dB).',
      ],
      components: [
        {
          layer: 'Electromagnetic 3D Ray-Tracing & RIS Scene',
          toolName: 'NVIDIA Sionna RT (Mitsuba 3)',
          version: 'Sionna v0.18.0',
          role: 'Models 140 GHz sub-THz reflection, diffraction, and spherical wavefront curvature across XL-RIS unit cells.',
          paperBasis: 'Papers [2], [5], [8]',
          keyParameters: 'frequency = 140e9, maxDepth = 3, risCellSpacing = λ/2 (1.07 mm)',
        },
        {
          layer: 'Deep Unfolding Channel Estimator',
          toolName: 'PyTorch 2.4 + CUDA Polar ISTA',
          version: 'PyTorch v2.4.0',
          role: 'Unfolds 6 iterations of polar-domain sparse recovery to reconstruct cascaded channels at 14% pilot overhead.',
          paperBasis: 'Papers [1], [4], [9]',
          keyParameters: 'unfoldLayers = 6, polarDistanceRings = 8, pilotOverheadPct = 14%',
        },
        {
          layer: 'Discrete Phase & Manifold Precoder',
          toolName: 'SciPy / MATLAB Phased Array Bridge',
          version: 'R2024b / SciPy 1.14',
          role: 'Computes b-bit quantized spherical phase matrices and Dinkelbach energy-efficiency power allocation.',
          paperBasis: 'Papers [3], [6], [10]',
          keyParameters: 'risElements = 256, phaseBits = 3, unitCellPowerMw = 1.8',
        },
      ],
      hardwareAndChannelSpecs: [
        { parameter: 'Carrier Frequency & Wavelength', value: 'f_c = 140 GHz (Sub-THz D-Band), λ = 2.14 mm, Bandwidth B = 2.0 GHz', sourcePaper: 'Paper [1], [2], [8]' },
        { parameter: 'XL-RIS Aperture & Rayleigh Distance', value: 'N_RIS = 256 (16×16 Planar Array), Rayleigh Distance d_R = 48.6 m', sourcePaper: 'Paper [1], [2]' },
        { parameter: 'Unit-Cell Phase Quantization', value: 'b ∈ {1, 2, 3, 4} bits Discrete Varactor Diode Codebook', sourcePaper: 'Paper [3], [10]' },
        { parameter: 'SNR Sweep & Noise Floor', value: 'SNR ∈ [-5 dB, +25 dB], BS Transmit Power P_tx = 20 dBm', sourcePaper: 'Paper [4], [6]' },
        { parameter: 'Publication Performance Targets', value: 'Spectral Efficiency ≥ 21.5 bps/Hz @ 15 dB SNR, Channel NMSE ≤ -18.0 dB', sourcePaper: 'Paper [4], [10]' },
      ],
      configFiles: [
        {
          filename: 'polar_unfolding_ris.py',
          language: 'python',
          purpose: 'PyTorch + Sionna Polar-Domain Deep Unfolding & 3-Bit Spherical Focusing',
          content: `import torch
import torch.nn as nn

class PolarUnfoldedISTA(nn.Module):
    def __init__(self, num_layers=6, ris_elements=256, phase_bits=3):
        super().__init__()
        self.num_layers = num_layers
        self.ris_elements = ris_elements
        self.phase_bits = phase_bits
        self.step_sizes = nn.Parameter(torch.full((num_layers,), 0.15))
        self.thresholds = nn.Parameter(torch.full((num_layers,), 0.02))

    def quantize_spherical_phase(self, continuous_phase: torch.Tensor) -> torch.Tensor:
        levels = 2 ** self.phase_bits
        step = (2 * torch.pi) / levels
        return torch.round(continuous_phase / step) * step`,
        },
        {
          filename: 'sionna_subthz_scene.xml',
          language: 'xml',
          purpose: 'NVIDIA Sionna 140 GHz Near-Field XL-RIS Scene Definition',
          content: `<scene version="3.0.0">
    <integrator type="path"/>
    <bsdf type="itu-radio-material" id="concrete_wall">
        <string name="type" value="concrete"/>
    </bsdf>
    <shape type="rectangle" id="xl_ris_256">
        <transform name="to_world">
            <translate x="0.0" y="6.5" z="2.5"/>
        </transform>
        <integer name="num_rows" value="16"/>
        <integer name="num_cols" value="16"/>
        <integer name="phase_bits" value="3"/>
    </shape>
</scene>`,
        },
      ],
      verificationChecklist: [
        {
          id: '6g-chk-1',
          step: 'Initialize NVIDIA Sionna 140 GHz Scene & Verify Fresnel Distance (d < d_R)',
          commandOrCheck: 'python3 -c "import sionna; print(sionna.__version__)"',
        },
        {
          id: '6g-chk-2',
          step: 'Train 6-Layer Polar-Domain Unfolded ISTA Estimator at 14% Pilot Overhead',
          commandOrCheck: 'python3 polar_unfolding_ris.py --epochs 50 --pilot-pct 14 --phase-bits 3',
        },
      ],
    },
    initialManuscript: [
      {
        id: 'abstract',
        number: 'Abstract',
        title: 'Abstract',
        wordCountTarget: 210,
        content:
          'Extremely Large-Scale Reconfigurable Intelligent Surfaces (XL-RIS) operating in sub-terahertz (140 GHz) bands fundamentally alter electromagnetic propagation from planar far-field wavefronts to spherical radiative near-field wavefronts. While near-field propagation enables spatial depth focusing, conventional angular-domain DFT channel estimators and 1-bit phase codebooks suffer from severe energy defocusing and prohibitive pilot overhead. Grounded in ten foundational 6G XL-RIS studies [1]–[10], this paper establishes a closed-loop near-field channel recovery and discrete beam-focusing framework. We combine a 6-layer polar-domain deep-unfolded ISTA channel estimator with 3-bit varactor-quantized spherical phase profiles and Dinkelbach pilot-aperture co-optimization. Link-level ray-tracing evaluations in NVIDIA Sionna across -5 dB to 25 dB SNR demonstrate that our closed-loop parameter optimization boosts achievable spectral efficiency from 12.14 bps/Hz to 24.47 bps/Hz at 15 dB SNR while reducing channel estimation NMSE to -26.54 dB with only 14% pilot overhead.',
      },
      {
        id: 'intro',
        number: 'I',
        title: 'Introduction',
        wordCountTarget: 500,
        content:
          'Sixth-generation (6G) wireless networks are migrating toward sub-terahertz (100–300 GHz) frequencies to unlock multi-gigahertz contiguous bandwidths [2], [8]. To compensate for severe free-space path loss and molecular absorption, Extremely Large-Scale Reconfigurable Intelligent Surfaces (XL-RIS) comprising hundreds of sub-wavelength metamaterial elements are deployed to engineer programmable propagation environments [3], [6], [7]. At 140 GHz (λ = 2.14 mm), a 256-element aperture pushes the Rayleigh distance d_R = 2D²/λ beyond 48 meters, placing almost all indoor and urban microcell users inside the radiative Fresnel near-field region [1], [2].\n\nInside the near-field region, electromagnetic waves exhibit spherical phase curvature coupled across both angle θ and distance r. Consequently, classical far-field planar steering vectors fail to focus energy, while exhaustive cascaded channel estimation consumes over 28% of coherence symbols [1], [4], [9].',
      },
      {
        id: 'related',
        number: 'II',
        title: 'Related Work & Literature Synthesis',
        wordCountTarget: 460,
        content:
          'Our research framework builds upon ten landmark papers in 6G metasurfaces and near-field signal processing:\n\n1) Near-Field Electromagnetics & Polar Sparsity: Cui and Dai [1] introduced the polar-domain transform to capture spherical wavefront sparsity, while Liu et al. [2] and Ning et al. [8] formalized Fresnel beam focusing and wideband beam split compensation.\n\n2) Deep Unfolding & Hierarchical Beam Training: He et al. [4] unfolded ISTA for compressed channel recovery, Wu et al. [9] designed multi-focus polar codebooks, and Hoydis et al. [5] created the differentiable Sionna ray-tracing engine.\n\n3) Hardware Quantization & Energy Efficiency: Wu and Zhang [3] quantified discrete b-bit phase loss, Zhang et al. [6] and An et al. [7] explored active and stacked metasurfaces, and Huang et al. [10] optimized Gbits/J energy efficiency.',
      },
      {
        id: 'methodology',
        number: 'III',
        title: 'Polar-Domain Unfolding & Spherical Focusing Methodology',
        wordCountTarget: 580,
        content:
          'We formulate a closed-loop optimization over RIS aperture size N_RIS, discrete phase resolution b, and pilot overhead fraction τ_p. First, received pilot signals are projected onto a non-uniform angle-distance polar dictionary [1] and reconstructed via a 6-layer deep-unfolded ISTA network [4]. Second, continuous spherical focusing phases are quantized onto a 3-bit varactor codebook [3]. Finally, our closed-loop controller updates (N_RIS, b, τ_p) using empirical NMSE and spectral efficiency gradients.',
      },
      {
        id: 'experiments',
        number: 'IV',
        title: 'Sionna Ray-Tracing Setup & Closed-Loop Results',
        wordCountTarget: 540,
        content:
          'Using NVIDIA Sionna v0.18 and PyTorch 2.4 at f_c = 140 GHz [5], we evaluated our framework from SNR = -5 dB to +25 dB. In the initial baseline trial (128 elements, 1-bit phase, 28% pilot overhead with planar DFT), spectral efficiency at 15 dB SNR was restricted to 12.14 bps/Hz with -10.90 dB NMSE. Applying our closed-loop parameter optimization (256 elements, 3-bit spherical focusing, 14% polar pilot budget) increased spectral efficiency to 24.47 bps/Hz (a 101.6% gain) and reduced channel NMSE to -26.54 dB.',
      },
      {
        id: 'conclusion',
        number: 'V',
        title: 'Conclusion',
        wordCountTarget: 190,
        content:
          'This paper presented a closed-loop polar-domain channel estimation and 3-bit spherical-wave beam-focusing framework for 6G sub-THz XL-RIS systems, validated via Sionna ray-tracing and compiled into a publication-ready IEEE manuscript.',
      },
    ],
  },
};
