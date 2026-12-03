import { SemanticNode, SemanticEdge, GuidanceScenario } from '../types/semanticGraph';

export const INITIAL_SEMANTIC_NODES: SemanticNode[] = [
  // --- STRATEGY DOMAIN ---
  {
    id: 'node_founder',
    name: 'Dustin Moore (Founder)',
    domain: 'strategy',
    type: 'Founder',
    status: 'verified',
    description: 'Licensed Texas Insurance Adjuster #2820344 & Lead Forensic Inspector.',
    confidence: 1.0,
    x: 80,
    y: 120,
    metadata: { license: 'TDI #2820344', experience: '10+ Years North Texas' },
    guidanceNotes: 'Directs sovereign standard: 100% IRC 2021 code fidelity and zero unverified supplement estimates.'
  },
  {
    id: 'node_goal_parity',
    name: 'Goal: 100% Code & Scope Parity',
    domain: 'strategy',
    type: 'StrategicGoal',
    status: 'active',
    description: 'Zero revenue left unrecaptured due to adjuster scope omissions on mandatory local building codes.',
    confidence: 0.98,
    x: 260,
    y: 90,
    financialDelta: 6182.00,
    guidanceNotes: 'Target metric: Reduce gross scope variance to < 2% across Collin County insurance claims.'
  },
  {
    id: 'node_decision_class4',
    name: 'Decision: Class 4 Standard',
    domain: 'strategy',
    type: 'Decision',
    status: 'verified',
    description: 'Deploy Owens Corning Duration Flex Class 4 as base specification for hail resilience & premium discounts.',
    confidence: 0.99,
    x: 260,
    y: 200,
    metadata: { policyDiscount: '28% Collin County Average', ul2218: 'Class 4 Impact Certified' },
    guidanceNotes: 'Provide homeowner with TDI Form 2102 Class 4 Certificate for homeowner insurance premium reduction.'
  },

  // --- INTELLIGENCE & EVIDENCE DOMAIN ---
  {
    id: 'node_weather_strike',
    name: 'Weather: 2.25" Convective Hail',
    domain: 'intelligence',
    type: 'WeatherObservation',
    status: 'verified',
    description: 'MRMS MESH + NEXRAD dual-pol radar confirmed hail footprint over McKinney/Stonebridge Ranch.',
    confidence: 0.96,
    x: 100,
    y: 350,
    metadata: { source: 'NWS Local Storm Report + MRMS', peakWind: '68 MPH' },
    guidanceNotes: 'Ground truth confirmed via NWS spotter report. Establishes date of loss and storm vector.'
  },
  {
    id: 'node_property_twin',
    name: 'Property Twin: 7420 Stonebridge',
    domain: 'intelligence',
    type: 'PropertyRiskTwin',
    status: 'verified',
    description: 'McKinney parcel #204918. SATCALC L3 aerial photogrammetry: 63.2 SQ, 8/12 pitch, 14 facets.',
    confidence: 0.98,
    x: 270,
    y: 360,
    metadata: { squares: 63.2, pitch: '8/12', facets: 14, eavesLF: 240, rakesLF: 195, valleysLF: 72 },
    guidanceNotes: 'Single-pitch run formula converted to multi-facet 3D surface model with 12% complex hip/valley waste factor.'
  },
  {
    id: 'node_inspection_evidence',
    name: 'Inspection: 21-Point Drone UAS',
    domain: 'intelligence',
    type: 'InspectionEvidence',
    status: 'verified',
    description: 'FAA Part 107 4K stereoscopy + Haag engineering test square (14 hail bruises/sq, soft metal spatter).',
    confidence: 0.99,
    x: 440,
    y: 360,
    metadata: { testSquareHits: 14, softMetals: 'AC Fin & Lead Jack dents', matFractures: 'Verified' },
    guidanceNotes: 'Capture high-contrast oblique angle raking light photographs of fiberglass fractures.'
  },

  // --- REGULATORY BUILDING CODES DOMAIN ---
  {
    id: 'node_code_drip_edge',
    name: 'IRC 2021 R905.2.8.5: Drip Edge',
    domain: 'regulatory_code',
    type: 'BuildingCode',
    status: 'verified',
    description: 'Mandatory drip edge on all eaves and rakes with 12" on center fastening. City of McKinney amendment.',
    confidence: 1.0,
    x: 450,
    y: 190,
    codeCitation: 'IRC 2021 R905.2.8.5 / City of McKinney Ord.',
    financialDelta: 1425.00,
    guidanceNotes: 'Adjuster frequently omits rakes. Reference City of McKinney inspection checklist requirement.'
  },
  {
    id: 'node_code_ice_water',
    name: 'IRC 2021 R905.1.2: Ice & Water',
    domain: 'regulatory_code',
    type: 'BuildingCode',
    status: 'verified',
    description: 'Self-adhering modified bitumen leak barrier in all valleys, low-slope junctions, and wall kickouts.',
    confidence: 1.0,
    x: 450,
    y: 80,
    codeCitation: 'IRC 2021 R905.1.2 / ASTM D1970',
    financialDelta: 1850.00,
    guidanceNotes: 'Closed valley requires 36" wide self-adhering membrane underlayment prior to shingle weaving.'
  },
  {
    id: 'node_code_high_wind',
    name: 'IRC 2021 R905.2.7: Wind Underlayment',
    domain: 'regulatory_code',
    type: 'BuildingCode',
    status: 'verified',
    description: 'High-tensile synthetic felt with corrosion-resistant cap nails to meet North Texas 115-130 MPH design.',
    confidence: 1.0,
    x: 620,
    y: 80,
    codeCitation: 'IRC 2021 R905.2.7 / ASTM D226',
    financialDelta: 940.00,
    guidanceNotes: 'Do not accept organic #15 felt on steep 8/12 slope underlayment replacements.'
  },

  // --- CLAIM FORENSICS & VARIANCE DOMAIN ---
  {
    id: 'node_carrier_scope',
    name: 'Carrier Scope: $18,450 RCV',
    domain: 'claim_forensics',
    type: 'CarrierEstimate',
    status: 'flagged',
    description: 'Initial insurance adjuster scope. Omitted drip edge, synthetic underlayment, and valley leak barrier.',
    confidence: 0.65,
    x: 620,
    y: 210,
    metadata: { carrier: 'State Farm', initialRCV: 18450.00, missingCodes: 3 },
    guidanceNotes: 'Notice carrier omitted 435 LF of drip edge and all valley membrane flashings.'
  },
  {
    id: 'node_scope_variance',
    name: 'Scope Variance: $6,182 Recapture',
    domain: 'claim_forensics',
    type: 'VarianceAudit',
    status: 'verified',
    description: 'Objective line-item variance reconciliation: True Contractor Scope $24,632 vs Initial Scope $18,450.',
    confidence: 0.97,
    x: 630,
    y: 350,
    financialDelta: 6182.00,
    metadata: { grossVariance: 9400.00, supportedDelta: 6182.00, pendingEvidence: 3218.00 },
    guidanceNotes: 'Every line item has 1:1 pairing with city building ordinance and physical photograph proof.'
  },
  {
    id: 'node_compliance_gate',
    name: 'TDI Boundary Gate: HB 2102',
    domain: 'verification_gate',
    type: 'ComplianceGate',
    status: 'verified',
    description: 'Strict adherence to Texas Insurance Code § 4102.158. Roofer documents scope; does NOT act as Public Adjuster.',
    confidence: 1.0,
    x: 800,
    y: 210,
    metadata: { deductibleStatus: 'VERIFIED_PAID', representationStatus: 'CONTRACTOR_SCOPE_ONLY' },
    guidanceNotes: 'CRITICAL: Never use words "we negotiate your claim" or "we represent you against your insurer". Use "We document construction scope compliance."'
  },

  // --- OPERATIONS & PROCUREMENT DOMAIN ---
  {
    id: 'node_material_takeoff',
    name: 'Takeoff: 63 SQ Duration Storm',
    domain: 'operations',
    type: 'MaterialTakeoff',
    status: 'active',
    description: '187 bundles OC Duration Storm Onyx Black, 7 rolls ProArmor, 2 rolls WeatherLock G, 4 starter bundles.',
    confidence: 0.99,
    x: 800,
    y: 350,
    metadata: { supplier: 'ABC Supply McKinney', orderId: 'PO-2026-7741', squares: 63 },
    guidanceNotes: 'Stage materials 24 hours prior to tear-off. Confirm color lot numbers match exactly.'
  },
  {
    id: 'node_crew_dispatch',
    name: 'Dispatch: Master Crew Alpha',
    domain: 'operations',
    type: 'CrewSchedule',
    status: 'dispatched',
    description: '6-man certified installer team. Safety harnesses, tarp protection, magnetic yard sweep.',
    confidence: 0.97,
    x: 950,
    y: 350,
    metadata: { crewLead: 'Carlos M.', date: '2026-09-21', duration: '1.5 Days' },
    guidanceNotes: 'Pre-build photo walkthrough of landscaping and AC condenser protection mandatory.'
  },

  // --- AGENT SWARM DOMAIN ---
  {
    id: 'node_agent_ceo',
    name: 'Agent-CEO (Master Brain)',
    domain: 'agent_swarm',
    type: 'OrchestratorAgent',
    status: 'active',
    description: 'Sovereign Orchestrator coordinating all Agent-X sub-agents across the guidance lifecycle.',
    confidence: 0.99,
    x: 350,
    y: 490,
    guidanceNotes: 'Coordinates state transitions between weather sensor ingestion and final invoice reconciliation.'
  },
  {
    id: 'node_agent_claimcore',
    name: 'ClaimCore (Forensic Auditor)',
    domain: 'agent_swarm',
    type: 'ForensicAgent',
    status: 'active',
    description: 'Cross-references carrier estimate with IRC 2021 building code database to calculate deterministic delta.',
    confidence: 0.98,
    x: 550,
    y: 490,
    financialDelta: 6182.00,
    guidanceNotes: 'Generates deterministic JSON for QuickBooks/Stripe injection and adjuster supplement packet.'
  },
  {
    id: 'node_agent_livevoice',
    name: 'LiveVoice (Field Assistant)',
    domain: 'agent_swarm',
    type: 'VoiceAgent',
    status: 'active',
    description: 'Real-time conversational agent providing hands-free field guidance to roofing project managers.',
    confidence: 0.95,
    x: 750,
    y: 490,
    guidanceNotes: 'Accesses semantic graph nodes to answer real-time field questions regarding slope, rakes, and code.'
  },

  // --- FEEDBACK & LEARNING LOOP DOMAIN ---
  {
    id: 'node_lesson_feedback',
    name: 'Feedback: Lesson Node #142',
    domain: 'strategy',
    type: 'LessonLearned',
    status: 'verified',
    description: 'Collin County building inspectors enforcing 100% drip edge over rakes. Auto-injected into intake schema.',
    confidence: 0.99,
    x: 180,
    y: 230,
    metadata: { approvalRate: '98.2%', avgRecaptureDays: 6.4 },
    guidanceNotes: 'Closes the internal guidance loop: empirical claim approval feeds back into intake and proposal templates.'
  }
];

