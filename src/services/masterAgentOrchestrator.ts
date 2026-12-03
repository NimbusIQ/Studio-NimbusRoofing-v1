// Master Website + Public Agent Orchestrator for Nimbus Roofing
// Implements Intent Gate, Consent Gate, Auth Gate, Tool Router, Private Boundary,
// ClaimCore scoped retrieval, SATCALC validation, and Human Review Gate.

import { 
  PublicIntent, 
  UserConsent, 
  AuthenticatedUser, 
  ScopedClaimAuditRecord, 
  ClaimProcessingStatus,
  FinancialLedger
} from "../types/masterArchitecture";
import { runSatcalc, validateFinancialLedger } from "./satcalcEngine";

export interface OrchestrationLogEvent {
  request_id: string;
  session_id: string;
  user_id?: string;
  role: string;
  action: string;
  resource?: string;
  timestamp: string;
  result: "SUCCESS" | "BLOCKED" | "REQUIRES_REVIEW" | "UNAUTHORIZED";
  details?: any;
}

// In-memory audit log and storage for demonstration and ops visibility
const auditLogs: OrchestrationLogEvent[] = [];

// Mock authenticated store of scoped claims (isolated per customer_id)
const scopedClaimDatabase: Record<string, ScopedClaimAuditRecord> = {
  "CLM-TX-75071-884": {
    claim_id: "CLM-TX-75071-884",
    customer_id: "CUST-STONEBRIDGE-01",
    policy_number_masked: "TX-POL-***8921",
    carrier: "State Farm Texas",
    date_of_loss: "May 19, 2024 (Collin County Hail Swath)",
    property_address: "7404 Stonebridge Dr, McKinney, TX 75071",
    status: "REVIEW_REQUIRED",
    preliminary_label: "Preliminary AI-assisted analysis. Not final until reviewed by Nimbus Roofing staff.",
    satcalc_output: runSatcalc({
      footprint_sqft: 4020,
      pitch_slope: 8,
      pitch_factor: 1.20185,
      waste_percent: 0.12,
      eave_linear_feet: 220,
      rake_linear_feet: 140,
      ridge_linear_feet: 110,
      valley_linear_feet: 85,
      penetrations_count: 6
    }),
    financial_ledger: {
      replacement_cost_value: 28450.00,
      actual_cash_value: 19820.00,
      deductible: 3000.00,
      recoverable_depreciation: 8630.00,
      nonrecoverable_depreciation: 0.00,
      prior_insurer_payments: 16820.00,
      approved_supplements: 0.00,
      pending_supplements: 3240.00,
      customer_payments: 3000.00,
      credits: 0.00,
      change_orders: 0.00,
      other_adjustments: 0.00
    },
    financial_validation: validateFinancialLedger({
      replacement_cost_value: 28450.00,
      actual_cash_value: 19820.00,
      deductible: 3000.00,
      recoverable_depreciation: 8630.00,
      nonrecoverable_depreciation: 0.00,
      prior_insurer_payments: 16820.00,
      approved_supplements: 0.00,
      pending_supplements: 3240.00,
      customer_payments: 3000.00,
      credits: 0.00,
      change_orders: 0.00,
      other_adjustments: 0.00
    }),
    missing_code_items: [
      {
        code: "IRC R905.2.8.5",
        description: "Drip Edge Flashing along eaves and rakes (Corrosion-resistant minimum 26 gauge)",
        statutory_citation: "2021 International Residential Code § R905.2.8.5 (City of McKinney Adopted)",
        supplement_delta_estimate: 1480.00
      },
      {
        code: "IRC R905.1.2",
        description: "Ice & Water Shield valley membrane self-adhering polymer modified bitumen",
        statutory_citation: "2021 International Residential Code § R905.1.2",
        supplement_delta_estimate: 1120.00
      },
      {
        code: "IRC R905.2.7",
        description: "Synthetic Underlayment high-wind fastener pattern with mechanical cap-nails",
        statutory_citation: "IRC Table R905.1.1(1) Fastener Schedule",
        supplement_delta_estimate: 640.00
      }
    ]
  }
};

/**
 * 1. Intent Gate: Classifies user prompt into controlled public intent taxonomy
 */
