import { 
  SemanticNode, 
  SemanticEdge, 
  GuidanceLoopStage, 
  GuidanceLoopState, 
  GuidanceScenario 
} from '../types/semanticGraph';
import { 
  INITIAL_SEMANTIC_NODES, 
  INITIAL_SEMANTIC_EDGES, 
  GUIDANCE_SCENARIOS 
} from '../data/semanticGraphData';

export class SemanticGuidanceEngine {
  private nodes: SemanticNode[] = [...INITIAL_SEMANTIC_NODES];
  private edges: SemanticEdge[] = [...INITIAL_SEMANTIC_EDGES];
  private currentScenario: GuidanceScenario = GUIDANCE_SCENARIOS[0];
  
  private loopState: GuidanceLoopState = {
    stage: 'INGEST_GROUND',
    stageIndex: 0,
    totalStages: 6,
    cycleCount: 1,
    activeNodeId: 'node_weather_strike',
    activePath: ['node_weather_strike', 'node_property_twin'],
    entropyGap: 6182.00,
    verifiedRecapture: 0,
    complianceScore: 100,
    guidanceMessage: 'Step 1: Ground truth verified. McKinney supercell hail footprint confirmed via NWS Local Storm Report. Ingest parcel coordinates into SATCALC 3D geometry engine.',
    actionScript: 'FIELD PM ACTION: Confirm date of loss with policyholder as May 18, 2026. Inspect exterior soft metals (AC fins, gutters, garage doors) to establish storm directionality before mounting roof.',
    lastUpdated: new Date().toISOString(),
    scenarioId: GUIDANCE_SCENARIOS[0].id,
    deterministicPayload: {
      claimNumber: 'CLM-2026-7741',
      jurisdiction: 'City of McKinney, Collin County, TX',
      buildingCode: 'IRC 2021 with Local Municipal Amendments',
      verifiedHailSizeInches: 2.25,
      droneTelemetry: 'FAA Part 107 Orthomosaic Complete',
      recaptureStatus: 'INITIATING_LOOP'
    }
  };

  public getNodes(): SemanticNode[] {
    return this.nodes;
  }

  public getEdges(): SemanticEdge[] {
    return this.edges;
  }

  public getCurrentScenario(): GuidanceScenario {
    return this.currentScenario;
  }

  public getLoopState(): GuidanceLoopState {
    return this.loopState;
  }

  public setScenario(scenarioId: string): GuidanceLoopState {
    const found = GUIDANCE_SCENARIOS.find(s => s.id === scenarioId);
    if (found) {
      this.currentScenario = found;
      this.loopState = {
        ...this.loopState,
        scenarioId: found.id,
        stage: 'INGEST_GROUND',
        stageIndex: 0,
        cycleCount: 1,
        activeNodeId: 'node_weather_strike',
        activePath: ['node_weather_strike', 'node_property_twin'],
        entropyGap: found.estimatedTrueScope - found.startingScope,
        verifiedRecapture: 0,
        lastUpdated: new Date().toISOString()
      };
      this.updateGuidanceForStage('INGEST_GROUND');
    }
    return this.loopState;
  }

  public advanceLoop(): GuidanceLoopState {
    const stages: GuidanceLoopStage[] = [
      'INGEST_GROUND',
      'SEMANTIC_TRAVERSAL',
      'CODE_VARIANCE_AUDIT',
      'COMPLIANCE_GATE',
      'ACTION_DISPATCH',
      'FEEDBACK_LEARN'
    ];

    const nextIndex = (this.loopState.stageIndex + 1) % stages.length;
    const nextStage = stages[nextIndex];
    const newCycleCount = nextIndex === 0 ? this.loopState.cycleCount + 1 : this.loopState.cycleCount;

    this.loopState = {
      ...this.loopState,
      stage: nextStage,
      stageIndex: nextIndex,
      cycleCount: newCycleCount,
      lastUpdated: new Date().toISOString()
    };

    this.updateGuidanceForStage(nextStage);
    return this.loopState;
  }