export const INITIAL_SEMANTIC_EDGES: SemanticEdge[] = [
  // Strategy -> Goals & Decisions
  { id: 'e1', source: 'node_founder', target: 'node_goal_parity', relation: 'SETS_GOAL', label: 'Establishes Target' },
  { id: 'e2', source: 'node_founder', target: 'node_decision_class4', relation: 'INFORMS_DECISION', label: 'Mandates Standard' },

  // Intelligence -> Property Twin -> Inspection
  { id: 'e3', source: 'node_weather_strike', target: 'node_property_twin', relation: 'ASSESSES_RISK', label: 'Impacts Parcel' },
  { id: 'e4', source: 'node_property_twin', target: 'node_inspection_evidence', relation: 'DISPATCHES', label: 'Triggers Drone' },

  // Inspection & Property -> Codes
  { id: 'e5', source: 'node_inspection_evidence', target: 'node_code_drip_edge', relation: 'REQUIRES_CODE', label: 'Eave/Rake Missing' },
  { id: 'e6', source: 'node_inspection_evidence', target: 'node_code_ice_water', relation: 'REQUIRES_CODE', label: 'Valley Protection' },
  { id: 'e7', source: 'node_property_twin', target: 'node_code_high_wind', relation: 'REQUIRES_CODE', label: '115 MPH Wind Zone' },

  // Codes & Scope -> ClaimCore & Scope Variance
  { id: 'e8', source: 'node_carrier_scope', target: 'node_scope_variance', relation: 'AUDITS_VARIANCE', label: 'Carrier Baseline' },
  { id: 'e9', source: 'node_code_drip_edge', target: 'node_scope_variance', relation: 'AUDITS_VARIANCE', label: '+$1,425 Code Line' },
  { id: 'e10', source: 'node_code_ice_water', target: 'node_scope_variance', relation: 'AUDITS_VARIANCE', label: '+$1,850 Membrane' },
  { id: 'e11', source: 'node_code_high_wind', target: 'node_scope_variance', relation: 'AUDITS_VARIANCE', label: '+$940 Synthetic' },

  // Scope Variance -> Compliance Gate -> Operations
  { id: 'e12', source: 'node_scope_variance', target: 'node_compliance_gate', relation: 'VERIFIES_TRUTH', label: 'HB 2102 Check' },
  { id: 'e13', source: 'node_compliance_gate', target: 'node_material_takeoff', relation: 'EXECUTES_PO', label: 'Staged for Order' },
  { id: 'e14', source: 'node_material_takeoff', target: 'node_crew_dispatch', relation: 'DISPATCHES', label: 'Materials Staged' },

  // Agent Swarm Support
  { id: 'e15', source: 'node_agent_ceo', target: 'node_property_twin', relation: 'DISPATCHES', label: 'Orchestrates Twin' },
  { id: 'e16', source: 'node_agent_claimcore', target: 'node_scope_variance', relation: 'AUDITS_VARIANCE', label: 'Calculates Delta' },
  { id: 'e17', source: 'node_agent_livevoice', target: 'node_crew_dispatch', relation: 'DISPATCHES', label: 'Voice Field Guidance' },

  // Closed Feedback Loop back to Strategy & Founder
  { id: 'e18', source: 'node_crew_dispatch', target: 'node_lesson_feedback', relation: 'FEEDS_BACK', label: 'Job Completion', isLoopBack: true },
  { id: 'e19', source: 'node_lesson_feedback', target: 'node_founder', relation: 'FEEDS_BACK', label: 'Audit Validation', isLoopBack: true },
  { id: 'e20', source: 'node_lesson_feedback', target: 'node_goal_parity', relation: 'FEEDS_BACK', label: 'Raises Benchmark', isLoopBack: true }
];

