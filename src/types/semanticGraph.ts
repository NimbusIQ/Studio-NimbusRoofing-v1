export type SemanticDomain = 
  | 'strategy'
  | 'intelligence'
  | 'regulatory_code'
  | 'claim_forensics'
  | 'operations'
  | 'agent_swarm'
  | 'verification_gate';

export type NodeStatus = 'verified' | 'pending' | 'active' | 'flagged' | 'dispatched';

export interface SemanticNode {
  id: string;
  name: string;
  domain: SemanticDomain;
  type: string;
  status: NodeStatus;
  description: string;
  confidence: number; // 0.0 to 1.0
  x: number;
  y: number;
  metadata?: Record<string, any>;
  guidanceNotes?: string;
  codeCitation?: string;
  financialDelta?: number;
}

export interface SemanticEdge {
  id: string;
  source: string;
  target: string;
  relation: 
    | 'OWNS'
    | 'SETS_GOAL'
    | 'ASSESSES_RISK'
    | 'REQUIRES_CODE'
    | 'AUDITS_VARIANCE'
    | 'VERIFIES_TRUTH'
    | 'DISPATCHES'
    | 'EXECUTES_PO'
    | 'FEEDS_BACK'
    | 'INFORMS_DECISION'
    | 'MITIGATES_RISK';
  label: string;
  weight?: number;
  isLoopBack?: boolean;
}

export type GuidanceLoopStage = 
  | 'INGEST_GROUND'
  | 'SEMANTIC_TRAVERSAL'
  | 'CODE_VARIANCE_AUDIT'
  | 'COMPLIANCE_GATE'
  | 'ACTION_DISPATCH'
  | 'FEEDBACK_LEARN';

export interface GuidanceLoopState {
  stage: GuidanceLoopStage;
  stageIndex: number;
  totalStages: number;
  cycleCount: number;
  activeNodeId: string;
  activePath: string[];
  entropyGap: number; // In dollars or points
  verifiedRecapture: number; // In dollars
  complianceScore: number; // 0-100%
  guidanceMessage: string;
  actionScript: string;
  lastUpdated: string;
  scenarioId: string;
  deterministicPayload: Record<string, any>;
}

export interface GuidanceScenario {
  id: string;
  title: string;
  propertyAddress: string;
  propertyOwner: string;
  carrier: string;
  stormDate: string;
  hailSize: string;
  startingScope: number;
  estimatedTrueScope: number;
  description: string;
  primaryCodeItems: string[];
}