export function classifyPublicIntent(query: string): PublicIntent {
  const lower = query.toLowerCase();
  
  if (lower.includes("emergency") || lower.includes("active leak") || lower.includes("water coming in") || lower.includes("ceiling dripping")) {
    return "EMERGENCY";
  }
  if (lower.includes("storm") || lower.includes("hail") || lower.includes("wind") || lower.includes("radar") || lower.includes("tornado")) {
    return "STORM_DAMAGE";
  }
  if (lower.includes("inspect") || lower.includes("schedule") || lower.includes("book") || lower.includes("appointment") || lower.includes("come out")) {
    return "SCHEDULE_INSPECTION";
  }
  if (lower.includes("upload") || lower.includes("document") || lower.includes("pdf") || lower.includes("send estimate")) {
    return "UPLOAD_DOCUMENTS";
  }
  if (lower.includes("claim") || lower.includes("insurance") || lower.includes("adjuster") || lower.includes("scope") || lower.includes("supplement")) {
    return "NEW_CLAIM_INTAKE";
  }
  if (lower.includes("portal") || lower.includes("login") || lower.includes("my roof") || lower.includes("my project") || lower.includes("status of my")) {
    return "EXISTING_CUSTOMER";
  }
  if (lower.includes("replace") || lower.includes("new roof") || lower.includes("class 4") || lower.includes("shingle")) {
    return "ROOF_REPLACEMENT";
  }
  if (lower.includes("repair") || lower.includes("patch") || lower.includes("fix pipe")) {
    return "ROOF_REPAIR";
  }
  if (lower.includes("area") || lower.includes("mckinney") || lower.includes("frisco") || lower.includes("prosper") || lower.includes("service")) {
    return "SERVICE_AREA";
  }
  
  return "GENERAL_ROOFING";
}

/**
 * 2. Consent Gate: Records explicit customer consent prior to intake or PII collection
 */
