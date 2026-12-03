import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Calculator, 
  UserCheck, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ArrowRight, 
  Send,
  Eye,
  Check,
  RefreshCw,
  Sliders,
  DollarSign,
  Layers
} from "lucide-react";
import { 
  PublicIntent, 
  SatcalcInputs, 
  SatcalcOutput, 
  FinancialLedger, 
  FinancialValidationResult,
  ClaimProcessingStatus
} from "../../types/masterArchitecture";
import { 
  classifyPublicIntent, 
  recordConsent, 
  verifyCustomerAuthentication, 
  routeToolCall, 
  transitionClaimState,
  getOrchestrationAuditLogs
} from "../../services/masterAgentOrchestrator";
import { runSatcalc, validateFinancialLedger } from "../../services/satcalcEngine";

export function MasterAgentPipelineConsole() {
  const [activeTab, setActiveTab] = useState<"pipeline" | "satcalc" | "validation" | "human_review">("pipeline");

  // Pipeline Live Interactive State
  const [userQuery, setUserQuery] = useState("Can you tell me if hail damaged my roof in Stonebridge Ranch?");
  const [currentIntent, setCurrentIntent] = useState<PublicIntent>("STORM_DAMAGE");
  const [hasConsent, setHasConsent] = useState(false);
  const [authRole, setAuthRole] = useState<"public" | "customer" | "staff">("public");
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const [activeToolResult, setActiveToolResult] = useState<any>(null);

  // SATCALC Inputs State
  const [satInputs, setSatInputs] = useState<SatcalcInputs>({
    footprint_sqft: 3850,
    pitch_slope: 8,
    pitch_factor: 1.20185,
    waste_percent: 0.12,
    eave_linear_feet: 210,
    rake_linear_feet: 130,
    ridge_linear_feet: 95,
    valley_linear_feet: 80,
    penetrations_count: 5
  });

  const [satOutput, setSatOutput] = useState<SatcalcOutput>(runSatcalc(satInputs));

  // Financial Ledger State
  const [ledger, setLedger] = useState<FinancialLedger>({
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
  });

  const [validationResult, setValidationResult] = useState<FinancialValidationResult>(
    validateFinancialLedger(ledger)
  );

  // Human Review State
  const [claimStatus, setClaimStatus] = useState<ClaimProcessingStatus>("REVIEW_REQUIRED");
  const [reviewerSignature, setReviewerSignature] = useState<string | null>(null);

  // Execute Pipeline step
  const handleTestPipeline = () => {
    const classified = classifyPublicIntent(userQuery);
    setCurrentIntent(classified);

    const logs: string[] = [];
    logs.push(`[1. INTENT GATE] Query classified as: ${classified}`);

    let sessionToken = "";
    if (authRole === "customer") sessionToken = "demo_customer_token_75071";
    if (authRole === "staff") sessionToken = "demo_staff_token_nimbus";

    const authCheck = verifyCustomerAuthentication(sessionToken);
    logs.push(`[2. AUTH GATE] User status: ${authRole.toUpperCase()} (Authenticated: ${authCheck.authenticated})`);

    const consentObj = hasConsent 
      ? recordConsent("session_live_test", "Roof inspection & claim scope analysis", ["contact_phone", "property_address"])
      : undefined;

    logs.push(`[3. CONSENT GATE] Consent status: ${hasConsent ? "GRANTED (v2026.1_TX_DISCLOSURE)" : "NOT GRANTED"}`);

    // Route tool test
    let toolToTest = "getStormInformation";
    if (classified === "SCHEDULE_INSPECTION") toolToTest = "scheduleRoofInspection";
    if (classified === "NEW_CLAIM_INTAKE" || classified === "EXISTING_CUSTOMER") toolToTest = "getPrivateClaimFile";

    logs.push(`[4. CONTROLLED TOOL ROUTER] Routing tool request: '${toolToTest}'`);

    const result = routeToolCall({
      toolName: toolToTest,
      intent: classified,
      consent: consentObj,
      authUser: authCheck.user,
      args: { claim_id: "CLM-TX-75071-884", address: "Stonebridge Ranch, McKinney TX" },
      sessionId: "session_live_test"
    });

    if (result.allowed) {
      logs.push(`[5. PRIVATE BOUNDARY & RETRIEVAL] Execution SUCCESS: ${result.message}`);
    } else {
      logs.push(`[5. PRIVATE BOUNDARY BLOCKED] ${result.status}: ${result.message}`);
    }

    setPipelineLogs(logs);
    setActiveToolResult(result);
  };

  const handleRecalculateSatcalc = () => {
    const out = runSatcalc(satInputs);
    setSatOutput(out);
  };

  const handleValidateLedger = () => {
    const res = validateFinancialLedger(ledger);
    setValidationResult(res);
  };

  const handleStaffApproveClaim = () => {
    const staffUser = {
      user_id: "USR-STAFF-DMOORE",
      email: "dustin@nimbusroofing.com",
      customer_id: "STAFF-INTERNAL",
      authorized_claim_ids: ["CLM-TX-75071-884"],
      role: "staff" as const,
      session_token: "demo_staff_token_nimbus"
    };

    const updated = transitionClaimState(
      "CLM-TX-75071-884",
      "STAFF_APPROVED",
      staffUser,
      "Forensic verification complete: IRC 2021 Drip Edge & Valley Barrier documented. Reconciled."
    );

    setClaimStatus(updated.status);
    setReviewerSignature(updated.staff_reviewer?.signature_hash || "SIG-APPROVED-001");
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>Master Architecture Specification &middot; Section 1 &amp; 38</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
          <span>Nimbus iQ Master Agent Engine</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1 max-w-3xl">
          Deterministic 8-stage boundary pipeline: Public Website Agent &rarr; Intent Gate &rarr; Consent Gate &rarr; Auth Gate &rarr; Controlled Tool Router &rarr; Private Boundary (ClaimCore) &rarr; SATCALC Math &rarr; Financial Validation Gate &rarr; Human Review.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab("pipeline")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "pipeline"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
              : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800"
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>1. Intent &amp; Boundary Pipeline</span>
        </button>

        <button
          onClick={() => setActiveTab("satcalc")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "satcalc"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
              : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800"
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>2. SATCALC Geometry Engine</span>
        </button>

        <button
          onClick={() => setActiveTab("validation")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "validation"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
              : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800"
          }`}
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span>3. Financial Validation Gate</span>
        </button>

        <button
          onClick={() => setActiveTab("human_review")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "human_review"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
              : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800"
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>4. Human Review Gate</span>
        </button>
      </div>

      {/* TAB 1: INTENT & BOUNDARY PIPELINE */}
      {activeTab === "pipeline" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls & Inputs */}
          <div className="lg:col-span-1 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-5">
            <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">
              Pipeline Test Harness
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400">User Query to Public Agent</label>
              <textarea
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-sans text-white focus:outline-none focus:border-blue-500"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  "Hail damage in Stonebridge",
                  "Schedule an inspection for tomorrow",
                  "I want to see my insurance claim balance",
                  "Emergency: active water leak in master bedroom"
                ].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => setUserQuery(sample)}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* Auth Simulator */}
            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <label className="text-xs font-mono text-zinc-400">Simulate Identity Gate</label>
              <div className="grid grid-cols-3 gap-2">
                {(["public", "customer", "staff"] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => setAuthRole(role)}
                    className={`py-2 px-3 rounded-lg text-xs font-mono capitalize transition cursor-pointer ${
                      authRole === role
                        ? "bg-blue-600 text-white font-bold"
                        : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Consent Toggle */}
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-zinc-300 block">Consent Gate Granted</span>
                <span className="text-[10px] text-zinc-500">Texas HB 2102 &amp; PII disclosure</span>
              </div>
              <input
                type="checkbox"
                checked={hasConsent}
                onChange={(e) => setHasConsent(e.target.checked)}
                className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-blue-600 cursor-pointer"
              />
            </div>

            <button
              onClick={handleTestPipeline}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Execute 8-Stage Gate Check</span>
            </button>
          </div>

          {/* Pipeline Visual Diagram & Output */}
          <div className="lg:col-span-2 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-6">
            <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">
              Live Architectural Boundary Diagram
            </h3>

            {/* Flow Steps */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-blue-500/30 space-y-1">
                <div className="text-[10px] text-blue-400 font-bold">1. INTENT GATE</div>
                <div className="text-white font-bold truncate">{currentIntent}</div>
                <div className="text-[9px] text-zinc-500">Deterministic Taxonomy</div>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1 ${
                hasConsent ? "bg-zinc-950 border-emerald-500/30 text-emerald-400" : "bg-zinc-950 border-zinc-800 text-zinc-500"
              }`}>
                <div className="text-[10px] font-bold">2. CONSENT GATE</div>
                <div className="font-bold">{hasConsent ? "AUTHORIZED" : "UNAUTHORIZED"}</div>
                <div className="text-[9px] text-zinc-500">Explicit PII Release</div>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1 ${
                authRole !== "public" ? "bg-zinc-950 border-emerald-500/30 text-emerald-400" : "bg-zinc-950 border-zinc-800 text-zinc-500"
              }`}>
                <div className="text-[10px] font-bold">3. AUTH GATE</div>
                <div className="font-bold">{authRole.toUpperCase()}</div>
                <div className="text-[9px] text-zinc-500">Server Identity Token</div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-purple-500/30 space-y-1">
                <div className="text-[10px] text-purple-400 font-bold">4. PRIVATE BOUNDARY</div>
                <div className="text-white font-bold">{authRole === "public" ? "BLOCKED" : "CLAIMCORE ACCESSED"}</div>
                <div className="text-[9px] text-zinc-500">Scoped Retrieval Only</div>
              </div>
            </div>

            {/* Terminal Pipeline Log Stream */}
            <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-[10px] text-zinc-500">
                <span>GATE VERIFICATION AUDIT TRAIL</span>
                <span>REAL-TIME DETERMINISTIC CHECK</span>
              </div>

              {pipelineLogs.length === 0 ? (
                <div className="text-zinc-600 py-6 text-center">
                  Click &quot;Execute 8-Stage Gate Check&quot; to test the architectural boundary.
                </div>
              ) : (
                <div className="space-y-1.5 pt-1">
                  {pipelineLogs.map((log, i) => (
                    <div 
                      key={i} 
                      className={`leading-relaxed ${
                        log.includes("BLOCKED") || log.includes("UNAUTHORIZED")
                          ? "text-red-400"
                          : log.includes("SUCCESS") || log.includes("AUTHORIZED")
                          ? "text-emerald-400"
                          : "text-zinc-300"
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Active Output preview */}
            {activeToolResult && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">TOOL ROUTER OUTPUT</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    activeToolResult.allowed ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                  }`}>
                    {activeToolResult.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-200">{activeToolResult.message}</p>
                {activeToolResult.data?.preliminary_label && (
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-mono">
                    ⚠️ {activeToolResult.data.preliminary_label}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SATCALC GEOMETRY ENGINE */}
      {activeTab === "satcalc" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SATCALC Parameter Sliders */}
          <div className="lg:col-span-1 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">
              Roof Takeoff Parameters
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>Footprint Area:</span>
                  <span className="text-white font-bold">{satInputs.footprint_sqft} sq ft</span>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="6000"
                  step="50"
                  value={satInputs.footprint_sqft}
                  onChange={(e) => {
                    const footprint_sqft = Number(e.target.value);
                    setSatInputs(prev => ({ ...prev, footprint_sqft }));
                    setSatOutput(runSatcalc({ ...satInputs, footprint_sqft }));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>Roof Pitch:</span>
                  <span className="text-white font-bold">{satInputs.pitch_slope}/12</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="14"
                  step="1"
                  value={satInputs.pitch_slope}
                  onChange={(e) => {
                    const pitch_slope = Number(e.target.value);
                    setSatInputs(prev => ({ ...prev, pitch_slope }));
                    setSatOutput(runSatcalc({ ...satInputs, pitch_slope }));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>Waste Factor:</span>
                  <span className="text-white font-bold">{Math.round(satInputs.waste_percent * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.08"
                  max="0.20"
                  step="0.01"
                  value={satInputs.waste_percent}
                  onChange={(e) => {
                    const waste_percent = Number(e.target.value);
                    setSatInputs(prev => ({ ...prev, waste_percent }));
                    setSatOutput(runSatcalc({ ...satInputs, waste_percent }));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800">
                <div>
                  <label className="text-[10px] text-zinc-500">Eave LF</label>
                  <input
                    type="number"
                    value={satInputs.eave_linear_feet}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSatInputs(prev => ({ ...prev, eave_linear_feet: val }));
                      setSatOutput(runSatcalc({ ...satInputs, eave_linear_feet: val }));
                    }}
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500">Rake LF</label>
                  <input
                    type="number"
                    value={satInputs.rake_linear_feet}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSatInputs(prev => ({ ...prev, rake_linear_feet: val }));
                      setSatOutput(runSatcalc({ ...satInputs, rake_linear_feet: val }));
                    }}
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500">Valley LF (IRC R905.1.2)</label>
                  <input
                    type="number"
                    value={satInputs.valley_linear_feet}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSatInputs(prev => ({ ...prev, valley_linear_feet: val }));
                      setSatOutput(runSatcalc({ ...satInputs, valley_linear_feet: val }));
                    }}
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500">Ridge LF</label>
                  <input
                    type="number"
                    value={satInputs.ridge_linear_feet}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSatInputs(prev => ({ ...prev, ridge_linear_feet: val }));
                      setSatOutput(runSatcalc({ ...satInputs, ridge_linear_feet: val }));
                    }}
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SATCALC Takeoff Output */}
          <div className="lg:col-span-2 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">
                  SATCALC Deterministic Takeoff Output
                </h3>
                <p className="text-xs text-zinc-400">Pure geometric math. LLM outputs never override this calculation.</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                Deterministic CAD Match
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500">BASE SQUARES</div>
                <div className="text-xl font-bold text-white mt-1">{satOutput.base_squares} SQ</div>
                <div className="text-[9px] text-zinc-500">Flat Plane (÷100)</div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500">PITCH FACTOR</div>
                <div className="text-xl font-bold text-blue-400 mt-1">
                  {satOutput.pitch_adjusted_squares} SQ
                </div>
                <div className="text-[9px] text-zinc-500">{satInputs.pitch_slope}/12 slope adjustment</div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-blue-500/40 bg-blue-500/5">
                <div className="text-[10px] text-blue-300">GROSS SQ (W/ WASTE)</div>
                <div className="text-xl font-bold text-white mt-1">
                  {satOutput.gross_squares_with_waste} SQ
                </div>
                <div className="text-[9px] text-blue-400">{Math.round(satInputs.waste_percent * 100)}% waste factored</div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500">SHINGLE BUNDLES</div>
                <div className="text-xl font-bold text-emerald-400 mt-1">
                  {satOutput.shingle_bundles_required}
                </div>
                <div className="text-[9px] text-zinc-500">3 bundles per SQ</div>
              </div>
            </div>

            {/* Code Components Specified by SATCALC */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3 font-mono text-xs">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Texas IRC 2021 Code-Mandated Quantities
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-400">IRC R905.2.8.5 Drip Edge</div>
                  <div className="text-sm font-bold text-white mt-0.5">{satOutput.drip_edge_linear_feet} LF</div>
                  <div className="text-[10px] text-zinc-500">({satOutput.drip_edge_bundles_10ft} bundles of 10-ft sticks)</div>
                </div>

                <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-400">IRC R905.1.2 Valley Barrier</div>
                  <div className="text-sm font-bold text-white mt-0.5">{satOutput.valley_membrane_sqft} sq ft</div>
                  <div className="text-[10px] text-zinc-500">({satOutput.ice_and_water_rolls_needed} rolls Ice &amp; Water)</div>
                </div>

                <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                  <div className="text-[10px] text-zinc-400">Synthetic Underlayment</div>
                  <div className="text-sm font-bold text-white mt-0.5">{satOutput.synthetic_underlayment_rolls} Rolls</div>
                  <div className="text-[10px] text-zinc-500">(10 SQ / roll high-wind)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIAL VALIDATION GATE */}
      {activeTab === "validation" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ledger Inputs */}
          <div className="lg:col-span-1 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-4 font-mono text-xs">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Carrier Ledger Inputs
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-zinc-400 block">Replacement Cost Value (RCV)</label>
                <input
                  type="number"
                  value={ledger.replacement_cost_value}
                  onChange={(e) => {
                    const replacement_cost_value = Number(e.target.value);
                    const updated = { ...ledger, replacement_cost_value };
                    setLedger(updated);
                    setValidationResult(validateFinancialLedger(updated));
                  }}
                  className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block">Actual Cash Value (ACV)</label>
                <input
                  type="number"
                  value={ledger.actual_cash_value}
                  onChange={(e) => {
                    const actual_cash_value = Number(e.target.value);
                    const updated = { ...ledger, actual_cash_value };
                    setLedger(updated);
                    setValidationResult(validateFinancialLedger(updated));
                  }}
                  className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block">Recoverable Depreciation</label>
                <input
                  type="number"
                  value={ledger.recoverable_depreciation}
                  onChange={(e) => {
                    const recoverable_depreciation = Number(e.target.value);
                    const updated = { ...ledger, recoverable_depreciation };
                    setLedger(updated);
                    setValidationResult(validateFinancialLedger(updated));
                  }}
                  className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block">Deductible (Texas HB 2102)</label>
                <input
                  type="number"
                  value={ledger.deductible}
                  onChange={(e) => {
                    const deductible = Number(e.target.value);
                    const updated = { ...ledger, deductible };
                    setLedger(updated);
                    setValidationResult(validateFinancialLedger(updated));
                  }}
                  className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block">Prior Insurer Checks Issued</label>
                <input
                  type="number"
                  value={ledger.prior_insurer_payments}
                  onChange={(e) => {
                    const prior_insurer_payments = Number(e.target.value);
                    const updated = { ...ledger, prior_insurer_payments };
                    setLedger(updated);
                    setValidationResult(validateFinancialLedger(updated));
                  }}
                  className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Validation Engine Results */}
          <div className="lg:col-span-2 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">
                  Rule 19: Prohibit Derived Balance Without Ledger
                </h3>
                <p className="text-xs text-zinc-400">Deterministic check: RCV == ACV + Depreciation to the penny.</p>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                validationResult.validation_status === "RECONCILED"
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                  : "bg-amber-500/15 text-amber-400 border-amber-500/30"
              }`}>
                {validationResult.validation_status}
              </span>
            </div>

            {/* Reconciliation Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-zinc-500">CALCULATED NET DUE TO CONTRACTOR</div>
                <div className="text-2xl font-bold text-white mt-1">
                  ${validationResult.calculated_net_claim_due.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-zinc-400">
                  (RCV - Deductible - Prior Paid)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-zinc-500">RECONCILIATION DELTA</div>
                <div className={`text-2xl font-bold mt-1 ${
                  Math.abs(validationResult.calculated_reconciliation_delta) < 0.02 ? "text-emerald-400" : "text-red-400"
                }`}>
                  ${validationResult.calculated_reconciliation_delta.toFixed(2)}
                </div>
                <div className="text-[10px] text-zinc-400">
                  {Math.abs(validationResult.calculated_reconciliation_delta) < 0.02 ? "Balanced" : "Ledger Discrepancy"}
                </div>
              </div>
            </div>

            {/* Discrepancies & Notes */}
            <div className="space-y-3 font-mono text-xs">
              {validationResult.discrepancies.length > 0 && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Discrepancies Detected (Fails Closed):</span>
                  </div>
                  {validationResult.discrepancies.map((d, i) => (
                    <div key={i} className="text-xs">&bull; {d}</div>
                  ))}
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300 space-y-1">
                <div className="font-bold text-zinc-400">Audit Notes:</div>
                {validationResult.audit_notes.map((note, i) => (
                  <div key={i} className="text-xs text-zinc-400">&bull; {note}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HUMAN REVIEW GATE */}
      {activeTab === "human_review" && (
        <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white font-mono uppercase">
                Section 20 &amp; 21: Human-in-the-Loop Claim Review State Machine
              </h3>
              <p className="text-xs text-zinc-400">
                No AI-generated supplement or code determination becomes final without affirmative human review.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-zinc-500">Current Status:</span>
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                claimStatus === "STAFF_APPROVED" || claimStatus === "FINAL"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              }`}>
                {claimStatus}
              </span>
            </div>
          </div>

          {/* Mandatory Label Banner */}
          <div className="p-4 rounded-xl bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                  Mandatory Preliminary AI Label (Section 21)
                </div>
                <div className="text-xs text-zinc-300 mt-0.5">
                  &quot;Preliminary AI-assisted analysis. Not final until reviewed by Nimbus Roofing staff.&quot;
                </div>
              </div>
            </div>
            {claimStatus !== "STAFF_APPROVED" ? (
              <button
                onClick={handleStaffApproveClaim}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-900/30"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Affirmatively Approve as Staff</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Approved by Dustin Moore</span>
              </div>
            )}
          </div>

          {/* State Machine Visualizer */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
            {[
              { status: "UPLOADED", label: "1. Uploaded" },
              { status: "EXTRACTED", label: "2. Extracted (Gemini)" },
              { status: "VALIDATED", label: "3. SATCALC Validated" },
              { status: "REVIEW_REQUIRED", label: "4. Review Required" },
              { status: "STAFF_APPROVED", label: "5. Staff Approved" }
            ].map((step, idx) => {
              const isCurrent = claimStatus === step.status;
              const isPassed = 
                (claimStatus === "STAFF_APPROVED" && idx <= 4) ||
                (claimStatus === "REVIEW_REQUIRED" && idx <= 3);

              return (
                <div
                  key={step.status}
                  className={`p-3.5 rounded-xl border transition ${
                    isCurrent
                      ? "bg-blue-600/20 border-blue-500 text-white font-bold"
                      : isPassed
                      ? "bg-zinc-950 border-emerald-500/30 text-emerald-400"
                      : "bg-zinc-950/60 border-zinc-800 text-zinc-500"
                  }`}
                >
                  <div className="text-[10px] text-zinc-400 uppercase">Stage {idx + 1}</div>
                  <div className="mt-1">{step.label}</div>
                </div>
              );
            })}
          </div>

          {reviewerSignature && (
            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs flex items-center justify-between text-zinc-400">
              <span>Cryptographic Staff Signature: <strong className="text-zinc-200">{reviewerSignature}</strong></span>
              <span>Reviewer: <strong className="text-zinc-200">dustin@nimbusroofing.com</strong></span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