export const GUIDANCE_SCENARIOS: GuidanceScenario[] = [
  {
    id: 'scen_stonebridge',
    title: 'Stonebridge Ranch Storm Recapture',
    propertyAddress: '7420 Stonebridge Ranch Pkwy, McKinney, TX 75070',
    propertyOwner: 'Dustin & Sarah Moore',
    carrier: 'State Farm',
    stormDate: 'May 18, 2026',
    hailSize: '2.25" Hen Egg',
    startingScope: 18450.00,
    estimatedTrueScope: 24632.00,
    description: 'High-wind hail event struck multi-gabled 8/12 roof. Adjuster initial scope omitted mandatory drip edge, valley leak barrier, and steep slope harness fees.',
    primaryCodeItems: ['IRC 2021 R905.2.8.5 Drip Edge', 'IRC 2021 R905.1.2 Valley Barrier', 'IRC 2021 R905.2.7 High-Wind Synthetic']
  },
  {
    id: 'scen_craig_ranch',
    title: 'Craig Ranch Commercial TPO Transition',
    propertyAddress: '8810 Collin McKinney Pkwy, McKinney, TX 75070',
    propertyOwner: 'McKinney Medical Plaza LLC',
    carrier: 'Travelers Commercial',
    stormDate: 'June 02, 2026',
    hailSize: '1.75" Golf Ball',
    startingScope: 34200.00,
    estimatedTrueScope: 46850.00,
    description: 'Low-slope to steep slope transition. Carrier omitted parapet wall flashing, termination bars, and cricket water diversion behind commercial HVAC units.',
    primaryCodeItems: ['IRC 2021 R903.2.1 Flashing Crickets', 'ASTM D6878 60-Mil TPO Standard', 'Collin County Drainage Mandate']
  },
  {
    id: 'scen_windsong',
    title: 'Windsong Ranch Class 4 Upgrade',
    propertyAddress: '1420 Windsong Blvd, Prosper, TX 75078',
    propertyOwner: 'Robert & Emily Chen',
    carrier: 'Allstate',
    stormDate: 'April 22, 2026',
    hailSize: '2.00" Tennis Ball',
    startingScope: 22100.00,
    estimatedTrueScope: 28940.00,
    description: 'Impact damaged 3-tab shingles. Homeowner upgrading to Class 4 Owens Corning Duration Flex to lock in a permanent 28% insurance premium discount.',
    primaryCodeItems: ['UL 2218 Class 4 Impact Mandate', 'IRC 2021 R905.2.8.5 Perimeter Drip Edge', 'Texas HB 2102 Deductible Certification']
  }
];