  public jumpToStage(stage: GuidanceLoopStage): GuidanceLoopState {
    const stages: GuidanceLoopStage[] = [
      'INGEST_GROUND',
      'SEMANTIC_TRAVERSAL',
      'CODE_VARIANCE_AUDIT',
      'COMPLIANCE_GATE',
      'ACTION_DISPATCH',
      'FEEDBACK_LEARN'
    ];
    const idx = stages.indexOf(stage);
    if (idx !== -1) {
      this.loopState.stage = stage;
      this.loopState.stageIndex = idx;
      this.loopState.lastUpdated = new Date().toISOString();
      this.updateGuidanceForStage(stage);
    }
    return this.loopState;
  }

  private updateGuidanceForStage(stage: GuidanceLoopStage) {
    const delta = this.currentScenario.estimatedTrueScope - this.currentScenario.startingScope;

    switch (stage) {
      case 'INGEST_GROUND':
        this.loopState.activeNodeId = 'node_weather_strike';
        this.loopState.activePath = ['node_weather_strike', 'node_property_twin', 'node_inspection_evidence'];
        this.loopState.verifiedRecapture = 0;
        this.loopState.guidanceMessage = `Step 1: Grounding verified. Ingesting physical storm telemetry (${this.currentScenario.hailSize}) for ${this.currentScenario.propertyAddress}. Drone photogrammetry L3 confidence locked.`;
        this.loopState.actionScript = 'FIELD PM PROTOCOL: Take 21-point photographic sequence. Document eave and rake overhang dimensions to verify missing drip edge against City of McKinney building ordinance.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_1_INGESTION',
          property: this.currentScenario.propertyAddress,
          carrierBaseline: this.currentScenario.startingScope,
          estimatedTarget: this.currentScenario.estimatedTrueScope,
          hailObservation: this.currentScenario.hailSize,
          satcalcLevel: 'L3_AERIAL_STEREO'
        };
        break;

      case 'SEMANTIC_TRAVERSAL':
        this.loopState.activeNodeId = 'node_code_drip_edge';
        this.loopState.activePath = ['node_property_twin', 'node_code_drip_edge', 'node_code_ice_water', 'node_code_high_wind'];
        this.loopState.verifiedRecapture = Math.round(delta * 0.35);
        this.loopState.guidanceMessage = `Step 2: Semantic Traversal mapped 3 mandatory IRC 2021 building code nodes omitted in ${this.currentScenario.carrier} scope: Drip Edge (R905.2.8.5), Valley Leak Barrier (R905.1.2), and High-Wind Felt (R905.2.7).`;
        this.loopState.actionScript = 'FIELD PM PROTOCOL: Note the exact linear footage of rakes (uncovered by carrier) and valley intersections. Do not engage in policy interpretation.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_2_GRAPH_TRAVERSAL',
          mappedCodes: this.currentScenario.primaryCodeItems,
          varianceNodesIdentified: 3,
          currentRecaptureDelta: Math.round(delta * 0.35)
        };
        break;