export function recordConsent(
  sessionId: string,
  purpose: string,
  fields: string[]
): UserConsent {
  const consent: UserConsent = {
    consent_version: "v2026.1_TX_DISCLOSURE",
    timestamp: new Date().toISOString(),
    purpose,
    session_id: sessionId,
    fields_authorized: fields
  };

  auditLogs.push({
    request_id: `REQ-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    session_id: sessionId,
    role: "public_user",
    action: "USER_CONSENT_RECORDED",
    timestamp: consent.timestamp,
    result: "SUCCESS",
    details: { purpose, fields }
  });

  return consent;
}

/**
 * 3. Authentication Gate: Validates customer identity before crossing private boundary
 */
export function verifyCustomerAuthentication(
  sessionToken?: string
): { authenticated: boolean; user?: AuthenticatedUser; error?: string } {
  if (!sessionToken || sessionToken.trim() === "") {
    return {
      authenticated: false,
      error: "Authentication required to access private claim or project files."
    };
  }

  // Verification logic (token lookup)
  if (sessionToken === "demo_customer_token_75071") {
    return {
      authenticated: true,
      user: {
        user_id: "USR-DUSTIN-CUST-1",
        email: "homeowner@stonebridge.com",
        customer_id: "CUST-STONEBRIDGE-01",
        authorized_claim_ids: ["CLM-TX-75071-884"],
        role: "customer",
        session_token: sessionToken
      }
    };
  }

  if (sessionToken === "demo_staff_token_nimbus") {
    return {
      authenticated: true,
      user: {
        user_id: "USR-STAFF-DMOORE",
        email: "dustin@nimbusroofing.com",
        customer_id: "STAFF-INTERNAL",
        authorized_claim_ids: ["CLM-TX-75071-884"],
        role: "staff",
        session_token: sessionToken
      }
    };
  }

  return {
    authenticated: false,
    error: "Invalid or expired session token."
  };
}

/**
 * 4. Controlled Tool Router: Enforces intent, consent, and authorization boundaries
 */
export interface ToolRouteParams {
  toolName: string;
  intent: PublicIntent;
  consent?: UserConsent;
  authUser?: AuthenticatedUser;
  args: Record<string, any>;
  sessionId: string;
}

export interface ToolRouteResponse {
  allowed: boolean;
  status: "EXECUTED" | "BLOCKED_CONSENT_REQUIRED" | "BLOCKED_AUTH_REQUIRED" | "INTENT_MISMATCH";
  message: string;
  data?: any;
}

export function routeToolCall(params: ToolRouteParams): ToolRouteResponse {
  const { toolName, intent, consent, authUser, args, sessionId } = params;
  const requestId = `REQ-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

  // Rule 8: Public agent NEVER accesses private claim records without Auth Gate
  if (toolName === "getPrivateClaimFile" || toolName === "retrieveCustomerLedger") {
    if (!authUser || !authUser.customer_id) {
      auditLogs.push({
        request_id: requestId,
        session_id: sessionId,
        role: "public_user",
        action: `BLOCKED_${toolName}`,
        timestamp: new Date().toISOString(),
        result: "UNAUTHORIZED",
        details: "Attempted unauthenticated access to private ClaimCore boundary"
      });

      return {
        allowed: false,
        status: "BLOCKED_AUTH_REQUIRED",
        message: "Access to private claim records requires verified customer authentication. Please log in."
      };
    }

    // Scoped retrieval rule: customer can ONLY access their own authorized claims
    const requestedClaimId = args.claim_id;
    if (
      authUser.role !== "staff" && 
      (!requestedClaimId || !authUser.authorized_claim_ids.includes(requestedClaimId))
    ) {
      auditLogs.push({
        request_id: requestId,
        session_id: sessionId,
        user_id: authUser.user_id,
        role: authUser.role,
        action: `CROSS_CUSTOMER_VIOLATION_${toolName}`,
        timestamp: new Date().toISOString(),
        result: "UNAUTHORIZED",
        details: { requestedClaimId, authorized: authUser.authorized_claim_ids }
      });

      return {
        allowed: false,
        status: "BLOCKED_AUTH_REQUIRED",
        message: "Authorization denied: You are not authorized to view the requested claim document."
      };
    }

    // Return scoped claim record with mandatory preliminary label
    const record = scopedClaimDatabase[requestedClaimId];
    auditLogs.push({
      request_id: requestId,
      session_id: sessionId,
      user_id: authUser.user_id,
      role: authUser.role,
      action: `SCOPED_RETRIEVAL_${toolName}`,
      resource: requestedClaimId,
      timestamp: new Date().toISOString(),
      result: "SUCCESS"
    });

    return {
      allowed: true,
      status: "EXECUTED",
      message: "Authorized scoped claim record retrieved from ClaimCore private vault.",
      data: record
    };
  }

  // Lead / Inspection scheduling requires Consent Gate
  if (toolName === "scheduleRoofInspection" || toolName === "createLead") {
    if (!consent || !consent.fields_authorized.includes("contact_phone")) {
      return {
        allowed: false,
        status: "BLOCKED_CONSENT_REQUIRED",
        message: "To schedule your inspection, Nimbus Roofing needs your consent to collect contact details."
      };
    }

    auditLogs.push({
      request_id: requestId,
      session_id: sessionId,
      role: "public_user",
      action: toolName,
      timestamp: new Date().toISOString(),
      result: "SUCCESS",
      details: { address: args.address }
    });

    return {
      allowed: true,
      status: "EXECUTED",
      message: "Roof inspection appointment requested successfully. A Nimbus Project Manager will confirm.",
      data: { confirmation_id: `NIMBUS-INSP-${Math.floor(100000 + Math.random() * 900000)}` }
    };
  }

  // Public tools: General roofing info, storm telemetry
  if (toolName === "getStormInformation" || toolName === "getRoofingServiceInformation") {
    return {
      allowed: true,
      status: "EXECUTED",
      message: "Public roofing knowledge retrieved.",
      data: {
        market: "McKinney / Collin County, TX",
        standard: "IRC 2021 Texas Code",
        shingles: "Owens Corning Duration Class 4 IR & GAF Timberline HDZ"
      }
    };
  }

  return {
    allowed: true,
    status: "EXECUTED",
    message: "Tool executed.",
    data: { ok: true }
  };
}

/**
 * 5. Human-in-the-Loop Review State Machine
 * Transitions: UPLOADED -> EXTRACTED -> VALIDATED -> REVIEW_REQUIRED -> STAFF_APPROVED -> FINAL
 */
export function transitionClaimState(
  claimId: string,
  newStatus: ClaimProcessingStatus,
  staffUser: AuthenticatedUser,
  notes?: string
): ScopedClaimAuditRecord {
  if (staffUser.role !== "staff" && staffUser.role !== "admin") {
    throw new Error("Only authorized Nimbus Roofing staff can approve or finalize claim reconciliations.");
  }

  const record = scopedClaimDatabase[claimId];
  if (!record) {
    throw new Error(`Claim ID ${claimId} not found.`);
  }

  record.status = newStatus;
  if (newStatus === "STAFF_APPROVED" || newStatus === "FINAL") {
    record.staff_reviewer = {
      name: staffUser.email,
      reviewed_at: new Date().toISOString(),
      signature_hash: `SIG-${Math.random().toString(36).substring(2, 12).toUpperCase()}`
    };
  }

  auditLogs.push({
    request_id: `REQ-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    session_id: "STAFF_PORTAL",
    user_id: staffUser.user_id,
    role: staffUser.role,
    action: `CLAIM_STATE_TRANSITION_TO_${newStatus}`,
    resource: claimId,
    timestamp: new Date().toISOString(),
    result: "SUCCESS",
    details: { notes }
  });

  return record;
}

/**
 * Retrieve current audit logs for the ops monitoring dashboard
 */
export function getOrchestrationAuditLogs(): OrchestrationLogEvent[] {
  return [...auditLogs];
}