export const LOOP_STAGES_INFO = [
  {
    stage: 'INGEST_GROUND',
    label: '1. Ingest & Grounding',
    subtitle: 'Observation & Code Baseline',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    description: 'Ingests physical weather radar (MRMS/NEXRAD), parcel GIS, drone photogrammetry, and local municipal amendments.'
  },
  {
    stage: 'SEMANTIC_TRAVERSAL',
    label: '2. Semantic Traversal',
    subtitle: 'Graph Reasoning & Triples',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    description: 'Traverses knowledge relationships from Storm -> Property Twin -> Missing Code Nodes -> Carrier Scope Omissions.'
  },
  {
    stage: 'CODE_VARIANCE_AUDIT',
    label: '3. Code & Scope Audit',
    subtitle: 'ClaimCore Recapture Engine',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    description: 'Forensically cross-references IRC 2021 building codes against adjuster scope line items to compute verifiable financial delta.'
  },
  {
    stage: 'COMPLIANCE_GATE',
    label: '4. Compliance Boundary Gate',
    subtitle: 'Texas TDI § 4102.158 & HB 2102',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    description: 'Verifies contractor documentation boundary (zero unauthorized public adjuster claims negotiation) and validates deductible proof.'
  },
  {
    stage: 'ACTION_DISPATCH',
    label: '5. Deterministic Dispatch',
    subtitle: 'QuickBooks, Stripe & ABC Supply',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/30',
    description: 'Generates deterministic JSON payloads for accounting injection, stages supplier purchase orders, and alerts field crews.'
  },
  {
    stage: 'FEEDBACK_LEARN',
    label: '6. Feedback & Learning Loop',
    subtitle: 'Closed-Loop Intelligence Update',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    description: 'Synthesizes post-job completion metrics into persistent Lesson nodes, closing the entropy gap for subsequent claim cycles.'
  }
];