      case 'CODE_VARIANCE_AUDIT':
        this.loopState.activeNodeId = 'node_scope_variance';
        this.loopState.activePath = ['node_carrier_scope', 'node_agent_claimcore', 'node_scope_variance'];
        this.loopState.verifiedRecapture = Math.round(delta * 0.85);
        this.loopState.guidanceMessage = `Step 3: ClaimCore Forensic Audit executed. Total Scope Variance: $${delta.toLocaleString()} | Verified Supported Recapture: $${Math.round(delta * 0.85).toLocaleString()}. Line-item evidence packet generated.`;
        this.loopState.actionScript = 'FIELD PM PROTOCOL: Cross-examine adjuster line items against Xactimate code standards. Highlight municipal ordinance letter signed by Collin County building inspector.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_3_CLAIMCORE_AUDIT',
          carrierInitialRCV: this.currentScenario.startingScope,
          forensicScopeRCV: this.currentScenario.estimatedTrueScope,
          recaptureDelta: Math.round(delta * 0.85),
          varianceChecksum: 'AES-256-0xDF94',
          lineItems: [
            { item: 'RFG DRIP (Drip Edge Eaves & Rakes)', amount: 1425.00, code: 'IRC R905.2.8.5' },
            { item: 'RFG IWS (Self-Adhering Ice/Water Valley Barrier)', amount: 1850.00, code: 'IRC R905.1.2' },
            { item: 'RFG FELT (High-Wind Synthetic Underlayment)', amount: 940.00, code: 'IRC R905.2.7' }
          ]
        };
        break;

      case 'COMPLIANCE_GATE':
        this.loopState.activeNodeId = 'node_compliance_gate';
        this.loopState.activePath = ['node_scope_variance', 'node_compliance_gate'];
        this.loopState.verifiedRecapture = Math.round(delta * 0.95);
        this.loopState.complianceScore = 100;
        this.loopState.guidanceMessage = 'Step 4: Texas Insurance Code § 4102.158 Boundary Gate passed. Zero unauthorized public adjuster language. Texas HB 2102 deductible proof verified on ledger.';
        this.loopState.actionScript = 'FIELD PM PROTOCOL: Ensure all correspondence identifies Nimbus Roofing strictly as the General Contractor preparing repair estimate scopes, NOT negotiating policy rights.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_4_TDI_BOUNDARY_GATE',
          complianceStatus: 'VERIFIED_LEGAL_CONTRACTOR_SCOPE',
          statute: 'TDI Chapter 4102 / HB 2102',
          deductibleProofType: 'bank_transaction_record',
          deductibleVerified: true
        };
        break;

      case 'ACTION_DISPATCH':
        this.loopState.activeNodeId = 'node_material_takeoff';
        this.loopState.activePath = ['node_compliance_gate', 'node_material_takeoff', 'node_crew_dispatch'];
        this.loopState.verifiedRecapture = delta;
        this.loopState.guidanceMessage = `Step 5: Deterministic Action Dispatched. Staged 63-SQ Owens Corning Duration Storm PO with ABC Supply McKinney. QuickBooks/Stripe JSON payload prepared. Master Crew Alpha scheduled.`;
        this.loopState.actionScript = 'OPERATIONS PROTOCOL: Transmit PO-2026-7741 to ABC Supply portal. Lock in ground-drop delivery window for Friday 07:00 AM. Confirm permit pulled with City of McKinney.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_5_ACTION_DISPATCH',
          supplierPO: 'PO-2026-7741-ABC',
          materialQuantity: '187 Bundles OC Duration Storm Onyx Black',
          quickBooksInjection: {
            customer: this.currentScenario.propertyOwner,
            adjustedTotal: this.currentScenario.estimatedTrueScope,
            status: 'ESTIMATE_SUPPLEMENTED'
          },
          crewLead: 'Carlos M. (Master Crew Alpha)'
        };
        break;

      case 'FEEDBACK_LEARN':
        this.loopState.activeNodeId = 'node_lesson_feedback';
        this.loopState.activePath = ['node_crew_dispatch', 'node_lesson_feedback', 'node_founder', 'node_goal_parity'];
        this.loopState.verifiedRecapture = delta;
        this.loopState.entropyGap = 0;
        this.loopState.guidanceMessage = `Step 6: Closed-Loop Guidance Cycle complete! Lesson #142 archived. Scope variance completely resolved ($${delta.toLocaleString()} recaptured). Template updated for all Collin County claims.`;
        this.loopState.actionScript = 'FOUNDER & QA PROTOCOL: Archive claim approval metrics in Sovereign DB. The 100% drip edge enforcement pattern has been reinforced in the intake neural matrix.';
        this.loopState.deterministicPayload = {
          protocol: 'STAGE_6_FEEDBACK_LEARNING_COMPLETE',
          cycleNumber: this.loopState.cycleCount,
          totalRevenueRecaptured: delta,
          timeToFulfillmentDays: 5.2,
          lessonsLearnedAdded: 'Lesson #142: City of McKinney Rakes Enforcement',
          loopStatus: 'STABLE_CLOSED_CYCLE'
        };
        break;
    }
  }
}

export const semanticGuidanceEngine = new SemanticGuidanceEngine();
