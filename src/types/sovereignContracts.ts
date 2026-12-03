import { z } from "zod";

// 1. ToolStatus Enum
export const ToolStatusEnum = z.enum([
  "SUCCESS",
  "PARTIAL",
  "FAILED",
  "UNAUTHORIZED",
  "INVALID_INPUT",
  "NOT_FOUND",
  "CONFLICT",
  "TIMEOUT",
  "REQUIRES_APPROVAL",
]);
export type ToolStatus = z.infer<typeof ToolStatusEnum>;

// 2. TruthVerdict Enum
export const TruthVerdictEnum = z.enum([
  "SUPPORTED",
  "PARTIALLY_SUPPORTED",
  "CONTRADICTED",
  "INSUFFICIENT_EVIDENCE",
  "OUTDATED",
  "NOT_APPLICABLE",
  "REQUIRES_EXPERT_REVIEW",
]);
export type TruthVerdict = z.infer<typeof TruthVerdictEnum>;

// 3. Allowlisted Tool Registry
export const AllowlistedToolNameEnum = z.enum([
  "lookup_service_area",
  "lookup_storm_event",
  "create_lead",
  "create_appointment",
  "analyze_claim",
  "run_satcalc",
  "send_customer_sms",
]);
export type AllowlistedToolName = z.infer<typeof AllowlistedToolNameEnum>;

export interface AllowlistedToolDefinition {
  name: AllowlistedToolName;
  mode: "READ_ONLY" | "SAFE_WRITE" | "REQUIRES_APPROVAL";
  access: "public" | "adminOnly";
  description: string;
  requiresTcpaConsent?: boolean;
}

export const ALLOWLISTED_TOOL_REGISTRY: Record<AllowlistedToolName, AllowlistedToolDefinition> = {
  lookup_service_area: {
    name: "lookup_service_area",
    mode: "READ_ONLY",
    access: "public",
    description: "Verify DFW service area ZIP code, municipal permit rules, and IRC code edition.",
  },
  lookup_storm_event: {
    name: "lookup_storm_event",
    mode: "READ_ONLY",
    access: "public",
    description: "Query NOAA Dual-Pol hail swath and wind speed telemetry for Collin/Denton/Dallas counties.",
  },
  create_lead: {
    name: "create_lead",
    mode: "SAFE_WRITE",
    access: "public",
    description: "Ingest homeowner lead into JobNimbus CRM webhook, BigQuery warehouse, and dual email relay.",
  },
  create_appointment: {
    name: "create_appointment",
    mode: "SAFE_WRITE",
    access: "public",
    description: "Schedule 24-hour Haag-certified storm inspection in McKinney and surrounding DFW cities.",
  },
  analyze_claim: {
    name: "analyze_claim",
    mode: "READ_ONLY",
    access: "adminOnly",
    description: "Forensic IRC building code audit and Xactimate carrier scope delta calculation in integer cents.",
  },
  run_satcalc: {
    name: "run_satcalc",
    mode: "READ_ONLY",
    access: "adminOnly",
    description: "SATCALC v2 trigonometric roof geometry, waste factor, mass-flow, and ABC Supply PO calculator.",
  },
  send_customer_sms: {
    name: "send_customer_sms",
    mode: "REQUIRES_APPROVAL",
    access: "adminOnly",
    description: "Dispatch outbound SMS update via Nancye Omnichannel Triage (+1-214-612-6696).",
    requiresTcpaConsent: true,
  },
};

// 4. Canonical AgentDecision Schema
export const AgentDecisionSchema = z.object({
  intent: z.string(),
  confidence: z.number().min(0).max(1),
  customer_message: z.string(),
  state: z.enum(["OBSERVE", "PLAN", "VALIDATE", "SIMULATE", "ISOLATED_ESCALATION"]),
  next_action: z.string(),
  tool_calls: z.array(
    z.object({
      tool: AllowlistedToolNameEnum,
      args: z.record(z.string(), z.unknown()),
    })
  ),
  missing_information: z.array(z.string()),
  verification_required: z.boolean(),
  approval_required: z.boolean(),
  human_escalation: z.boolean(),
});
export type AgentDecision = z.infer<typeof AgentDecisionSchema>;

// 5. BigQuery Telemetry Schema
export const BigQueryTelemetrySchema = z.object({
  session_id: z.string(),
  agent_id: z.string(),
  protocol: z.literal("NIMBUS-EXEC-PROTOCOL"),
  decision_path: z.array(z.string()),
  skills_used: z.array(z.string()),
  confidence_score: z.number().min(0).max(1),
  timestamp: z.string(),
});
export type BigQueryTelemetry = z.infer<typeof BigQueryTelemetrySchema>;

// 6. Lead Intake Webhook Schema (JobNimbus + BigQuery + Dual Email Relay)
export const LeadIntakeSchema = z.object({
  signal_class: z.literal("01-LEADS"),
  triage_category: z.enum(["ACTIVE_LEAK", "FREE_INSPECTION", "SUPPLEMENT_AUDIT"]),
  lead: z.object({
    name: z.string().min(1, "Full name is required"),
    phone: z.string().min(7, "Valid phone number is required"),
    email: z.string().email("Valid email address is required"),
    address: z.string().min(5, "Property address and ZIP are required"),
    carrier: z.string().optional(),
    roof_age_years: z.number().optional(),
    notes: z.string().optional(),
    tcpa_consent: z.literal(true, {
      message: "TCPA & TX HB 2102 consent is required",
    }),
  }),
  routing_targets: z.array(z.string().email()),
  tenant_id: z.literal("nimbus_roofing"),
  timestamp: z.string(),
});
export type LeadIntakePayload = z.infer<typeof LeadIntakeSchema>;

export interface LeadIntakeResponse {
  tool: "create_lead";
  request_id: string;
  status: ToolStatus;
  data: {
    routed_to: string[];
    triage_category: "ACTIVE_LEAK" | "FREE_INSPECTION" | "SUPPLEMENT_AUDIT";
    jobnimbus_sync: {
      contact_id: string;
      job_id: string;
      workflow_status: string;
      assigned_rep: string;
      webhook_status: "DELIVERED_OK" | "QUEUED_SYNC";
    };
    bigquery_audit: BigQueryTelemetry & {
      dataset: string;
      table: string;
      row_id: string;
    };
  };
  errors: string[];
  timestamp: string;
}
