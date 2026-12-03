// Master Architecture Types for NimbusRoofing.com

export type PublicIntent =
  | "GENERAL_ROOFING"
  | "ROOF_REPAIR"
  | "ROOF_REPLACEMENT"
  | "STORM_DAMAGE"
  | "SCHEDULE_INSPECTION"
  | "NEW_CLAIM_INTAKE"
  | "EXISTING_CUSTOMER"
  | "UPLOAD_DOCUMENTS"
  | "SERVICE_AREA"
  | "EMERGENCY"
  | "UNKNOWN";

export interface UserConsent {
  consent_version: string;
  timestamp: string;
  purpose: string;
  session_id: string;
  fields_authorized: string[];
}

export interface AuthenticatedUser {
  user_id: string;
  email: string;
  customer_id: string;
  authorized_claim_ids: string[];
  role: "customer" | "staff" | "admin";
  session_token: string;
}

export type ClaimProcessingStatus =
  | "UPLOADED"
  | "EXTRACTED"
  | "VALIDATED"
  | "REVIEW_REQUIRED"
  | "STAFF_APPROVED"
  | "FINAL"
  | "VALIDATION_FAILED";

// SATCALC Deterministic Math & Geometry
export interface SatcalcInputs {
  footprint_sqft: number;
  pitch_slope: number; // e.g. 8 for 8/12
  pitch_factor: number; // e.g. 1.201878 for 8/12
  waste_percent: number; // 0.10 to 0.15
  eave_linear_feet: number;
  rake_linear_feet: number;
  ridge_linear_feet: number;
  valley_linear_feet: number;
  penetrations_count: number;
}

export interface SatcalcOutput {
  base_squares: number;
  pitch_adjusted_squares: number;
  gross_squares_with_waste: number;
  shingle_bundles_required: number; // 3 bundles per SQ
  starter_strip_linear_feet: number; // eave + rake
  drip_edge_linear_feet: number; // eave + rake (IRC R905.2.8.5)
  drip_edge_bundles_10ft: number;
  valley_membrane_sqft: number; // valley LF * 3ft width (IRC R905.1.2)
  ice_and_water_rolls_needed: number; // 200 sqft/roll
  synthetic_underlayment_rolls: number; // 1000 sqft/roll
  pipe_jack_flashing_count: number;
}

// Deterministic Financial Validation
export interface FinancialLedger {
  replacement_cost_value: number; // RCV
  actual_cash_value: number; // ACV
  deductible: number; // Texas HB 2102 statutory deductible
  recoverable_depreciation: number;
  nonrecoverable_depreciation: number;
  prior_insurer_payments: number;
  approved_supplements: number;
  pending_supplements: number;
  customer_payments: number;
  credits: number;
  change_orders: number;
  other_adjustments: number;
}

export interface FinancialValidationResult {
  is_valid: boolean;
  prohibitDerivedBalanceWithoutLedger: true;
  validation_status: "RECONCILED" | "REQUIRES_REVIEW" | "VALIDATION_FAILED";
  calculated_reconciliation_delta: number;
  calculated_net_claim_due: number;
  discrepancies: string[];
  audit_notes: string[];
}

export interface ScopedClaimAuditRecord {
  claim_id: string;
  customer_id: string;
  policy_number_masked: string;
  carrier: string;
  date_of_loss: string;
  property_address: string;
  status: ClaimProcessingStatus;
  preliminary_label: "Preliminary AI-assisted analysis. Not final until reviewed by Nimbus Roofing staff.";
  satcalc_output: SatcalcOutput;
  financial_ledger: FinancialLedger;
  financial_validation: FinancialValidationResult;
  missing_code_items: {
    code: string;
    description: string;
    statutory_citation: string;
    supplement_delta_estimate: number;
  }[];
  staff_reviewer?: {
    name: string;
    reviewed_at: string;
    signature_hash: string;
  };
}

// Cloudflare & DNSSEC System Types
export interface DnsRecord {
  type: "A" | "CNAME" | "MX" | "TXT" | "NS";
  name: string;
  content: string;
  proxy_status: "Proxied" | "DNS only";
  ttl: string;
  priority?: number;
  category: "web" | "mail" | "security" | "verification";
  verified: boolean;
}

export interface CloudflareZoneAudit {
  domain: string;
  status: "Pending Nameserver Verification" | "Active" | "Moved";
  registrar: string;
  assigned_nameservers: string[];
  current_registrar_nameservers: string[];
  dnssec_status: {
    godaddy_enabled: boolean;
    cloudflare_ready: boolean;
    warning: string;
    action_required: string;
  };
  mail_flow_safety: {
    mx_present: boolean;
    spf_present: boolean;
    dkim_present: boolean;
    dmarc_present: boolean;
    google_mail_exchangers_found: boolean;
    is_safe: boolean;
  };
  records: DnsRecord[];
  account_id: string;
  zone_id: string;
}
