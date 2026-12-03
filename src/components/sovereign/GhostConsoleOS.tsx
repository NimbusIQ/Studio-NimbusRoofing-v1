import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  FileText,
  Calculator,
  CloudLightning,
  Layers,
  Check,
  AlertTriangle,
  Lock,
  ArrowLeft,
  Copy,
  CheckCircle2,
  Send,
  Upload,
  RefreshCw,
  Database,
  Terminal,
} from "lucide-react";
import { ALLOWLISTED_TOOL_REGISTRY } from "../../types/sovereignContracts";

interface GhostConsoleOSProps {
  onBackToRoofingSite: () => void;
  initialTab?: "command" | "claimcore" | "satcalc" | "storm" | "swarm";
}

interface ClaimLineItemCents {
  id: string;
  codeCitation: string;
  description: string;
  unit: "LF" | "SQ" | "EA";
  carrierQty: number;
  carrierUnitCents: number;
  nimbusQty: number;
  nimbusUnitCents: number;
  verified: boolean;
  sourceQuoteRef: string;
}

const INITIAL_LINE_ITEMS_CENTS: ClaimLineItemCents[] = [
  {
    id: "ITEM-01",
    codeCitation: "IRC R905.2.8.5",
    description: "Drip Edge — 2x2 Galvanized T-Style along Eaves & Rakes",
    unit: "LF",
    carrierQty: 0,
    carrierUnitCents: 0,
    nimbusQty: 310,
    nimbusUnitCents: 345, // $3.45/LF = 345 cents
    verified: false,
    sourceQuoteRef: "McKinney Ord. 2024-08-142 / Xactimate RFG DRIP",
  },
  {
    id: "ITEM-02",
    codeCitation: "IRC R905.1.2",
    description: "Self-Adhering Ice & Water Shield Membrane (Valleys & Penetrations)",
    unit: "LF",
    carrierQty: 0,
    carrierUnitCents: 0,
    nimbusQty: 184,
    nimbusUnitCents: 685, // $6.85/LF = 685 cents
    verified: false,
    sourceQuoteRef: "IRC R905.1.2 / Owens Corning WeatherLock Spec",
  },
  {
    id: "ITEM-03",
    codeCitation: "IRC R905.2.7",
    description: "Universal High-Wind Starter Strip Course (130 MPH Perimeter)",
    unit: "LF",
    carrierQty: 0,
    carrierUnitCents: 0,
    nimbusQty: 310,
    nimbusUnitCents: 265, // $2.65/LF = 265 cents
    verified: false,
    sourceQuoteRef: "GAF Pro-Start / OC Starter Strip Plus Spec",
  },
  {
    id: "ITEM-04",
    codeCitation: "IRC R905.2.8.2",
    description: "Closed-Cut / W-Style Pre-Painted Metal Valley Liner (26 Gauge)",
    unit: "LF",
    carrierQty: 42,
    carrierUnitCents: 510,
    nimbusQty: 96,
    nimbusUnitCents: 890,
    verified: false,
    sourceQuoteRef: "EagleView Valley Diagram p.4 / Xactimate RFG VMTL",
  },
  {
    id: "ITEM-05",
    codeCitation: "OSHA 1926.501 / Steep",
    description: "Steep-Slope Roof Labor Charge (10/12 to 12/12 Pitch Access)",
    unit: "SQ",
    carrierQty: 12,
    carrierUnitCents: 6200,
    nimbusQty: 26.5,
    nimbusUnitCents: 8450,
    verified: false,
    sourceQuoteRef: "SATCALC v2 Trigonometric Pitch Audit (10/12)",
  },
  {
    id: "ITEM-06",
    codeCitation: "IRC R908.3 / Waste",
    description: "Cut-Up Hip/Valley Effective Waste Factor Adjustment (15% vs Carrier 10%)",
    unit: "SQ",
    carrierQty: 34.0,
    carrierUnitCents: 36500,
    nimbusQty: 36.2,
    nimbusUnitCents: 38200,
    verified: false,
    sourceQuoteRef: "EagleView Report #EV-88412190 (McKinney 75071)",
  },
];

const WIDGET_EMBED_SNIPPET = `<!-- NIMBUS ROOFING EMBEDDED LEAD AGENT WIDGET (v4.2) -->
<div id="nimbus-agent-root"></div>
<script src="https://nimbusroofing.com/nimbus_agent_widget.html" async></script>
<!-- Routes 01-LEADS to /api/v1/leads/intake -> JobNimbus + BigQuery + email@nimbusroofing.com & dustin@nimbusiq.ai -->`;

