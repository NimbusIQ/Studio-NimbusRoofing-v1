import React, { useState, useEffect, useRef } from "react";
import { 
  HardHat, RefreshCw, Sparkles, UploadCloud, FolderLock, 
  CheckCircle2, AlertTriangle, ChevronRight, Play, Pause, 
  FileText, ShieldCheck, DollarSign, CloudRain, Radio, 
  Terminal, ArrowRight, Layers, Sliders, Check, Download, 
  ExternalLink, User, Home, Database, Search, Zap, Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ClaimRecord {
  id: string;
  name: string;
  carrier: string;
  scope_type: string;
  status: string;
  status_type: "drafted" | "submitted" | "approved" | "pending";
  rcv: number;
  acv: number;
  deductible: number;
  recoverable_delta: number;
  irc_flags: string[];
}

const INITIAL_CLAIMS: ClaimRecord[] = [
  {
    id: "CLM-TX-AND",
    name: "Anderson Residence vs ABC Insurance",
    carrier: "ABC Insurance",
    scope_type: "Insurance Claim Scope",
    status: "Supplement Drafted (Q4 Approval)",
    status_type: "drafted",
    rcv: 34500,
    acv: 24150,
    deductible: 3000,
    recoverable_delta: 4820,
    irc_flags: ["IRC R905.2.8.5 Drip Edge", "IRC R905.1.2 Valley Barrier"]
  },
  {
    id: "CLM-TX-MIL",
    name: "Miller Claim vs XYZ Mutual",
    carrier: "XYZ Mutual",
    scope_type: "Storm Restoration",
    status: "Estimate Submitted (Q2 Review)",
    status_type: "submitted",
    rcv: 28900,
    acv: 19800,
    deductible: 2500,
    recoverable_delta: 3640,
    irc_flags: ["Class 4 Impact Starter", "High-Wind Fastening"]
  },
  {
    id: "CLM-TX-GAR",
    name: "Garcia Project vs State Wide",
    carrier: "State Wide",
    scope_type: "Full Roof Replacement",
    status: "Approval Received (Final)",
    status_type: "approved",
    rcv: 42100,
    acv: 31500,
    deductible: 3500,
    recoverable_delta: 6200,
    irc_flags: ["Deck Sheathing Re-nail", "OSHA Steep Charge 9/12"]
  },
  {
    id: "CLM-TX-THO",
    name: "Thompson Roof vs Main Line Ins",
    carrier: "Main Line Ins",
    scope_type: "Whole roof replacement",
    status: "Awaiting Decision (Q1)",
    status_type: "pending",
    rcv: 31200,
    acv: 22100,
    deductible: 3000,
    recoverable_delta: 4150,
    irc_flags: ["Drip Edge Perimeter", "Ice & Water Shield"]
  }
];

export function SuperRooferSupplementOS() {
  const [activeBottomNav, setActiveBottomNav] = useState<"home" | "locker" | "workspace" | "assistant" | "radio">("home");
  const [selectedSubTab, setSelectedSubTab] = useState<"radar" | "satcalc" | "matrix" | "swarm">("matrix");
  
  // SATCALC live state
  const [pitch, setPitch] = useState(8);
  const [footprintSqft, setFootprintSqft] = useState(3400);
  const [wasteFactor, setWasteFactor] = useState(1.12);
  const [carrierSquares, setCarrierSquares] = useState(34);

  // Digital Asset Matrix State
  const [assetChecks, setAssetChecks] = useState({
    esx: true,
    fml: true,
    jpg: true,
    pdf: true,
    chaseProof: true
  });
  const [carrierChecklist, setCarrierChecklist] = useState({
    acvPaidConfirmed: true,
    deductibleProofAttached: true,
    ircCodeInvoicesAttached: true,
    photoAngleVerified: true
  });

  // Radar Animation State
  const [radarOpacity, setRadarOpacity] = useState(0.75);
  const [radarPlaying, setRadarPlaying] = useState(true);
  const [radarFrame, setRadarFrame] = useState(0);

  // Swarm Terminal Simulation
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Nimbus Swarm Orchestrator v2.4.1 initialized.",
    "Target Gateway: /api/v1/swarm/execute",
    "Active Swarm Agents: ClaimCore (Forensic), SatcalcEngine (Geometry), RadarIngest (NEXRAD).",
    "Ready for dispatch."
  ]);
  const [isSwarmRunning, setIsSwarmRunning] = useState(false);

  // Radar frame ticker
  useEffect(() => {
    let interval: any;
    if (radarPlaying) {
      interval = setInterval(() => {
        setRadarFrame((f) => (f + 1) % 6);
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [radarPlaying]);

  // Derived SATCALC calculations
  const slopeMultiplier = Math.sqrt(Math.pow(pitch / 12, 2) + 1);
  const trueSurfaceArea = footprintSqft * slopeMultiplier;
  const trueGrossSquares = Math.round((trueSurfaceArea / 100) * wasteFactor * 10) / 10;
  const deltaSquares = Math.max(0, Math.round((trueGrossSquares - carrierSquares) * 10) / 10);
  const recoverableDeltaDollars = Math.round(deltaSquares * 385); // $385 / SQ installed Class 4 shingle replacement

  const handleRunSwarm = () => {
    setIsSwarmRunning(true);
    setTerminalLogs((prev) => [...prev, ">>> Dispatching Swarm for Anderson Residence (CLM-TX-AND)..."]);
    setTimeout(() => {
      setTerminalLogs((prev) => [...prev, "[SatcalcEngine] Computed true surface slope (8/12) factor: 1.20185. Net Gross: 45.8 SQ."]);
    }, 600);
    setTimeout(() => {
      setTerminalLogs((prev) => [...prev, "[ClaimCore] Forensic code audit flagged missing IRC R905.2.8.5 Drip Edge (+240 LF)."]);
    }, 1200);
    setTimeout(() => {
      setTerminalLogs((prev) => [...prev, "[RadarIngest] Verified NEXRAD KFWS 1.75 inch hail core hit timestamp: 2025-05-18T19:42:00Z."]);
    }, 1800);
    setTimeout(() => {
      setTerminalLogs((prev) => [...prev, "[XactimateExport] Compiled .ESX token delta payload: +$4,820.00. Ready for Submission."]);
      setIsSwarmRunning(false);
    }, 2400);
  };

  const isZipExportUnlocked = Object.values(assetChecks).every(Boolean) && Object.values(carrierChecklist).every(Boolean);

  return (
    <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl mx-auto space-y-6 pb-24">
      {/* Container styled matching the mobile app screenshot in roofingapp.jpeg */}
      <div className="rounded-3xl bg-[#0b0f19] border border-blue-900/30 overflow-hidden shadow-2xl">
        
        {/* Top Sync Pill & Live Claims Ticker */}
        <div className="bg-[#070a12] px-4 pt-3 pb-2.5 border-b border-zinc-800/60 space-y-2">
          {/* Status Capsule */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-amber-500/40 text-amber-300 text-[11px] font-mono font-semibold shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>PROJECT &amp; ⚙ CLAIM Sync</span>
              <span className="text-zinc-500">|</span>
              <span className="text-amber-400">Claim Unified</span>
            </div>
          </div>

          {/* Live Claims Ticker */}
          <div className="flex items-center justify-between text-[11px] font-mono px-2 text-zinc-300">
            <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
              <span className="text-red-400 font-bold uppercase tracking-wider">LIVE CLAIMS Ticker</span>
              <span className="text-zinc-400 hidden sm:inline">&bull; Plano, Texas &bull; 76&deg;F &bull; 7:15 PM Friday</span>
            </div>
            <div className="flex items-center gap-1 text-cyan-400 font-semibold shrink-0">
              <Sparkles className="w-3 h-3" />
              <span>ROOFING OS Active</span>
            </div>
          </div>
        </div>

        {/* Brand App Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-zinc-800/80 bg-[#0c1220]">
          <div className="flex items-center gap-3">
            {/* Hard Hat Icon */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-[#0a0f1d] rounded-[14px] flex items-center justify-center">
                <HardHat className="w-6 h-6 text-amber-400" />
              </div>
            </div>

            <div>
              <div className="text-base font-black text-white tracking-wide flex items-center gap-1.5">
                <span>SUPER ROOFER</span>
              </div>
              <div className="text-xs font-black text-amber-400 uppercase tracking-wider">
                THE SUPPLEMENT AGENT &middot; NIMBUS IQ
              </div>
            </div>
          </div>

          {/* Role: Agent Badge */}
          <div className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
            Role: Agent
          </div>
        </div>

        {/* MAIN BODY CONTENT */}
        <div className="p-4 sm:p-6 space-y-6">

          {/* 1. Hero Card: The Operating System For Supplement Success */}
          <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 bg-gradient-to-b from-[#111c33] via-[#0d1629] to-[#090e1a] p-6 sm:p-8 shadow-2xl">
            {/* Subtle background roof graphic overlay */}
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center mix-blend-overlay"
              style={{ backgroundImage: "url('/src/assets/images/nimbus_completed_roof_1781030229901.png')" }}
            />

            <div className="relative z-10 space-y-5 text-center sm:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
                <span>👷</span>
                <span className="tracking-wider">SUPER ROOFER AGENT</span>
              </div>

              {/* Headlines */}
              <div>
                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  The Operating System<br />For Supplement Success
                </h2>
                <div className="mt-2 text-cyan-400 font-bold text-sm sm:text-base tracking-wide flex items-center justify-center sm:justify-start gap-2">
                  <span>From Inspection</span>
                  <span>&rarr;</span>
                  <span>Estimate</span>
                  <span>&rarr;</span>
                  <span>Approval</span>
                </div>
                <p className="text-xs text-zinc-400 font-mono mt-1">
                  Powered by AI. Built for Roofers.
                </p>
              </div>

              {/* Main Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setActiveBottomNav("locker")}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/30 cursor-pointer active:scale-98"
                >
                  <FolderLock className="w-4 h-4 text-zinc-950" />
                  <span>My Project Locker</span>
                </button>

                <button
                  onClick={() => setSelectedSubTab("matrix")}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-amber-900/30 cursor-pointer active:scale-98"
                >
                  <UploadCloud className="w-4 h-4 text-zinc-950" />
                  <span>Upload &amp; Analyze</span>
                </button>
              </div>

              {/* Secondary Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => setActiveBottomNav("home")}
                  className="py-2.5 px-4 rounded-xl bg-zinc-950/70 hover:bg-zinc-900 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Claim Statuses</span>
                </button>

                <button
                  onClick={() => setActiveBottomNav("assistant")}
                  className="py-2.5 px-4 rounded-xl bg-zinc-950/70 hover:bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs font-mono font-medium transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>AI Supplement Assistant</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Bento Card: TODAY'S ACTIVE CLAIMS | TEXAS REGION */}
          <div className="rounded-3xl bg-[#0c1220] border border-zinc-800 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-black text-sm uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>TODAY&apos;S ACTIVE CLAIMS</span>
              </div>
              <span className="text-zinc-500 text-xs font-mono font-bold tracking-widest">
                TEXAS REGION
              </span>
            </div>

            <div className="space-y-3">
              {INITIAL_CLAIMS.map((claim) => (
                <div
                  key={claim.id}
                  className="p-4 rounded-2xl bg-zinc-950/90 border border-zinc-800/80 hover:border-zinc-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="space-y-1">
                    <div className="text-white font-bold text-sm flex items-center gap-2">
                      <span className="text-base">🏠</span>
                      <span className="group-hover:text-cyan-300 transition">{claim.name}</span>
                    </div>
                    <div className="text-xs text-zinc-400 font-mono flex items-center gap-2">
                      <span>{claim.scope_type}</span>
                      <span>&bull;</span>
                      <span className="text-emerald-400 font-semibold">
                        +${claim.recoverable_delta.toLocaleString()} Delta
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${
                        claim.status_type === "drafted"
                          ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                          : claim.status_type === "submitted"
                          ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                          : claim.status_type === "approved"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
                      }`}
                    >
                      {claim.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. CLAIM COMMAND CENTER | METRICS & APPROVALS */}
          <div className="rounded-3xl bg-[#0c1220] border border-zinc-800 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-black text-sm uppercase tracking-wider">
                <span>📊</span>
                <span>CLAIM COMMAND CENTER</span>
              </div>
              <span className="text-zinc-500 text-xs font-mono font-bold tracking-widest">
                METRICS &amp; APPROVALS
              </span>
            </div>

            {/* KPI Bento Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-[10px] text-zinc-500 uppercase">Total Recaptured Delta</div>
                <div className="text-xl font-black text-emerald-400">$18,810</div>
                <div className="text-[10px] text-emerald-500/80">Across 4 Active Scopes</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-[10px] text-zinc-500 uppercase">Avg Approval Time</div>
                <div className="text-xl font-black text-cyan-400">4.2 Days</div>
                <div className="text-[10px] text-zinc-500">DFW Carrier Benchmark</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-[10px] text-zinc-500 uppercase">Code Recapture Rate</div>
                <div className="text-xl font-black text-amber-400">96.8%</div>
                <div className="text-[10px] text-zinc-500">IRC 2021 Drip Edge/Valleys</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="text-[10px] text-zinc-500 uppercase">Compliance Gate</div>
                <div className="text-xl font-black text-purple-400">HB 2102</div>
                <div className="text-[10px] text-zinc-500">Texas Legal Ledger Reconciled</div>
              </div>
            </div>

            {/* Interactive Module Subtabs */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80">
              <button
                onClick={() => setSelectedSubTab("matrix")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedSubTab === "matrix"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>5-Part Digital Asset Matrix</span>
              </button>

              <button
                onClick={() => setSelectedSubTab("satcalc")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedSubTab === "satcalc"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>SATCALC v2.1.1 Entropy Auditor</span>
              </button>

              <button
                onClick={() => setSelectedSubTab("radar")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedSubTab === "radar"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <CloudRain className="w-3.5 h-3.5" />
                <span>NEXRAD Radar &amp; Hail Swath</span>
              </button>

              <button
                onClick={() => setSelectedSubTab("swarm")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedSubTab === "swarm"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>FastAPI Swarm Orchestrator</span>
              </button>
            </div>

            {/* SUB-VIEW: 5-PART DIGITAL ASSET MATRIX & CARRIER CHECKLIST */}
            {selectedSubTab === "matrix" && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Digital Asset Package */}
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white uppercase">5-Part Digital Asset Matrix</span>
                      <span className="text-[10px] text-zinc-500">DocuSketch &amp; Xactimate Ready</span>
                    </div>

                    <div className="space-y-2">
                      {[
                        { key: "esx", label: ".ESX Xactimate Token File", ext: "ESX", size: "148 KB" },
                        { key: "fml", label: ".FML Floor & Roof Plan Cad File", ext: "FML", size: "2.4 MB" },
                        { key: "jpg", label: "High-Res Forensic Damage Photo Album", ext: "JPG", size: "48.2 MB" },
                        { key: "pdf", label: "Signed Detailed Scope & Code Citations", ext: "PDF", size: "1.8 MB" },
                        { key: "chaseProof", label: "Texas HB 2102 Deductible Proof (Chase Bank)", ext: "PROOF", size: "320 KB" }
                      ].map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-zinc-800"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={(assetChecks as any)[item.key]}
                              onChange={(e) =>
                                setAssetChecks({ ...assetChecks, [item.key]: e.target.checked })
                              }
                              className="rounded border-zinc-700 bg-zinc-950 text-blue-600"
                            />
                            <div>
                              <div className="text-zinc-200 text-xs font-semibold">{item.label}</div>
                              <div className="text-[10px] text-zinc-500">{item.size} &bull; Validated</div>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-bold text-cyan-400">
                            {item.ext}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Carrier Submission Checklist */}
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white uppercase">Carrier Submission Checklist</span>
                      <span className="text-[10px] text-zinc-500">Zero-Rejection Gate</span>
                    </div>

                    <div className="space-y-2">
                      {[
                        { key: "acvPaidConfirmed", label: "Carrier Initial ACV Check Cleared Bank" },
                        { key: "deductibleProofAttached", label: "Homeowner Deductible Paid Receipt Attached" },
                        { key: "ircCodeInvoicesAttached", label: "City Permit Invoices & IRC 2021 Cut-Sheets" },
                        { key: "photoAngleVerified", label: "Test Square Pitch & Haag Gauge Photo Metadata" }
                      ].map((chk) => (
                        <div
                          key={chk.key}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-zinc-800"
                        >
                          <label className="flex items-center gap-2 cursor-pointer text-zinc-300 text-xs">
                            <input
                              type="checkbox"
                              checked={(carrierChecklist as any)[chk.key]}
                              onChange={(e) =>
                                setCarrierChecklist({ ...carrierChecklist, [chk.key]: e.target.checked })
                              }
                              className="rounded border-zinc-700 bg-zinc-950 text-emerald-500"
                            />
                            <span>{chk.label}</span>
                          </label>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                      ))}
                    </div>

                    {/* Download ZIP bundle button */}
                    <button
                      disabled={!isZipExportUnlocked}
                      className={`w-full py-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
                        isZipExportUnlocked
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30"
                          : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>{isZipExportUnlocked ? "Export 5-Part Submission Package (.ZIP)" : "Complete Checklist to Unlock Export"}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW: SATCALC v2.1.1 ENTROPY AUDITOR */}
            {selectedSubTab === "satcalc" && (
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white uppercase block">
                        SATCALC v2.1.1 Forensic Surface Entropy Auditor
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        Formula: True Area = Footprint &times; &radic;((pitch/12)&sup2; + 1) &times; Waste
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 text-xs font-bold">
                      Slope Multiplier: {slopeMultiplier.toFixed(5)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <div className="flex justify-between text-zinc-400 mb-1">
                        <span>Roof Pitch:</span>
                        <span className="text-white font-bold">{pitch}/12</span>
                      </div>
                      <input
                        type="range"
                        min="4"
                        max="14"
                        value={pitch}
                        onChange={(e) => setPitch(Number(e.target.value))}
                        className="w-full cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-zinc-400 mb-1">
                        <span>Footprint Sq Ft:</span>
                        <span className="text-white font-bold">{footprintSqft} sq ft</span>
                      </div>
                      <input
                        type="range"
                        min="2000"
                        max="6000"
                        step="100"
                        value={footprintSqft}
                        onChange={(e) => setFootprintSqft(Number(e.target.value))}
                        className="w-full cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-zinc-400 mb-1">
                        <span>Carrier Estimated SQ:</span>
                        <span className="text-red-400 font-bold">{carrierSquares} SQ</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="60"
                        value={carrierSquares}
                        onChange={(e) => setCarrierSquares(Number(e.target.value))}
                        className="w-full cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Calculation Outcome Result */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/60 via-zinc-900 to-indigo-950/60 border border-blue-500/30 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div>
                      <div className="text-[10px] text-zinc-400 uppercase">True Surface SQ</div>
                      <div className="text-xl font-bold text-white mt-1">{trueGrossSquares} SQ</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-400 uppercase">Carrier Shortage</div>
                      <div className="text-xl font-bold text-red-400 mt-1">-{deltaSquares} SQ</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-400 uppercase">Entropy Recoverable Delta</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">
                        +${recoverableDeltaDollars.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-400 uppercase">Code Violations</div>
                      <div className="text-xs font-bold text-amber-400 mt-2">Drip Edge &amp; Valley</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW: NEXRAD RADAR & HAIL SWATH MAP */}
            {selectedSubTab === "radar" && (
              <div className="space-y-4 pt-2 font-mono text-xs">
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white uppercase block">
                        Live NEXRAD KFWS Doppler Radar &amp; Hail Swath Tracks
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        RainViewer Doppler Composite &middot; Collin &amp; Denton County Coverage
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setRadarPlaying(!radarPlaying)}
                        className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                      >
                        {radarPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                      </button>
                      <span className="text-[10px] text-zinc-500">Frame {radarFrame + 1}/6</span>
                    </div>
                  </div>

                  {/* Radar Canvas / Visualization */}
                  <div className="relative h-64 sm:h-80 w-full rounded-xl bg-[#070b14] border border-blue-900/40 overflow-hidden flex items-center justify-center">
                    {/* Background Grid & DFW Map Landmarks */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Concentric Radar Rings */}
                    <div className="absolute w-48 h-48 rounded-full border border-blue-500/20" />
                    <div className="absolute w-72 h-72 rounded-full border border-blue-500/20" />
                    <div className="absolute w-96 h-96 rounded-full border border-blue-500/10" />

                    {/* Simulated Animated Radar Reflectivity Sweep */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-tr from-transparent via-emerald-500/10 to-red-500/25 transition-all duration-700 pointer-events-none"
                      style={{
                        transform: `rotate(${radarFrame * 60}deg)`,
                        opacity: radarOpacity
                      }}
                    />

                    {/* Hail Swath Overlay Polygon */}
                    <div className="absolute top-1/4 left-1/3 p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/50 backdrop-blur-sm text-left">
                      <div className="text-[10px] font-bold text-purple-300 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                        <span>1.75&quot; Golf Ball Hail Swath</span>
                      </div>
                      <div className="text-[9px] text-zinc-300 mt-0.5">
                        Track: Anna &rarr; McKinney &rarr; Celina (65 mph Wind)
                      </div>
                    </div>

                    {/* Cities Pins */}
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                      <div className="w-2 h-2 bg-amber-400 rounded-full mx-auto" />
                      <span className="text-[10px] font-bold text-white drop-shadow">McKinney, TX</span>
                    </div>
                    <div className="absolute top-1/2 left-1/4 text-center pointer-events-none">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mx-auto" />
                      <span className="text-[10px] font-bold text-zinc-300 drop-shadow">Frisco, TX</span>
                    </div>
                    <div className="absolute top-1/5 right-1/4 text-center pointer-events-none">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mx-auto" />
                      <span className="text-[10px] font-bold text-zinc-300 drop-shadow">Anna, TX</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-zinc-400 text-[11px]">
                    <span>Raster Opacity: {Math.round(radarOpacity * 100)}%</span>
                    <input
                      type="range"
                      min="0.2"
                      max="1"
                      step="0.05"
                      value={radarOpacity}
                      onChange={(e) => setRadarOpacity(Number(e.target.value))}
                      className="w-48 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW: FASTAPI SWARM ORCHESTRATOR */}
            {selectedSubTab === "swarm" && (
              <div className="space-y-4 pt-2 font-mono text-xs">
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white uppercase block">
                        FastAPI AgentX Swarm Orchestrator CLI
                      </span>
                      <span className="text-[10px] text-zinc-400">Endpoint: POST /api/v1/swarm/execute</span>
                    </div>
                    <button
                      onClick={handleRunSwarm}
                      disabled={isSwarmRunning}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{isSwarmRunning ? "Executing..." : "Dispatch Swarm"}</span>
                    </button>
                  </div>

                  {/* Terminal Window */}
                  <div className="p-3.5 rounded-xl bg-black border border-zinc-800 font-mono text-[11px] text-zinc-300 h-44 overflow-y-auto space-y-1">
                    {terminalLogs.map((log, i) => (
                      <div
                        key={i}
                        className={
                          log.includes(">>>")
                            ? "text-cyan-400 font-bold"
                            : log.includes("ClaimCore")
                            ? "text-amber-400"
                            : log.includes("XactimateExport")
                            ? "text-emerald-400"
                            : "text-zinc-400"
                        }
                      >
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* BOTTOM NAVIGATION BAR (Exact layout from uploaded image) */}
        <div className="bg-[#070b14] border-t border-zinc-800/80 px-2 py-2 grid grid-cols-5 gap-1 text-center font-mono">
          <button
            onClick={() => setActiveBottomNav("home")}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer ${
              activeBottomNav === "home" ? "bg-cyan-950/60 text-cyan-400" : "text-zinc-400 hover:text-white"
            }`}
          >
            <div className={`p-1 rounded-lg ${activeBottomNav === "home" ? "bg-cyan-500/20" : ""}`}>
              <HardHat className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">Home</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomNav("locker");
              setSelectedSubTab("matrix");
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer ${
              activeBottomNav === "locker" ? "bg-cyan-950/60 text-cyan-400" : "text-zinc-400 hover:text-white"
            }`}
          >
            <div className={`p-1 rounded-lg ${activeBottomNav === "locker" ? "bg-cyan-500/20" : ""}`}>
              <FolderLock className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">Claim Locker</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomNav("workspace");
              setSelectedSubTab("satcalc");
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer ${
              activeBottomNav === "workspace" ? "bg-cyan-950/60 text-cyan-400" : "text-zinc-400 hover:text-white"
            }`}
          >
            <div className={`p-1 rounded-lg ${activeBottomNav === "workspace" ? "bg-cyan-500/20" : ""}`}>
              <User className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">My Workspace</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomNav("assistant");
              setSelectedSubTab("swarm");
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer ${
              activeBottomNav === "assistant" ? "bg-cyan-950/60 text-cyan-400" : "text-zinc-400 hover:text-white"
            }`}
          >
            <div className={`p-1 rounded-lg ${activeBottomNav === "assistant" ? "bg-cyan-500/20" : ""}`}>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">AI Assistant</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomNav("radio");
              setSelectedSubTab("radar");
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer ${
              activeBottomNav === "radio" ? "bg-cyan-950/60 text-cyan-400" : "text-zinc-400 hover:text-white"
            }`}
          >
            <div className={`p-1 rounded-lg ${activeBottomNav === "radio" ? "bg-cyan-500/20" : ""}`}>
              <Radio className="w-5 h-5 text-red-400" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">Claim Radio</span>
          </button>
        </div>

      </div>
    </div>
  );
}