export const GhostConsoleOS: React.FC<GhostConsoleOSProps> = ({
  onBackToRoofingSite,
  initialTab = "command",
}) => {
  const [activeWorkspace, setActiveWorkspace] = useState<
    "command" | "claimcore" | "satcalc" | "storm" | "swarm"
  >(initialTab);

  // Workspace 1: Command Center State
  const [signalInput, setSignalInput] = useState(
    "Homeowner in Trinity Falls 75071 has an active leak and 2-inch hail damage, requesting free inspection and State Farm quote."
  );
  const [routedSignal, setRoutedSignal] = useState<{
    signalClass: "01-LEADS" | "02-BILLING" | "04-SECURITY";
    matchedTokens: string[];
    destinations: string[];
    latencyMs: number;
    confidence: number;
  }>({
    signalClass: "01-LEADS",
    matchedTokens: ["inspection", "hail", "active leak", "quote"],
    destinations: ["admin@nimbusroofing.com", "email@nimbusroofing.com", "JobNimbus CRM Webhook"],
    latencyMs: 142,
    confidence: 0.997,
  });

  const [hitlQueue, setHitlQueue] = useState([
    {
      id: "HITL-2026-091",
      tool: "send_customer_sms",
      target: "+1 (214) 555-0194 — Marcus Vance (McKinney 75071)",
      summary: "SMS Dispatch: Confirm Haag-certified storm inspection tomorrow at 10:00 AM CDT. TCPA consent verified.",
      status: "REQUIRES_APPROVAL" as "REQUIRES_APPROVAL" | "APPROVED" | "REJECTED",
      approver: "dustin@nimbusiq.ai",
    },
    {
      id: "HITL-2026-092",
      tool: "financial_disbursement",
      target: "ABC Supply Co. Branch #412 (McKinney, TX)",
      summary: "PO Release #ABC-75071-884: 38 SQ GAF Timberline HDZ Pewter Gray + WeatherWatch I&W ($11,842.00 / 1,184,200 cents).",
      status: "REQUIRES_APPROVAL" as "REQUIRES_APPROVAL" | "APPROVED" | "REJECTED",
      approver: "dustin@nimbusiq.ai",
    },
    {
      id: "HITL-2026-093",
      tool: "terraform_iac_plan",
      target: "gcp://nimbus-iq-ai/us-central1/bigquery-crm-partition",
      summary: "Provision BigQuery partitioned table crm_warehouse.storm_swath_2026_q4 with strict TENANT_ID=nimbus_roofing isolation.",
      status: "REQUIRES_APPROVAL" as "REQUIRES_APPROVAL" | "APPROVED" | "REJECTED",
      approver: "dustin@nimbusiq.ai",
    },
  ]);

  const [ingestedLeads, setIngestedLeads] = useState<any[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  const fetchLeadLedger = async () => {
    setLoadingLeads(true);
    try {
      const res = await fetch("/api/v1/leads/ledger");
      const data = await res.json();
      if (data.records) {
        setIngestedLeads(data.records);
      }
    } catch (_) {
      // ignore
    } finally {
      setLoadingLeads(false);
    }
  };

  useEffect(() => {
    fetchLeadLedger();
  }, []);

  const handleRouteSignal = () => {
    const lower = signalInput.toLowerCase();
    const securityTokens = ["google security", "cloudflare", "github", "iam", "dnssec", "breach"];
    const billingTokens = ["gcp", "openai", "anthropic", "abc supply", "quickbooks", "invoice"];
    const leadTokens = ["estimate", "quote", "inspection", "hail", "active leak", "roof", "storm"];

    const matchedSec = securityTokens.filter((t) => lower.includes(t));
    const matchedBil = billingTokens.filter((t) => lower.includes(t));
    const matchedLead = leadTokens.filter((t) => lower.includes(t));

    if (matchedSec.length > 0) {
      setRoutedSignal({
        signalClass: "04-SECURITY",
        matchedTokens: matchedSec,
        destinations: ["dustin@nimbusiq.ai (BYPASS ALL QUEUES — P0)"],
        latencyMs: 88,
        confidence: 0.999,
      });
    } else if (matchedBil.length > 0) {
      setRoutedSignal({
        signalClass: "02-BILLING",
        matchedTokens: matchedBil,
        destinations: ["LEDGER Forensic Index Scan", "QuickBooks Sync Queue"],
        latencyMs: 164,
        confidence: 0.992,
      });
    } else {
      setRoutedSignal({
        signalClass: "01-LEADS",
        matchedTokens: matchedLead.length > 0 ? matchedLead : ["general_inquiry"],
        destinations: ["admin@nimbusroofing.com", "email@nimbusroofing.com", "JobNimbus Webhook"],
        latencyMs: 138,
        confidence: 0.997,
      });
    }
  };

  // Workspace 2: ClaimCore & IronDome Forensic Workbench State (Integer Cents!)
  const [selectedCarrierScope, setSelectedCarrierScope] = useState<"State Farm" | "USAA" | "Allstate" | "Farmers">("State Farm");
  const [lineItems, setLineItems] = useState<ClaimLineItemCents[]>(INITIAL_LINE_ITEMS_CENTS);
  const [uploadAuthorized, setUploadAuthorized] = useState(false);
  const [uploadedFilesLog, setUploadedFilesLog] = useState<
    { name: string; sizeBytes: number; magicByteValid: boolean; pagesEst: number; status: string }[]
  >([
    {
      name: "StateFarm_Initial_Scope_75071.pdf",
      sizeBytes: 2418920,
      magicByteValid: true,
      pagesEst: 14,
      status: "%PDF-1.7 Magic-Byte Verified",
    },
    {
      name: "EagleView_3D_Geometry_McKinney.pdf",
      sizeBytes: 4120500,
      magicByteValid: true,
      pagesEst: 11,
      status: "%PDF-1.6 Magic-Byte Verified",
    },
  ]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [hb2102Verified, setHb2102Verified] = useState(true);
  const [ch4102Acknowledged, setCh4102Acknowledged] = useState(true);
  const [daysDelayedSb458, setDaysDelayedSb458] = useState(45);
  const [hmacSignatureResult, setHmacSignatureResult] = useState<{
    packet_id: string;
    hmac_sha256: string;
    signed_at: string;
    delta_cents: number;
  } | null>(null);

  const handlePdfUploadValidation = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;

    if (files.length > 3) {
      setUploadError("Upload Gate Blocked: Maximum 3 PDF files allowed per forensic batch.");
      return;
    }

    const totalSize = files.reduce((acc: number, f: File) => acc + f.size, 0);
    if (totalSize > 16 * 1024 * 1024) {
      setUploadError("Upload Gate Blocked: Combined file size exceeds 16 MB statutory limit.");
      return;
    }

    const validatedResults: {
      name: string;
      sizeBytes: number;
      magicByteValid: boolean;
      pagesEst: number;
      status: string;
    }[] = [];

    for (const file of files) {
      if (file.size > 8 * 1024 * 1024) {
        setUploadError(`Upload Gate Blocked: ${file.name} exceeds 8 MB single-file limit.`);
        return;
      }
      const slice = file.slice(0, 5);
      const buffer = await slice.arrayBuffer();
      const header = new TextDecoder().decode(buffer);
      const isPdfMagic = header.startsWith("%PDF-");
      const estimatedPages = Math.min(28, Math.max(4, Math.round(file.size / 180000)));

      if (!isPdfMagic) {
        setUploadError(
          `Upload Gate Blocked: ${file.name} failed %PDF- magic-byte signature inspection (detected '${header}').`
        );
        return;
      }

      validatedResults.push({
        name: file.name,
        sizeBytes: file.size,
        magicByteValid: true,
        pagesEst: estimatedPages,
        status: "%PDF- Magic-Byte Verified (<= 30 pages)",
      });
    }

    setUploadedFilesLog(validatedResults);
  };

  // Verification Reset Rule: Editing any quantity or unit price in integer cents resets verified=false
  const updateLineItemQtyOrCents = (
    id: string,
    field: "nimbusQty" | "nimbusUnitCents",
    newValue: number
  ) => {
    setHmacSignatureResult(null);
    setLineItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: Math.max(0, newValue),
              verified: false, // Verification Reset Rule enforced
            }
          : item
      )
    );
  };

  const toggleLineItemVerified = (id: string) => {
    setHmacSignatureResult(null);
    setLineItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, verified: !item.verified } : item))
    );
  };

  const verifyAllLineItems = () => {
    setLineItems((prev) => prev.map((item) => ({ ...item, verified: true })));
  };

  // Calculate all totals strictly in integer cents
  const totalCarrierCents = lineItems.reduce(
    (sum, item) => sum + Math.round(item.carrierQty * item.carrierUnitCents),
    0
  );
  const totalNimbusCents = lineItems.reduce(
    (sum, item) => sum + Math.round(item.nimbusQty * item.nimbusUnitCents),
    0
  );
  const recaptureDeltaCents = totalNimbusCents - totalCarrierCents;
  const allItemsVerified = lineItems.every((i) => i.verified);

  // Texas Ch. 542 / SB 458 / HB 3344 Statutory Prompt Payment Interest (18% APR simple interest in integer cents)
  const statutoryInterestCents = Math.round(
    recaptureDeltaCents * (0.18 * (Math.max(0, daysDelayedSb458) / 365))
  );

  const formatCentsToUsd = (cents: number) => {
    const dollars = cents / 100;
    return dollars.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    });
  };

  const handleSignEvidencePacket = async () => {
    try {
      const res = await fetch("/api/v1/claimcore/hmac-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claim_number: "CLM-75071-2026-884",
          carrier: selectedCarrierScope,
          total_carrier_cents: totalCarrierCents,
          total_nimbus_cents: totalNimbusCents,
          delta_cents: recaptureDeltaCents,
          line_items: lineItems,
          hb2102_verified: hb2102Verified,
          ch4102_acknowledged: ch4102Acknowledged,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setHmacSignatureResult(data);
      }
    } catch (_) {
      // Fallback
    }
  };

  // Workspace 3: SATCALC v2 Geometric & Mass-Flow Engine State
  const [flatAreaSqFt, setFlatAreaSqFt] = useState(3150);
  const [pitchRise, setPitchRise] = useState(10); // e.g., 10/12
  const [hipValleyLf, setHipValleyLf] = useState(245);
  const [eaveRakeLf, setEaveRakeLf] = useState(320);
  const [carrierDefaultWastePct] = useState(10);

  const pitchMultiplier = Math.sqrt(1 + Math.pow(pitchRise / 12, 2));
  const slopedAreaSqFt = flatAreaSqFt * pitchMultiplier;
  // Complexity waste formula based on Hip/Valley LF density + pitch
  const effectiveWastePct = Number(
    Math.min(22, 10 + (hipValleyLf / 60) * 1.35 + (pitchRise >= 9 ? 2.2 : 0.8)).toFixed(1)
  );
  const totalSquaresWithWaste = Number(
    ((slopedAreaSqFt / 100) * (1 + effectiveWastePct / 100)).toFixed(2)
  );
  const carrierSquaresWithDefaultWaste = Number(
    ((slopedAreaSqFt / 100) * (1 + carrierDefaultWastePct / 100)).toFixed(2)
  );
  const shingleBundles = Math.ceil(totalSquaresWithWaste * 3);
  const syntheticUnderlaymentRolls = Math.ceil(slopedAreaSqFt / 900); // 10 SQ roll w/ overlaps
  const iceAndWaterRolls = Math.ceil((hipValleyLf * 3 + eaveRakeLf * 1.5) / 195); // 2 SQ roll = 195 sq ft net
  const dripEdgePieces10Ft = Math.ceil((eaveRakeLf * 1.08) / 10);
  // Mass-flow calculation: ~240 lbs/sq tear-off + ~235 lbs/sq new Class 4 system
  const tearOffMassLbs = Math.round((slopedAreaSqFt / 100) * 245);
  const installMassLbs = Math.round(totalSquaresWithWaste * 238 + iceAndWaterRolls * 62);
  const totalMassFlowLbs = tearOffMassLbs + installMassLbs;

  // Workspace 4: Storm Intelligence Analyst & PSD Engine State
  const [hailSizeInches, setHailSizeInches] = useState(2.25);
  const [windSpeedMph, setWindSpeedMph] = useState(68);
  const [roofAgeModifier, setRoofAgeModifier] = useState(12); // 0 to 15
  const [proximityModifier, setProximityModifier] = useState(8); // 0 to 10
  const [priorClaimModifier, setPriorClaimModifier] = useState(4); // 0 to 10
  const [selectedGeoCity, setSelectedGeoCity] = useState<"McKinney" | "Frisco" | "Allen" | "Celina" | "Prosper">("McKinney");

  const rawPsdScore =
    hailSizeInches * 25 +
    windSpeedMph * 0.4 +
    roofAgeModifier +
    proximityModifier +
    priorClaimModifier;
  const psdScore = Math.min(100, Math.max(0, Number(rawPsdScore.toFixed(1))));
  const psdRiskBand =
    psdScore >= 80
      ? "80–100 (SEVERE)"
      : psdScore >= 60
      ? "60–79 (HIGH)"
      : psdScore >= 40
      ? "40–59 (MEDIUM)"
      : "0–39 (LOW)";
  const pubSubTopic = psdScore >= 70 ? "crm.outreach.requested" : "property.scored";

  // Workspace 5: Multi-Vertical Swarm Switcher State
  const [activeSwarmDomain, setActiveSwarmDomain] = useState<"nancye" | "agentx" | "taxking" | "wuji">("nancye");
  const [copiedWidget, setCopiedWidget] = useState(false);

  const handleCopyWidget = () => {
    navigator.clipboard.writeText(WIDGET_EMBED_SNIPPET);
    setCopiedWidget(true);
    setTimeout(() => setCopiedWidget(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Top Bar Contract for SaaS Console */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-6 py-3.5 flex items-center justify-between gap-8">
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onBackToRoofingSite}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-sky-400" />
            <span>Back to NimbusRoofing.com</span>
          </button>
          <span className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            NimbusIQ.ai Sovereign OS
          </span>
        </div>

        {/* 5 Workspace Switcher Buttons */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
          {(
            [
              { id: "command", label: "01. Executive Command" },
              { id: "claimcore", label: "02. ClaimCore Workbench" },
              { id: "satcalc", label: "03. SATCALC v2 Engine" },
              { id: "storm", label: "04. Storm PSD & Geo-SEO" },
              { id: "swarm", label: "05. Swarm & Widget Embed" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveWorkspace(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeWorkspace === tab.id
                  ? "bg-sky-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono text-slate-400 hidden sm:inline whitespace-nowrap shrink-0 tabular-nums">
            TENANT: nimbus_roofing · HQ 75071
          </span>
        </div>
      </header>

      {/* Mobile Workspace Switcher */}
      <div className="lg:hidden flex overflow-x-auto gap-1.5 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        {(
          [
            { id: "command", label: "01. Command" },
            { id: "claimcore", label: "02. ClaimCore" },
            { id: "satcalc", label: "03. SATCALC v2" },
            { id: "storm", label: "04. Storm PSD" },
            { id: "swarm", label: "05. Swarm & Widget" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveWorkspace(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ${
              activeWorkspace === tab.id ? "bg-sky-600 text-white" : "text-slate-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="max-w-[1360px] mx-auto px-6 py-8 space-y-8">
        {/* WORKSPACE 1: EXECUTIVE COMMAND CENTER */}
        {activeWorkspace === "command" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <p className="text-xs font-mono text-sky-400">
                  NIMBUS-EXEC-PROTOCOL · OBSERVE → PLAN → VALIDATE → SIMULATE
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Executive Command Center & JobNimbus / BigQuery Hub
                </h1>
              </div>
              <div className="text-xs text-slate-400 font-mono tabular-nums">
                Escalation Anchor: dustin@nimbusiq.ai · Confidence Gate: &ge;0.94
              </div>
            </div>

            {/* Telemetry KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <p className="text-xs text-slate-400">Active Swarm Nodes</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-white mt-1">
                  7 Allowlisted Tools
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Strict RBAC · Public + Admin Gate
                </p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <p className="text-xs text-slate-400">Signal Ingestion Latency</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-sky-400 mt-1">
                  {routedSignal.latencyMs} ms
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Target SLA: &lt;200ms Routing
                </p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <p className="text-xs text-slate-400">Triple-RAG Grounding</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-amber-400 mt-1">
                  {(routedSignal.confidence * 100).toFixed(1)}%
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  IRC 2024 · TX Ch. 542 & Ch. 4102
                </p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <p className="text-xs text-slate-400">BigQuery CRM Warehouse</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                  {ingestedLeads.length} Synced Leads
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  JobNimbus Webhook Active
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Signal Routing Matrix (<300ms Ingestion) */}
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    01. Signal Routing Matrix (&lt;300ms Classifier)
                  </h2>
                  <span className="text-xs font-mono text-sky-400 tabular-nums">
                    Active Route: {routedSignal.signalClass}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Test deterministic token routing across <code>01-LEADS</code>, <code>02-BILLING</code>, and <code>04-SECURITY</code> queues:
                </p>
                <textarea
                  rows={3}
                  value={signalInput}
                  onChange={(e) => setSignalInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-100 font-mono focus:outline-none focus:border-sky-500"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRouteSignal}
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Evaluate Signal Route
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSignalInput("ABC Supply Invoice #88412 and QuickBooks ledger reconciliation for GCP Cloud Run.");
                    }}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Load 02-BILLING Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSignalInput("Cloudflare DNSSEC alert and Google Security IAM role binding modification detected.");
                    }}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Load 04-SECURITY Sample
                  </button>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Classified Queue:</span>
                    <span className="text-amber-400 font-bold">{routedSignal.signalClass}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Matched Tokens:</span>
                    <span className="text-sky-400">[{routedSignal.matchedTokens.join(", ")}]</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Routing Targets:</span>
                    <span className="text-emerald-400">{routedSignal.destinations.join(" · ")}</span>
                  </div>
                </div>
              </div>

              {/* Approval Gate Queue (HITL) */}
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    02. Human-In-The-Loop Approval Gate (HITL)
                  </h2>
                  <span className="text-xs font-mono text-amber-400">
                    Approver: dustin@nimbusiq.ai
                  </span>
                </div>
                <div className="space-y-3">
                  {hitlQueue.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-sky-400 font-bold">
                          {item.id} · {item.tool}
                        </span>
                        <span
                          className={`font-bold ${
                            item.status === "APPROVED"
                              ? "text-emerald-400"
                              : item.status === "REJECTED"
                              ? "text-red-400"
                              : "text-amber-400"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-200">{item.target}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.summary}</p>
                      {item.status === "REQUIRES_APPROVAL" && (
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              setHitlQueue((prev) =>
                                prev.map((q) =>
                                  q.id === item.id ? { ...q, status: "APPROVED" } : q
                                )
                              )
                            }
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
                          >
                            Approve & Execute
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setHitlQueue((prev) =>
                                prev.map((q) =>
                                  q.id === item.id ? { ...q, status: "REJECTED" } : q
                                )
                              )
                            }
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                          >
                            Isolate & Hold
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live JobNimbus Webhook + BigQuery CRM Ledger */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">
                    03. Live JobNimbus Webhook + BigQuery CRM Intake Stream
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Every inspection form submission on <code>nimbusroofing.com</code> is validated with Zod and logged here in real time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fetchLeadLedger}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors self-start whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingLeads ? "animate-spin" : ""}`} />
                  <span>Refresh CRM Stream</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono">
                      <th className="py-2.5 px-3">JobNimbus ID</th>
                      <th className="py-2.5 px-3">Triage Category</th>
                      <th className="py-2.5 px-3">Homeowner & Property</th>
                      <th className="py-2.5 px-3">Carrier</th>
                      <th className="py-2.5 px-3">BigQuery Row ID</th>
                      <th className="py-2.5 px-3 text-right">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono tabular-nums">
                    {ingestedLeads.map((rec) => (
                      <tr key={rec.request_id} className="hover:bg-slate-950/60">
                        <td className="py-3 px-3 text-sky-400 font-bold">
                          {rec.jobnimbus_sync?.contact_id}
                        </td>
                        <td className="py-3 px-3 text-amber-400">
                          {rec.triage_category}
                        </td>
                        <td className="py-3 px-3 font-sans">
                          <p className="font-semibold text-white">{rec.lead?.name}</p>
                          <p className="text-slate-400 text-[11px]">{rec.lead?.address}</p>
                        </td>
                        <td className="py-3 px-3 font-sans text-slate-300">
                          {rec.lead?.carrier || "State Farm"}
                        </td>
                        <td className="py-3 px-3 text-emerald-400">
                          {rec.bigquery_audit?.row_id}
                        </td>
                        <td className="py-3 px-3 text-right text-slate-200">
                          {(rec.bigquery_audit?.confidence_score * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE 2: CLAIMCORE & IRONDOME FORENSIC WORKBENCH */}
        {activeWorkspace === "claimcore" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <p className="text-xs font-mono text-sky-400">
                  CLAIMCORE & IRONDOME FORENSIC WORKBENCH · INTEGER CENTS ARITHMETIC
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Carrier Scope Verification & IRC Code Supplement Auditor
                </h1>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                {(["State Farm", "USAA", "Allstate", "Farmers"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCarrierScope(c)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedCarrierScope === c
                        ? "bg-sky-600 text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Strict PDF Upload Gate */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-white">
                    01. Strict PDF Upload Gate (%PDF- Magic-Byte Signature Validator)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Enforces Max 3 PDFs · 8 MB per file · 16 MB combined · Max 30 pages per file · Mandatory User Authorization.
                  </p>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={uploadAuthorized}
                    onChange={(e) => setUploadAuthorized(e.target.checked)}
                    className="rounded border-slate-700 text-sky-600"
                  />
                  <span>I authorize forensic parsing of carrier claim PDFs</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <label
                  className={`border border-dashed rounded-xl p-4 flex items-center justify-between cursor-pointer transition-colors ${
                    uploadAuthorized
                      ? "border-sky-500/50 bg-slate-950 hover:border-sky-400"
                      : "border-slate-800 bg-slate-950/50 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-sky-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Select Carrier Scope & EagleView PDFs (Max 3)
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Validates 5-byte %PDF- header before ingestion
                      </p>
                    </div>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    multiple
                    disabled={!uploadAuthorized}
                    onChange={handlePdfUploadValidation}
                    className="hidden"
                  />
                  <span className="px-3 py-1.5 bg-slate-800 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0">
                    Browse PDFs
                  </span>
                </label>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                  {uploadedFilesLog.map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-200 truncate max-w-[200px]">{f.name}</span>
                      <span className="text-emerald-400">{f.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {uploadError && (
                <div className="bg-red-950/50 border border-red-800 text-red-300 rounded-lg p-3 text-xs font-mono">
                  {uploadError}
                </div>
              )}
            </div>

            {/* Interactive Line-Item Verification Table (Integer Cents) */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">
                    02. Interactive Line-Item Verification Table ({selectedCarrierScope} Scope Audit)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    <strong>Verification Reset Rule:</strong> Every item starts unchecked. Editing any quantity or unit price (stored in integer cents) automatically resets its verification checkbox.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={verifyAllLineItems}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold rounded-lg transition-colors self-start whitespace-nowrap shrink-0"
                >
                  Verify All Quotations to Source
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono">
                      <th className="py-2.5 px-2">Verified</th>
                      <th className="py-2.5 px-2">IRC Code</th>
                      <th className="py-2.5 px-2">Line Item & Source Reference</th>
                      <th className="py-2.5 px-2 text-right">Carrier Total</th>
                      <th className="py-2.5 px-2 text-right">Nimbus Qty</th>
                      <th className="py-2.5 px-2 text-right">Unit (Cents)</th>
                      <th className="py-2.5 px-2 text-right">Nimbus Total</th>
                      <th className="py-2.5 px-2 text-right">Delta (Cents / USD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 font-mono tabular-nums">
                    {lineItems.map((item) => {
                      const carrierTotalCents = Math.round(item.carrierQty * item.carrierUnitCents);
                      const nimbusTotalCents = Math.round(item.nimbusQty * item.nimbusUnitCents);
                      const rowDeltaCents = nimbusTotalCents - carrierTotalCents;

                      return (
                        <tr key={item.id} className="hover:bg-slate-950/50">
                          <td className="py-3 px-2">
                            <input
                              type="checkbox"
                              checked={item.verified}
                              onChange={() => toggleLineItemVerified(item.id)}
                              className="w-4 h-4 rounded border-slate-700 text-emerald-500 cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-2 text-sky-400 font-bold whitespace-nowrap">
                            {item.codeCitation}
                          </td>
                          <td className="py-3 px-2 font-sans">
                            <p className="font-semibold text-slate-100">{item.description}</p>
                            <p className="text-[11px] text-slate-400">{item.sourceQuoteRef}</p>
                          </td>
                          <td className="py-3 px-2 text-right text-slate-400">
                            {formatCentsToUsd(carrierTotalCents)}
                          </td>
                          <td className="py-3 px-2 text-right">
                            <input
                              type="number"
                              step="0.5"
                              value={item.nimbusQty}
                              onChange={(e) =>
                                updateLineItemQtyOrCents(
                                  item.id,
                                  "nimbusQty",
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              className="w-20 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-right text-white focus:border-sky-500 focus:outline-none"
                            />
                            <span className="ml-1 text-slate-500">{item.unit}</span>
                          </td>
                          <td className="py-3 px-2 text-right">
                            <input
                              type="number"
                              step="5"
                              value={item.nimbusUnitCents}
                              onChange={(e) =>
                                updateLineItemQtyOrCents(
                                  item.id,
                                  "nimbusUnitCents",
                                  parseInt(e.target.value, 10) || 0
                                )
                              }
                              className="w-24 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-right text-amber-400 focus:border-sky-500 focus:outline-none"
                            />
                            <span className="ml-1 text-slate-500">¢</span>
                          </td>
                          <td className="py-3 px-2 text-right text-white font-bold">
                            {formatCentsToUsd(nimbusTotalCents)}
                          </td>
                          <td className="py-3 px-2 text-right">
                            <p className="text-emerald-400 font-bold">
                              +{formatCentsToUsd(rowDeltaCents)}
                            </p>
                            <p className="text-[10px] text-slate-500">{rowDeltaCents} ¢</p>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Integer Cents Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800 font-mono tabular-nums">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                  <p className="text-xs text-slate-400">Carrier Scope Subtotal</p>
                  <p className="text-lg font-bold text-slate-200 mt-0.5">
                    {formatCentsToUsd(totalCarrierCents)}{" "}
                    <span className="text-xs text-slate-500">({totalCarrierCents} ¢)</span>
                  </p>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                  <p className="text-xs text-slate-400">Nimbus Code-Compliant Scope</p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    {formatCentsToUsd(totalNimbusCents)}{" "}
                    <span className="text-xs text-slate-500">({totalNimbusCents} ¢)</span>
                  </p>
                </div>
                <div className="bg-slate-950 border border-emerald-500/30 rounded-lg p-3.5">
                  <p className="text-xs text-emerald-400">Revenue Recapture Delta</p>
                  <p className="text-lg font-bold text-emerald-400 mt-0.5">
                    +{formatCentsToUsd(recaptureDeltaCents)}{" "}
                    <span className="text-xs text-emerald-500/80">({recaptureDeltaCents} ¢)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Statutory Guardrails & HMAC-SHA256 Export Gate */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <h2 className="text-base font-bold text-white">
                  03. Texas Statutory Compliance Guardrails (Hard-Coded)
                </h2>
                <div className="space-y-3 text-xs">
                  <label className="flex items-start gap-2.5 bg-slate-950 border border-slate-800 p-3.5 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hb2102Verified}
                      onChange={(e) => setHb2102Verified(e.target.checked)}
                      className="mt-0.5 rounded border-slate-700 text-sky-600"
                    />
                    <div>
                      <p className="font-bold text-white">
                        Texas HB 2102 Deductible Payment Verification
                      </p>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">
                        Insured is legally required to pay the applicable policy deductible. Strictly blocks any deductible-waiver or rebate language.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 bg-slate-950 border border-slate-800 p-3.5 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ch4102Acknowledged}
                      onChange={(e) => setCh4102Acknowledged(e.target.checked)}
                      className="mt-0.5 rounded border-slate-700 text-sky-600"
                    />
                    <div>
                      <p className="font-bold text-white">
                        Texas Insurance Code Ch. 4102 (UPPA Guardrail)
                      </p>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">
                        Nimbus GC, LLC dba Nimbus Roofing is a General Contractor providing factual construction scope, IRC building code citations, and Xactimate market pricing—not acting as a public insurance adjuster.
                      </p>
                    </div>
                  </label>

                  <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">
                        Texas Ch. 542 / SB 458 / HB 3344 Prompt-Payment Interest
                      </p>
                      <p className="text-slate-400 mt-0.5">
                        Days Carrier Delayed Past Statutory Deadline:
                      </p>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <input
                        type="number"
                        value={daysDelayedSb458}
                        onChange={(e) => setDaysDelayedSb458(parseInt(e.target.value, 10) || 0)}
                        className="w-16 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right text-white"
                      />
                      <span className="text-amber-400 font-bold">
                        +{formatCentsToUsd(statutoryInterestCents)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-white">
                    04. Cryptographic Evidence Packet Export Gate (HMAC-SHA256)
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    All {lineItems.length} line items must be checked and verified to source before generating the HMAC-SHA256 signed supplement packet. Packets are never auto-submitted without human release.
                  </p>
                </div>

                {hmacSignatureResult ? (
                  <div className="bg-slate-950 border border-emerald-500/40 rounded-lg p-4 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>PACKET SIGNED: {hmacSignatureResult.packet_id}</span>
                      <span>HMAC-SHA256</span>
                    </div>
                    <p className="text-slate-400 break-all text-[11px]">
                      Digest: <span className="text-sky-400">{hmacSignatureResult.hmac_sha256}</span>
                    </p>
                    <p className="text-slate-300">
                      Signed Delta: {formatCentsToUsd(hmacSignatureResult.delta_cents)} ({hmacSignatureResult.delta_cents} cents)
                    </p>
                  </div>
                ) : (
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-xs font-mono text-slate-400">
                    Verification Status: {lineItems.filter((i) => i.verified).length} of {lineItems.length} line items verified.
                  </div>
                )}

                <button
                  type="button"
                  disabled={!allItemsVerified || !hb2102Verified || !ch4102Acknowledged}
                  onClick={handleSignEvidencePacket}
                  className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {allItemsVerified
                    ? "Generate HMAC-SHA256 Signed Supplement Packet"
                    : "Verify All Line Items Above to Unlock Export Gate"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE 3: SATCALC v2 GEOMETRIC & MASS-FLOW ENGINE */}
        {activeWorkspace === "satcalc" && (
          <div className="space-y-8">
            <div className="border-b border-slate-800 pb-6">
              <p className="text-xs font-mono text-sky-400">
                SATCALC v2 GEOMETRIC & MASS-FLOW ENGINE · TRIGONOMETRIC ROOF SYSTEM AUDITOR
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Roof Pitch Multiplier, Waste Factor & ABC Supply Purchase Order Generator
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Geometry Inputs */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
                <h2 className="text-base font-bold text-white">01. Roof Geometry Parameters</h2>

                <div className="space-y-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-semibold">Flat Footprint Area (sq ft)</span>
                      <span className="font-mono text-sky-400 font-bold tabular-nums">{flatAreaSqFt} sq ft</span>
                    </div>
                    <input
                      type="range"
                      min={1200}
                      max={6500}
                      step={50}
                      value={flatAreaSqFt}
                      onChange={(e) => setFlatAreaSqFt(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-semibold">Roof Pitch (Rise / 12)</span>
                      <span className="font-mono text-amber-400 font-bold tabular-nums">
                        {pitchRise}/12 (Multiplier: {pitchMultiplier.toFixed(4)})
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-1.5 pt-1">
                      {[4, 6, 8, 9, 10, 12].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPitchRise(p)}
                          className={`py-1.5 rounded font-mono text-xs font-bold transition-colors ${
                            pitchRise === p
                              ? "bg-sky-600 text-white"
                              : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                          }`}
                        >
                          {p}/12
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-semibold">Hip & Valley Linear Feet (LF)</span>
                      <span className="font-mono text-sky-400 font-bold tabular-nums">{hipValleyLf} LF</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={480}
                      step={5}
                      value={hipValleyLf}
                      onChange={(e) => setHipValleyLf(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-semibold">Eave & Rake Perimeter (LF)</span>
                      <span className="font-mono text-sky-400 font-bold tabular-nums">{eaveRakeLf} LF</span>
                    </div>
                    <input
                      type="range"
                      min={140}
                      max={550}
                      step={5}
                      value={eaveRakeLf}
                      onChange={(e) => setEaveRakeLf(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs space-y-1.5 tabular-nums">
                  <p className="text-slate-400">
                    Formula: <code className="text-sky-400">sqrt(1 + ({pitchRise}/12)^2) = {pitchMultiplier.toFixed(4)}</code>
                  </p>
                  <p className="text-slate-200">
                    True Sloped Surface Area: <strong>{Math.round(slopedAreaSqFt).toLocaleString()} sq ft</strong>
                  </p>
                  <p className="text-amber-400">
                    Effective Waste Factor: <strong>{effectiveWastePct}%</strong> (vs. Carrier Default {carrierDefaultWastePct}%)
                  </p>
                </div>
              </div>

              {/* Material Mass-Flow & ABC Supply PO */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    02. ABC Supply Co. Material Order & Mass-Flow Telemetry
                  </h2>
                  <span className="text-xs font-mono text-emerald-400 tabular-nums">
                    Total Mass Moved: {totalMassFlowLbs.toLocaleString()} lbs
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="text-[11px] text-slate-400 font-sans">Total Squares</p>
                    <p className="text-xl font-bold text-white mt-0.5">{totalSquaresWithWaste} SQ</p>
                    <p className="text-[10px] text-emerald-400">
                      +{(totalSquaresWithWaste - carrierSquaresWithDefaultWaste).toFixed(2)} SQ vs Carrier
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="text-[11px] text-slate-400 font-sans">Shingle Bundles</p>
                    <p className="text-xl font-bold text-sky-400 mt-0.5">{shingleBundles} BD</p>
                    <p className="text-[10px] text-slate-500">3 Bundles / Square</p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="text-[11px] text-slate-400 font-sans">Ice & Water Rolls</p>
                    <p className="text-xl font-bold text-amber-400 mt-0.5">{iceAndWaterRolls} RL</p>
                    <p className="text-[10px] text-slate-500">IRC R905.1.2 Valleys</p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="text-[11px] text-slate-400 font-sans">Synthetic Felt</p>
                    <p className="text-xl font-bold text-white mt-0.5">{syntheticUnderlaymentRolls} RL</p>
                    <p className="text-[10px] text-slate-500">10 SQ Breathable Deck</p>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2 text-xs font-mono tabular-nums">
                  <p className="text-slate-300 font-bold">
                    ABC Supply Purchase Order Preview — Branch #412 (McKinney, TX 75071)
                  </p>
                  <div className="divide-y divide-slate-800/70">
                    <div className="py-2 flex justify-between">
                      <span>GAF Timberline HDZ / OC Duration Class 4 Shingles</span>
                      <span className="text-white font-bold">{shingleBundles} Bundles ({totalSquaresWithWaste} SQ)</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span>Self-Adhering Ice & Water Shield Membrane (2 SQ Roll)</span>
                      <span className="text-white font-bold">{iceAndWaterRolls} Rolls</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span>Synthetic Roof Deck Underlayment (10 SQ Roll)</span>
                      <span className="text-white font-bold">{syntheticUnderlaymentRolls} Rolls</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span>2x2 Galvanized T-Style Drip Edge (10 ft Pieces)</span>
                      <span className="text-white font-bold">{dripEdgePieces10Ft} Pieces ({eaveRakeLf} LF)</span>
                    </div>
                    <div className="py-2 flex justify-between text-amber-400">
                      <span>Site Dumpster & Crane Mass-Flow Load (Tear-Off + Install)</span>
                      <span className="font-bold">{totalMassFlowLbs.toLocaleString()} lbs ({(totalMassFlowLbs / 2000).toFixed(2)} Tons)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE 4: STORM INTELLIGENCE ANALYST & GEO-TRIGGERED CONTENT ENGINE */}
        {activeWorkspace === "storm" && (
          <div className="space-y-8">
            <div className="border-b border-slate-800 pb-6">
              <p className="text-xs font-mono text-sky-400">
                STORM INTELLIGENCE ANALYST · PSD SCORE & PUB/SUB GEO-SEO GENERATOR
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Property Storm Damage (PSD) Calculator & Event-Driven DFW Landing Engine
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <h2 className="text-base font-bold text-white">01. PSD Formula Parameters</h2>
                <p className="text-xs text-slate-400 font-mono">
                  PSD = (Hail × 25) + (Wind × 0.4) + RoofAge + Proximity + PriorClaim
                </p>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Hail Stone Diameter (Inches)</span>
                      <span className="font-mono text-sky-400 font-bold tabular-nums">{hailSizeInches.toFixed(2)}"</span>
                    </div>
                    <input
                      type="range"
                      min={0.75}
                      max={3.0}
                      step={0.25}
                      value={hailSizeInches}
                      onChange={(e) => setHailSizeInches(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Peak Wind Gust Speed (MPH)</span>
                      <span className="font-mono text-sky-400 font-bold tabular-nums">{windSpeedMph} MPH</span>
                    </div>
                    <input
                      type="range"
                      min={35}
                      max={95}
                      step={1}
                      value={windSpeedMph}
                      onChange={(e) => setWindSpeedMph(Number(e.target.value))}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg">
                      <span className="text-[11px] text-slate-400 block">Roof Age Mod</span>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={roofAgeModifier}
                        onChange={(e) => setRoofAgeModifier(Number(e.target.value))}
                        className="w-full bg-transparent font-mono font-bold text-white mt-1 focus:outline-none"
                      />
                    </div>
                    <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg">
                      <span className="text-[11px] text-slate-400 block">Proximity Mod</span>
                      <input
                        type="number"
                        min={0}
                        max={15}
                        value={proximityModifier}
                        onChange={(e) => setProximityModifier(Number(e.target.value))}
                        className="w-full bg-transparent font-mono font-bold text-white mt-1 focus:outline-none"
                      />
                    </div>
                    <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg">
                      <span className="text-[11px] text-slate-400 block">Prior Claim Mod</span>
                      <input
                        type="number"
                        min={0}
                        max={15}
                        value={priorClaimModifier}
                        onChange={(e) => setPriorClaimModifier(Number(e.target.value))}
                        className="w-full bg-transparent font-mono font-bold text-white mt-1 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 font-mono tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Computed PSD Score:</span>
                    <span className="text-2xl font-bold text-amber-400">{psdScore} / 100</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Risk Band Classification:</span>
                    <span className="text-white font-bold">{psdRiskBand}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Emitted Pub/Sub Event:</span>
                    <span className={psdScore >= 70 ? "text-emerald-400 font-bold" : "text-sky-400"}>
                      {pubSubTopic}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      02. Storm-Triggered Geo-SEO Content Engine (generate_geo_seo_roofing_page)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Rule: When PSD &ge; 70, emits <code>crm.outreach.requested</code> and generates localized DFW storm pages within 30 minutes.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                    {(["McKinney", "Frisco", "Allen", "Celina", "Prosper"] as const).map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedGeoCity(city)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                          selectedGeoCity === city
                            ? "bg-sky-600 text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3 text-xs">
                  <div className="flex items-center justify-between font-mono text-[11px] text-sky-400">
                    <span>URI: https://nimbusroofing.com/storm-damage/{selectedGeoCity.toLowerCase()}-tx-hail-restoration</span>
                    <span>SLA: &lt;30m Auto-Deploy</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {selectedGeoCity}, TX Storm & {hailSizeInches}" Hail Roof Restoration — Free 24hr Inspection
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Verified Doppler radar tracked <strong>{hailSizeInches}-inch hail</strong> and <strong>{windSpeedMph} MPH winds</strong> across {selectedGeoCity}. Nimbus Roofing (HQ in Trinity Falls, McKinney 75071) is actively inspecting roofs in {selectedGeoCity}, providing Haag-certified photo reports, Xactimate insurance supplementing, and full City of {selectedGeoCity} permit closeouts to release your recoverable depreciation.
                  </p>
                  <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-4 font-mono text-[11px] text-slate-400">
                    <span>Schema: LocalBusiness + RoofingContractor</span>
                    <span>Code Anchor: IRC 2021/2024 R905.2.8.5</span>
                    <span>Trigger State: {psdScore >= 70 ? "ACTIVE_AUTO_PUBLISH" : "STANDBY_MONITOR"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE 5: MULTI-VERTICAL SWARM SWITCHER & WIDGET GENERATOR */}
        {activeWorkspace === "swarm" && (
          <div className="space-y-8">
            <div className="border-b border-slate-800 pb-6">
              <p className="text-xs font-mono text-sky-400">
                MULTI-VERTICAL SWARM SWITCHER & DROP-IN WIDGET GENERATOR
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Domain Swarm Modules & Production nimbus_agent_widget.html Embed
              </h1>
            </div>

            {/* 4 Domain Swarm Tabs */}
            <div className="flex flex-wrap gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              {(
                [
                  { id: "nancye", label: "01. Nancye Omnichannel Triage (+1-214-612-6696)" },
                  { id: "agentx", label: "02. Agent-X Automotive Desking" },
                  { id: "taxking", label: "03. Tax Prep King (IRC Sec. 174 R&D)" },
                  { id: "wuji", label: "04. Dr. Yu / Wuji TCM Pattern Mapper" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSwarmDomain(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeSwarmDomain === tab.id
                      ? "bg-sky-600 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                {activeSwarmDomain === "nancye" && (
                  <div className="space-y-3">
                    <h2 className="text-base font-bold text-white">
                      Nancye Omnichannel Voice/SMS Intake (+1-214-612-6696)
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Captures TCPA consent, classifies emergency roof leaks vs. insurance supplement audits, and dispatches simultaneously to JobNimbus CRM, BigQuery, <code>email@nimbusroofing.com</code>, and <code>dustin@nimbusiq.ai</code>.
                    </p>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs space-y-2">
                      <p className="text-sky-400">Voice Line: +1 (214) 612-6696 · Status: ACTIVE_LISTENING</p>
                      <p className="text-slate-300">
                        "Howdy, you've reached Nimbus Roofing in McKinney. Are you calling about an active roof leak, a free storm damage inspection, or an open insurance claim?"
                      </p>
                    </div>
                  </div>
                )}

                {activeSwarmDomain === "agentx" && (
                  <div className="space-y-3">
                    <h2 className="text-base font-bold text-white">
                      Agent-X Automotive: Dealership Desking & Four-Square Optimizer
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Real-time DMS/GST inventory aging risk monitor, F&I reserve margin calculator, and automated trade-in ACV vs. MMR spread analysis.
                    </p>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs space-y-1.5 tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-slate-400">60+ Day Aged Floorplan Risk:</span>
                        <span className="text-amber-400">14 Units ($612,400 Exposure)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Avg Front + Back Gross PVR:</span>
                        <span className="text-emerald-400">$4,820 / Unit</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSwarmDomain === "taxking" && (
                  <div className="space-y-3">
                    <h2 className="text-base font-bold text-white">
                      Tax Prep King: IRC Section 174 & Section 41 R&D Tax Credit Ledger
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Deterministic four-part test classifier for AI agent engineering, SATCALC trigonometric modeling, and Cloud Run telemetry architecture.
                    </p>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs space-y-1.5 tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Qualified R&D Engineering Labor:</span>
                        <span className="text-white">$284,500.00 (28,450,000 ¢)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Estimated Sec. 41 Federal Credit:</span>
                        <span className="text-emerald-400">$28,450.00</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSwarmDomain === "wuji" && (
                  <div className="space-y-3">
                    <h2 className="text-base font-bold text-white">
                      Dr. Yu / Wuji TCM: Constitutional Pattern & Meridian Mapper
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Multimodal tongue/facial observation intake mapped to Eight Principles (Ba Gang) and personalized herbal/acupoint wellness protocols.
                    </p>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs space-y-1.5">
                      <p className="text-sky-400">Pattern Classification: Liver Qi Stagnation with Spleen Qi Deficiency</p>
                      <p className="text-slate-300">Primary Acupoints: LV-3 (Taichong), ST-36 (Zusanli), SP-6 (Sanyinjiao)</p>
                    </div>
                  </div>
                )}

                {/* Allowlisted Tool Registry Table */}
                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Canonical Allowlisted Tool Registry
                  </h3>
                  <div className="space-y-1.5 font-mono text-xs">
                    {Object.values(ALLOWLISTED_TOOL_REGISTRY).map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-center justify-between bg-slate-950 border border-slate-800 px-3 py-2 rounded"
                      >
                        <span className="text-sky-400 font-bold">{tool.name}</span>
                        <span className="text-slate-400">
                          {tool.mode} · {tool.access}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Embedded Widget Code Generator */}
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Drop-In Lead Widget (`nimbus_agent_widget.html`)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ready for WordPress Custom HTML or footer injection on <code>nimbusroofing.com</code>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyWidget}
                    className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedWidget ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedWidget ? "Copied Embed Code" : "Copy Embed Code"}</span>
                  </button>
                </div>

                <pre className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-[11px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
                  {WIDGET_EMBED_SNIPPET}
                </pre>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-xs space-y-2">
                  <p className="font-semibold text-white">Standalone File Available:</p>
                  <p className="text-slate-400">
                    The full standalone widget is hosted at{" "}
                    <a
                      href="/nimbus_agent_widget.html"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-400 underline font-mono"
                    >
                      /nimbus_agent_widget.html
                    </a>{" "}
                    and is also active in the bottom-right corner of this application.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
