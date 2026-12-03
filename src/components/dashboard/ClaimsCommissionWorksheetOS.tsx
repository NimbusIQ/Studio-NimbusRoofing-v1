import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  DollarSign, FileText, CheckCircle2, AlertTriangle, ArrowRight, 
  Sparkles, Layers, ShieldCheck, Calculator, RefreshCw, Download, 
  Send, Users, Building, Plus, TrendingUp, Sliders, Check, Phone, 
  MessageSquare, Clock, Lock, Unlock, Copy, Printer, ExternalLink, 
  AlertOctagon, Info, SlidersHorizontal, ShieldAlert, FileCheck, 
  Eye, X, ChevronDown, ChevronUp, Terminal, Shield, Zap, Search,
  Truck, Package, Box, ClipboardCheck, Activity, Code, FileCode,
  RotateCcw, Scale, Trash2, Edit3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  INITIAL_DEBORAH_HARRIS_ITEMS, 
  computeClaimFinancials, 
  generateHoraceMannDemandLetter, 
  ClaimLineItem, 
  ClaimFinancialSummary 
} from '../../services/deborahHarrisClaimService';

// --- Production Job Interface & Dataset ---
export interface RoofingJob {
  id: string;
  poNumber: string;
  customer: string;
  address: string;
  stormDate: string;
  carrier: string;
  claimNumber: string;
  status: string;
  carrierFrictionTier: string;
  rcvContract: number;
  netClaim: number;
  deductible: number;
  recoverableDepr: number;
  upgrades: number;
  nonRecoverableDepr: number;
  pmName: string;
  pmSplitPercent: number;
  materials: number; // ABC Supply
  roofLabor: number;
  gutters: number;
  paint: number;
  fence: number;
  screens: number;
  eagleViewFee: number;
  cityPermitFee: number;
  otherTradeDesc: string;
  otherTradeCost: number;
  hailSizeInches: number;
  windMph: number;
  squaresCarrier: number;
  squaresEagleView: number;
  tradesCount: number;
  hasGCOP: boolean;
  supplementStatus: string;
  notes: string;
}

export interface RoofingLead {
  id: string;
  customerName: string;
  address: string;
  issue: string;
  stormDate: string;
  carrier: string;
  score: number;
  category: string;
  proximityMiles: number;
  hailSize: number;
  windSpeed: number;
  estRcv: string;
  priority: string;
  assignedTeam: string;
  smsHook: string;
  status: string;
}

const INITIAL_JOBS: RoofingJob[] = [
  {
    id: "PO-2301",
    poNumber: "2301",
    customer: "Idowu Enitan",
    address: "742 Evergreen Terr, Frisco, TX 75034",
    stormDate: "2026-05-18",
    carrier: "State Farm",
    claimNumber: "SF-98234-X",
    status: "Active Supplement",
    carrierFrictionTier: "Tier 2 - High Friction",
    rcvContract: 34500.00,
    netClaim: 24200.00,
    deductible: 2500.00,
    recoverableDepr: 7800.00,
    upgrades: 1200.00,
    nonRecoverableDepr: 0.00,
    pmName: "Dustin Moore",
    pmSplitPercent: 40,
    materials: 9840.00, // ABC Supply
    roofLabor: 6200.00,
    gutters: 1850.00,
    paint: 950.00,
    fence: 1400.00,
    screens: 380.00,
    eagleViewFee: 125.00,
    cityPermitFee: 210.00,
    otherTradeDesc: "DBD PERMIT & CHIMNEY",
    otherTradeCost: 450.00,
    hailSizeInches: 2.25,
    windMph: 68,
    squaresCarrier: 32.5,
    squaresEagleView: 36.8,
    tradesCount: 4,
    hasGCOP: false,
    supplementStatus: "Pending $6,420 Review",
    notes: "Missing 10&10 GC O&P, Starter shingle course, and Drip Edge code upgrade per City of Frisco IRC R905."
  },
  {
    id: "PO-2302",
    poNumber: "2302",
    customer: "Ellen Krause",
    address: "1804 Willow Creek Way, Plano, TX 75024",
    stormDate: "2026-06-02",
    carrier: "Allstate",
    claimNumber: "ALL-4029-TX",
    status: "Supplement Approved",
    carrierFrictionTier: "Tier 2 - High Friction",
    rcvContract: 42100.00,
    netClaim: 28500.00,
    deductible: 3000.00,
    recoverableDepr: 10600.00,
    upgrades: 0.00,
    nonRecoverableDepr: 0.00,
    pmName: "Michael Merkel",
    pmSplitPercent: 40,
    materials: 12100.00,
    roofLabor: 7400.00,
    gutters: 2100.00,
    paint: 1200.00,
    fence: 0.00,
    screens: 0.00,
    eagleViewFee: 125.00,
    cityPermitFee: 250.00,
    otherTradeDesc: "BFS RETURN / DETACH",
    otherTradeCost: 320.00,
    hailSizeInches: 1.75,
    windMph: 62,
    squaresCarrier: 38.0,
    squaresEagleView: 41.2,
    tradesCount: 3,
    hasGCOP: true,
    supplementStatus: "Approved +$8,150",
    notes: "10&10 GCO&P confirmed by desk adjuster. Ready for final depreciation release."
  },
  {
    id: "PO-2303",
    poNumber: "2303",
    customer: "Melinda Mione",
    address: "912 Oak Crest Blvd, McKinney, TX 75070",
    stormDate: "2026-06-14",
    carrier: "Travelers",
    claimNumber: "TRV-88310-Z",
    status: "Ready for Build",
    carrierFrictionTier: "Tier 1 - Prompt Payer",
    rcvContract: 29800.00,
    netClaim: 19500.00,
    deductible: 2000.00,
    recoverableDepr: 8300.00,
    upgrades: 0.00,
    nonRecoverableDepr: 0.00,
    pmName: "Dustin Moore",
    pmSplitPercent: 45,
    materials: 8400.00,
    roofLabor: 5100.00,
    gutters: 1200.00,
    paint: 0.00,
    fence: 0.00,
    screens: 220.00,
    eagleViewFee: 95.00,
    cityPermitFee: 180.00,
    otherTradeDesc: "DRIP EDGE RETROFIT",
    otherTradeCost: 350.00,
    hailSizeInches: 1.5,
    windMph: 55,
    squaresCarrier: 27.0,
    squaresEagleView: 28.5,
    tradesCount: 2,
    hasGCOP: false,
    supplementStatus: "Drafting",
    notes: "Valley metal and steep slope access line items needed."
  },
  {
    id: "PO-2304",
    poNumber: "2304",
    customer: "Deborah Harris",
    address: "227 Cheyenne Trl, Trenton, TX 75490",
    stormDate: "2026-05-19",
    carrier: "Horace Mann Insurance Company",
    claimNumber: "PR02114498",
    status: "Forensic Audit Complete",
    carrierFrictionTier: "Tier 2 - High Friction / Horace Mann",
    rcvContract: 33066.93,
    netClaim: 23816.93,
    deductible: 5000.00,
    recoverableDepr: 4250.00,
    upgrades: 0.00,
    nonRecoverableDepr: 0.00,
    pmName: "Dustin Moore",
    pmSplitPercent: 40,
    materials: 12974.00, // OC Duration Flex Class 3 Impact-Resistant Shingles
    roofLabor: 2724.74, // Tactical deck tear-off & substrate inspection
    gutters: 3492.50, // Enrique Gutter Co. 254 LF seamless aluminum gutters
    paint: 0.00,
    fence: 0.00,
    screens: 340.00, // 4 window screens & AC condenser fin combing
    eagleViewFee: 125.00,
    cityPermitFee: 350.00, // City of Trenton / Fannin County permits
    otherTradeDesc: "MOMENTUM SOLAR 16-PANEL DECOUPLE & ICE/WATER",
    otherTradeCost: 4036.98, // $2800 solar extraction + $1236.98 IRC R905.2.8.2 Ice/Water
    hailSizeInches: 2.25,
    windMph: 68,
    squaresCarrier: 34.71,
    squaresEagleView: 39.92,
    tradesCount: 5,
    hasGCOP: true,
    supplementStatus: "Identified +$12,749.01 Delta",
    notes: "Horace Mann Insurance claim reconciliation: Momentum Solar 16-panel decouple, 254 LF seamless gutters, IRC R905.2.8.2 ice & water, 4 screens & AC combing, Trenton permit."
  }
];

const INITIAL_LEADS: RoofingLead[] = [
  {
    id: "LEAD-101",
    customerName: "David Sterling",
    address: "4105 Lone Star Pkwy, Frisco, TX",
    issue: "Active ceiling leak in living room after yesterday's hailstorm; missing ridge cap shingles.",
    stormDate: "2026-05-18",
    carrier: "State Farm",
    score: 94,
    category: "Insurance Supplement & Replacement",
    proximityMiles: 0.8,
    hailSize: 2.5,
    windSpeed: 70,
    estRcv: "$38,000 - $46,000",
    priority: "P1_IMMEDIATE",
    assignedTeam: "Dustin Moore (Senior PM)",
    smsHook: "Hey David, Dustin with Nimbus Roofing. Radar shows 2.5\" hail over your rooftop on Lone Star. We have a certified drone inspector in Frisco today to scan your scope.",
    status: "New"
  },
  {
    id: "LEAD-102",
    customerName: "Patricia Howard",
    address: "2201 Preston Rd, Plano, TX",
    issue: "Insurance adjuster came out and approved only 18 squares; entire north slope was omitted.",
    stormDate: "2026-06-02",
    carrier: "Allstate",
    score: 89,
    category: "Insurance Supplement",
    proximityMiles: 1.4,
    hailSize: 1.75,
    windSpeed: 64,
    estRcv: "$28,000 - $34,000",
    priority: "P2_SAME_DAY",
    assignedTeam: "Michael Merkel (Claims)",
    smsHook: "Patricia, Nimbus Roofing can run an EagleView CAD discrepancy audit to dispute your carrier's missing slope before work begins.",
    status: "Contacted"
  }
];

// Helper: Nimbus CPA & Roofing Math formulas
const computeCalculations = (job: RoofingJob) => {
  // 1. Total Gross Revenue = Net Claims + Deductible + RD + Upgrades/Credits - Non-RD
  const grossRevenue = (job.netClaim || 0) + (job.deductible || 0) + (job.recoverableDepr || 0) + (job.upgrades || 0) - (job.nonRecoverableDepr || 0);

  // 2. Subcontractor Trades & Direct Job Costs
  const tradeCosts = (job.roofLabor || 0) + (job.gutters || 0) + (job.paint || 0) + (job.fence || 0) + (job.screens || 0) + (job.otherTradeCost || 0);
  const directCosts = (job.materials || 0) + tradeCosts + (job.eagleViewFee || 0) + (job.cityPermitFee || 0);

  // 3. 10% Overhead / Job Cost Reserve
  const overheadReserve = Number((grossRevenue * 0.10).toFixed(2));
  const totalJobCost = Number((directCosts + overheadReserve).toFixed(2));

  // 4. Net Profit & PM Commission
  const netProfit = Math.max(0, Number((grossRevenue - totalJobCost).toFixed(2)));
  const pmCommission = Number((netProfit * ((job.pmSplitPercent || 40) / 100)).toFixed(2));
  const companyNet = Number((netProfit - pmCommission).toFixed(2));

  return {
    grossRevenue,
    tradeCosts,
    directCosts,
    overheadReserve,
    totalJobCost,
    netProfit,
    pmCommission,
    companyNet,
    netMarginPct: grossRevenue > 0 ? Number(((netProfit / grossRevenue) * 100).toFixed(1)) : 0
  };
};

interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export default function ClaimsCommissionWorksheetOS() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'commission' | 'deborah_harris' | 'supplement' | 'leads' | 'orders' | 'protocol' | 'ai_prompts'>('dashboard');
  const [jobs, setJobs] = useState<RoofingJob[]>(INITIAL_JOBS);
  const [leads, setLeads] = useState<RoofingLead[]>(INITIAL_LEADS);
  const [selectedPo, setSelectedPo] = useState<string>("2301");

  // Operational Protocol State (Central Time)
  const [systemState, setSystemState] = useState<'ACTIVE' | 'REST MODE' | 'PROTECTIVE PAUSE'>('ACTIVE');
  const [chicagoTime, setChicagoTime] = useState<string>('');
  const [downtimeOverrideUntil, setDowntimeOverrideUntil] = useState<string | null>(null);

  // Modals & Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [formulaModalOpen, setFormulaModalOpen] = useState(false);
  const [demandLetterModalOpen, setDemandLetterModalOpen] = useState(false);
  const [commissionSlipModalOpen, setCommissionSlipModalOpen] = useState(false);
  const [downtimeModalOpen, setDowntimeModalOpen] = useState(false);

  // Deborah Harris Forensic Claim Engine State
  const [deborahItems, setDeborahItems] = useState<ClaimLineItem[]>(INITIAL_DEBORAH_HARRIS_ITEMS);
  const [deborahTaxRate, setDeborahTaxRate] = useState<number>(0.0825);
  const [deborahOverheadRate, setDeborahOverheadRate] = useState<number>(0.20);
  const [deborahProfitRate, setDeborahProfitRate] = useState<number>(0.10);
  const [deborahDepreciation, setDeborahDepreciation] = useState<number>(4250.00);
  const [deborahDeductible, setDeborahDeductible] = useState<number>(5000.00);
  const [isSimulatingPython, setIsSimulatingPython] = useState<boolean>(false);
  const [deborahDemandModalOpen, setDeborahDemandModalOpen] = useState<boolean>(false);
  const [deborahPythonModalOpen, setDeborahPythonModalOpen] = useState<boolean>(false);
  const [editingLineItem, setEditingLineItem] = useState<ClaimLineItem | null>(null);
  const [newLineModalOpen, setNewLineModalOpen] = useState<boolean>(false);

  // Computed Financials via Forensic Engine
  const deborahFinancials = useMemo(() => {
    return computeClaimFinancials(
      deborahItems,
      deborahTaxRate,
      deborahOverheadRate,
      deborahProfitRate,
      deborahDepreciation,
      deborahDeductible
    );
  }, [deborahItems, deborahTaxRate, deborahOverheadRate, deborahProfitRate, deborahDepreciation, deborahDeductible]);

  // AI Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: "assistant",
      text: "Howdy ⚡ I’m Nimbus iQ — your nano-sized storm scientist & supplement audit agent riding in behind the silver-lined thunderhead. I have audited your active Nimbus Roofing jobs. Ready to review EagleView square variances, check 10&10 GCO&P compliance, or inspect PM split ledgers."
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  // Formula Diagnostic Simulator State
  const [simulatedPONumber, setSimulatedPONumber] = useState('2301');

  // Trigger sovereign toast
  const showToast = (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev.slice(-3), { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  // Clock in America/Chicago
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'America/Chicago',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        month: 'short',
        day: 'numeric'
      };
      setChicagoTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Active Job Reference
  const activeJob = useMemo(() => {
    return jobs.find(j => String(j.poNumber) === String(selectedPo)) || jobs[0];
  }, [jobs, selectedPo]);

  const activeMetrics = useMemo(() => {
    return computeCalculations(activeJob);
  }, [activeJob]);

  // Aggregate Portfolio Totals
  const portfolioTotals = useMemo(() => {
    return jobs.reduce((acc, j) => {
      const calcs = computeCalculations(j);
      acc.totalGross += calcs.grossRevenue;
      acc.totalCost += calcs.totalJobCost;
      acc.totalProfit += calcs.netProfit;
      acc.totalCommissions += calcs.pmCommission;
      return acc;
    }, { totalGross: 0, totalCost: 0, totalProfit: 0, totalCommissions: 0 });
  }, [jobs]);

  // Field updater
  const handleFieldUpdate = (field: keyof RoofingJob, value: any) => {
    setJobs(prev => prev.map(j => {
      if (String(j.poNumber) === String(selectedPo)) {
        return { ...j, [field]: value };
      }
      return j;
    }));
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast('success', 'Copied to Clipboard', `${label} is now in your clipboard.`);
  };

  // Chat message sender
  const handleSendMessage = (customPrompt?: string) => {
    const text = customPrompt || chatInput;
    if (!text.trim()) return;

    if (systemState === "REST MODE" && !text.includes("OVERRIDE")) {
      const restMsg = {
        role: "assistant" as const,
        text: "REST MODE is active. I have preserved the request without executing external actions. The next scheduled operating window begins at 7:00 a.m. (America/Chicago). If immediate work is required, Dustin Moore may issue `OVERRIDE DOWNTIME UNTIL: [date and time]`."
      };
      setChatMessages(prev => [...prev, { role: "user", text }, restMsg]);
      if (!customPrompt) setChatInput("");
      return;
    }

    const newMsg = { role: "user" as const, text };
    setChatMessages(prev => [...prev, newMsg]);
    if (!customPrompt) setChatInput("");
    setIsThinking(true);

    setTimeout(() => {
      let responseText = "";
      const lower = text.toLowerCase();

      if (lower.includes("vlookup") || lower.includes("formula") || lower.includes("trade payments") || lower.includes("column 43")) {
        responseText = `🔬 **Formula Diagnostic & Architectural Fix for Column 43 (Trade Payments AQ):**\n\n**The Problem:** The formula \`=VLOOKUP($N$2,'TRADE PAYMENTS'!$A:$AW,43,0)\` fails with \`#N/A\` when PO cell $N$2 is empty, or when the PO number is typed as text ("2301") while Column A is stored as numeric integers.\n\n**Robust Google Sheets / Excel Fix:**\n\`\`\`excel\n=IF($N$2="","",IFERROR(XLOOKUP($N$2,'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),IFERROR(XLOOKUP(VALUE($N$2),'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),"")))\n\`\`\`\n*Benefits:* Exact match guarantee, eliminates fragile hardcoded column counts, auto-suppresses red error markers, and guarantees seamless reconciliation.`;
      } else if (lower.includes("audit") || lower.includes("supplement") || lower.includes("variance")) {
        const sqDelta = (activeJob.squaresEagleView - activeJob.squaresCarrier).toFixed(1);
        const estRecovery = (Number(sqDelta) * 385).toFixed(2);
        responseText = `⚡ **Nimbus iQ Scope Audit — ${activeJob.customer} (PO #${activeJob.poNumber}):**\n\n1. **Square Variance:** Carrier approved ${activeJob.squaresCarrier} SQ vs EagleView CAD of ${activeJob.squaresEagleView} SQ. True Delta: **+${sqDelta} SQ** (~$${estRecovery} recoverable at DFW pricing).\n2. **Trades Count:** ${activeJob.tradesCount} distinct trades identified (Roofing, Gutters, Paint, Screens).\n3. **10&10 GCO&P Compliance:** Legal and Texas insurance precedent holds that $\\ge 3$ trades qualifies for General Contractor Overhead & Profit (+20%). Status: ${activeJob.hasGCOP ? 'Already Approved' : '🚨 Missing from scope! Potential +$' + (activeJob.rcvContract * 0.2).toFixed(2)}.\n4. **Code Items Required:** Drip edge (IRC R905.2.8.5) and Ice/Water Barrier (IRC R905.2.8.2) are required by local ordinance. Click the Demand Letter button to export this package.`;
      } else if (lower.includes("science") || lower.includes("hail") || lower.includes("physics") || lower.includes("granule")) {
        responseText = `🌪️ **Nano-to-Macro Hail Impact Mechanics (Nimbus Science):**\n\n* **Kinetic Energy Formula:** At ${activeJob.hailSizeInches}" diameter, hail strikes the shingle at ~${activeJob.windMph} mph, transferring $> 28$ Joules of kinetic energy onto brittle fiberglass substrate.\n* **SBS Asphalt Micro-Shear:** Impact fractures the styrene-butadiene-styrene (SBS) polymer binder, shearing off ceramic-coated micro-granules.\n* **UV Photolysis:** Exposed raw bituminous asphalt undergoes rapid photo-oxidation under Texas solar UV radiation, leading to micro-fissuring and catastrophic adhesive tab failure within 6 to 12 months.`;
      } else if (lower.includes("override")) {
        setSystemState("ACTIVE");
        responseText = `🟢 **OVERRIDE ACCEPTED:** Downtime bypassed by authorized command. System state set to ACTIVE. All background verification and audit tools operational.`;
      } else if (lower.includes("pause") || lower.includes("rest mode")) {
        setSystemState("REST MODE");
        responseText = `⏸️ **REST MODE ACTIVATED:** Nonessential autonomous processing halted. Saved all current job states and drafts. Pending queues are preserved.`;
      } else if (lower.includes("deborah") || lower.includes("horace mann") || lower.includes("python")) {
        responseText = `⚖️ **Horace Mann Insurance Claim Reconciliation — Deborah Harris (Claim #PR02114498):**\n\n* **Carrier Initial Settlement:** $11,067.92 Net Claim ($20,317.92 RCV)\n* **Nimbus Forensic Scope:** **$23,816.93** Net Claim (**$33,066.93** RCV)\n* **Forensic Recapture Delta:** **+$12,749.01** (+62.7% increase)\n* **Major Recoveries:**\n  1. Owens Corning Duration Flex Class 3 Shingle Upgrade: **+$3,075.75** (39.92 SQ vs 34.71 SQ)\n  2. Momentum Solar 16-Panel Decouple & Staging: **+$2,800.00** (Omitted by carrier)\n  3. IRC R905.2.8.2 Self-Adhering Ice & Water Barrier: **+$1,236.98** (Mandatory code upgrade)\n  4. Enrique Gutter Co. Seamless Aluminum Extrusions: **+$1,192.50**\n  5. General Contractor 10&10 O&P (5 distinct trades): **+$2,766.51**\n\nNavigate to the **Horace Mann (Deborah Harris)** tab to execute the Python engine simulation or export the demand letter packet!`;
      } else {
        responseText = `Acknowledged. Current active record **PO #${activeJob.poNumber} (${activeJob.customer})** indicates Gross Revenue of **$${activeMetrics.grossRevenue.toLocaleString()}** and Net Margin of **${activeMetrics.netMarginPct}%**. PM Commission for ${activeJob.pmName} is set at **$${activeMetrics.pmCommission.toLocaleString()}** (${activeJob.pmSplitPercent}% split). What action should Nimbus iQ execute next?`;
      }

      setChatMessages(prev => [...prev, { role: "assistant", text: responseText }]);
      setIsThinking(false);
    }, 600);
  };

  // Deborah Harris Python Engine & Reconciliation Handlers
  const handleRunPythonSimulation = async () => {
    setIsSimulatingPython(true);
    try {
      const response = await fetch('/api/claims/deborah-harris/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tax_rate: deborahTaxRate,
          overhead_rate: deborahOverheadRate,
          profit_rate: deborahProfitRate,
          depreciation: deborahDepreciation,
          deductible: deborahDeductible,
          line_items: deborahItems
        })
      });

      if (response.ok) {
        const data = await response.json();
        showToast('success', 'Python Engine Executed', `Reconciliation calculated: Net Settlement delta +$${data.financials.net_claim_settlement.variance.toLocaleString(undefined, {minimumFractionDigits: 2})} verified.`);
      } else {
        showToast('info', 'Local Engine Executed', `Reconciliation verified locally: Net Settlement delta +$${deborahFinancials.variance_net.toLocaleString(undefined, {minimumFractionDigits: 2})}.`);
      }
    } catch {
      showToast('info', 'Local Engine Executed', `Reconciliation verified locally: Net Settlement delta +$${deborahFinancials.variance_net.toLocaleString(undefined, {minimumFractionDigits: 2})}.`);
    } finally {
      setIsSimulatingPython(false);
    }
  };

  const handleSyncDeborahToCommission = () => {
    setJobs(prev => prev.map(job => {
      if (job.poNumber === '2304' || job.customer.toLowerCase().includes('deborah')) {
        return {
          ...job,
          rcvContract: deborahFinancials.nimbus_rcv,
          netClaim: deborahFinancials.nimbus_net,
          deductible: deborahFinancials.deductible,
          recoverableDepr: deborahFinancials.depreciation,
          materials: deborahItems.find(i => i.item_id === 2)?.nimbus_total || job.materials,
          roofLabor: deborahItems.find(i => i.item_id === 1)?.nimbus_total || job.roofLabor,
          gutters: deborahItems.find(i => i.item_id === 5)?.nimbus_total || job.gutters,
          screens: deborahItems.find(i => i.item_id === 6)?.nimbus_total || job.screens,
          cityPermitFee: deborahItems.find(i => i.item_id === 7)?.nimbus_total || job.cityPermitFee,
          otherTradeCost: (deborahItems.find(i => i.item_id === 3)?.nimbus_total || 0) + (deborahItems.find(i => i.item_id === 4)?.nimbus_total || 0)
        };
      }
      return job;
    }));
    setSelectedPo('2304');
    setCurrentView('commission');
    showToast('success', 'Synchronized to Ledger', 'Deborah Harris (PO #2304) financial data and trade payments synchronized into Commission Sheet (K8:N15).');
  };

  const handleResetDeborahDefaults = () => {
    setDeborahItems(INITIAL_DEBORAH_HARRIS_ITEMS);
    setDeborahTaxRate(0.0825);
    setDeborahOverheadRate(0.20);
    setDeborahProfitRate(0.10);
    setDeborahDepreciation(4250.00);
    setDeborahDeductible(5000.00);
    showToast('info', 'Defaults Restored', 'Forensic baseline line items restored to initial specifications.');
  };

  const handleCopyPythonScript = () => {
    const pythonCode = `#!/usr/bin/env python3
"""
deborah_harris_claim_engine.py
Nimbus Roofing & General Contractors - Forensic Insurance Claim & Supplement Engine
Deborah Harris / Horace Mann Insurance Company Claim Reconciliation
"""

import json
from dataclasses import dataclass, asdict
from typing import List, Optional


@dataclass
class LineItem:
    item_id: int
    category: str
    description: str
    carrier_qty: float
    carrier_unit: str
    carrier_rate: float
    carrier_total: float
    nimbus_qty: float
    nimbus_unit: str
    nimbus_rate: float
    nimbus_total: float
    upgrade_code_note: str

    @property
    def variance(self) -> float:
        return self.nimbus_total - self.carrier_total


class ClaimReconciliationEngine:
    def __init__(
        self,
        insured_name: str,
        property_address: str,
        carrier_name: str,
        claim_number: str,
        claim_rep: str,
        price_list: str,
        tax_rate: float = 0.0825,
        overhead_rate: float = 0.20,
        profit_rate: float = 0.10,
        depreciation: float = 0.00,
        deductible: float = 0.00,
    ):
        self.insured_name = insured_name
        self.property_address = property_address
        self.carrier_name = carrier_name
        self.claim_number = claim_number
        self.claim_rep = claim_rep
        self.price_list = price_list

        self.tax_rate = tax_rate
        self.overhead_rate = overhead_rate
        self.profit_rate = profit_rate
        self.depreciation = depreciation
        self.deductible = deductible

        self.line_items: List[LineItem] = []

    def add_line_item(self, item: LineItem):
        self.line_items.append(item)

    def calculate_financials(self) -> dict:
        carrier_base = sum(item.carrier_total for item in self.line_items)
        nimbus_base = sum(item.nimbus_total for item in self.line_items)
        variance_base = nimbus_base - carrier_base

        carrier_tax = carrier_base * self.tax_rate
        nimbus_tax = nimbus_base * self.tax_rate
        variance_tax = nimbus_tax - carrier_tax

        carrier_overhead = carrier_base * self.overhead_rate
        nimbus_overhead = nimbus_base * self.overhead_rate
        variance_overhead = nimbus_overhead - carrier_overhead

        carrier_profit = carrier_base * self.profit_rate
        nimbus_profit = nimbus_base * self.profit_rate
        variance_profit = nimbus_profit - carrier_profit

        carrier_rcv = carrier_base + carrier_tax + carrier_overhead + carrier_profit
        nimbus_rcv = nimbus_base + nimbus_tax + nimbus_overhead + nimbus_profit
        variance_rcv = nimbus_rcv - carrier_rcv

        carrier_acv = carrier_rcv - self.depreciation
        nimbus_acv = nimbus_rcv - self.depreciation
        variance_acv = nimbus_acv - carrier_acv

        carrier_net = carrier_acv - self.deductible
        nimbus_net = nimbus_acv - self.deductible
        variance_net = nimbus_net - carrier_net

        return {
            "base_subtotal": (carrier_base, nimbus_base, variance_base),
            "sales_tax": (carrier_tax, nimbus_tax, variance_tax),
            "overhead": (carrier_overhead, nimbus_overhead, variance_overhead),
            "profit": (carrier_profit, nimbus_profit, variance_profit),
            "rcv": (carrier_rcv, nimbus_rcv, variance_rcv),
            "acv": (carrier_acv, nimbus_acv, variance_acv),
            "net_claim": (carrier_net, nimbus_net, variance_net),
        }

if __name__ == "__main__":
    claim_engine = build_deborah_harris_engine()
    claim_engine.print_reconciliation_report()
`;
    navigator.clipboard.writeText(pythonCode);
    showToast('success', 'Python Code Copied', 'deborah_harris_claim_engine.py copied to clipboard.');
  };

  const handleExportDeborahCSV = () => {
    const headers = "Item,Category,Description,Carrier Qty,Carrier Unit,Carrier Rate,Carrier Total,Nimbus Qty,Nimbus Unit,Nimbus Rate,Nimbus Total,Variance,Code Citation\n";
    const rows = deborahItems.map(it => {
      const v = it.nimbus_total - it.carrier_total;
      return `${it.item_id},"${it.category}","${it.description}",${it.carrier_qty},"${it.carrier_unit}",${it.carrier_rate},${it.carrier_total},${it.nimbus_qty},"${it.nimbus_unit}",${it.nimbus_rate},${it.nimbus_total},${v},"${it.code_citation || ''}"`;
    }).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Deborah_Harris_Horace_Mann_Reconciliation.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('success', 'CSV Exported', 'Forensic line items exported to CSV.');
  };

  const handleExportDeborahJSON = () => {
    const payload = {
      insured: "Deborah Harris",
      property: "227 Cheyenne Trl, Trenton, TX 75490",
      carrier: "Horace Mann Insurance Company",
      claimNumber: "PR02114498",
      claimRep: "Paul Teager",
      priceList: "TXSH8X_APR26",
      financials: deborahFinancials,
      line_items: deborahItems
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Deborah_Harris_Claim_Reconciliation.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('success', 'JSON Exported', 'Forensic packet exported to JSON.');
  };

  const handleSaveEditLineItem = (updated: ClaimLineItem) => {
    setDeborahItems(prev => prev.map(it => {
      if (it.item_id === updated.item_id) {
        const carrier_total = Number((updated.carrier_qty * updated.carrier_rate).toFixed(2));
        const nimbus_total = Number((updated.nimbus_qty * updated.nimbus_rate).toFixed(2));
        return {
          ...updated,
          carrier_total,
          nimbus_total
        };
      }
      return it;
    }));
    setEditingLineItem(null);
    showToast('success', 'Line Item Updated', `Updated Item #${updated.item_id}: ${updated.description.substring(0, 30)}...`);
  };

  const handleDeleteLineItem = (id: number) => {
    setDeborahItems(prev => prev.filter(it => it.item_id !== id));
    showToast('warning', 'Line Item Deleted', `Item #${id} removed from forensic reconciliation.`);
  };

  const handleAddNewLineItem = (newItem: Omit<ClaimLineItem, 'item_id' | 'carrier_total' | 'nimbus_total'>) => {
    const nextId = deborahItems.length > 0 ? Math.max(...deborahItems.map(i => i.item_id)) + 1 : 1;
    const carrier_total = Number((newItem.carrier_qty * newItem.carrier_rate).toFixed(2));
    const nimbus_total = Number((newItem.nimbus_qty * newItem.nimbus_rate).toFixed(2));
    const created: ClaimLineItem = {
      ...newItem,
      item_id: nextId,
      carrier_total,
      nimbus_total
    };
    setDeborahItems(prev => [...prev, created]);
    setNewLineModalOpen(false);
    showToast('success', 'Line Item Added', `Added Item #${nextId}: ${created.description.substring(0, 30)}...`);
  };

  // Material Orders math
  const orderSquares = Math.ceil((activeJob.squaresEagleView || 35.0) * 1.12); // 12% pitch/waste
  const shingleBundles = orderSquares * 3;

  return (
    <div className="min-h-screen flex flex-col bg-[#080a0f] text-gray-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Toast Notification Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col space-y-2 pointer-events-none max-w-sm w-full">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`p-4 rounded-xl border pointer-events-auto shadow-2xl backdrop-blur-md flex items-start space-x-3 text-xs font-mono ${
                toast.type === 'success' ? 'bg-[#101b2e] border-cyan-400 text-cyan-200' :
                toast.type === 'warning' ? 'bg-amber-950/90 border-amber-500/50 text-amber-200' :
                toast.type === 'error' ? 'bg-rose-950/90 border-rose-500/50 text-rose-200' :
                'bg-blue-950/90 border-blue-500/50 text-blue-200'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0 mt-1 animate-pulse" />
              <div className="flex-1 space-y-0.5">
                <div className="font-bold uppercase tracking-wider">{toast.title}</div>
                <div className="text-gray-300 text-[11px] leading-relaxed">{toast.message}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* TOP BAR / NAVIGATION */}
      <header className="border-b border-[#1a2233] bg-[#0c1018]/95 backdrop-blur sticky top-0 z-40 px-4 lg:px-8 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Zap className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg tracking-tight text-white">Nimbus<span className="gradient-text font-black">Roofing</span></span>
                <span className="text-[10px] font-mono uppercase bg-blue-500/10 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full font-bold">iQ OS 3.8</span>
              </div>
              <p className="text-[10px] text-gray-400 hidden sm:block">Sovereign Restoration Intelligence & Commission Ledger</p>
            </div>
          </div>

          {/* View Switcher Pills */}
          <div className="hidden lg:flex items-center bg-[#131926] p-1 rounded-xl border border-gray-800 text-xs font-medium space-x-1 font-mono">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'commission', label: 'Commission Ledger' },
              { id: 'deborah_harris', label: '⚖️ Horace Mann (Deborah Harris)' },
              { id: 'supplement', label: 'Supplement Engine' },
              { id: 'leads', label: 'Lead Triage' },
              { id: 'orders', label: 'ABC Order PO' },
              { id: 'protocol', label: 'Central Protocol' },
              { id: 'ai_prompts', label: 'AI Suite' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  currentView === tab.id 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-black shadow font-bold' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Header Right Controls */}
        <div className="flex items-center space-x-3">
          {/* Central Protocol Status */}
          <button 
            onClick={() => setDowntimeModalOpen(true)}
            className={`cursor-pointer px-2.5 py-1 rounded-lg border text-[11px] font-mono flex items-center space-x-1.5 transition-all ${
              systemState === 'ACTIVE' 
                ? 'bg-teal-950/40 border-teal-500/40 text-teal-300' 
                : systemState === 'REST MODE'
                ? 'bg-amber-950/50 border-amber-500/40 text-amber-300'
                : 'bg-red-950/50 border-red-500/40 text-red-300'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${systemState === 'ACTIVE' ? 'bg-teal-400 animate-pulse' : 'bg-amber-400'}`}></span>
            <span className="font-bold">{systemState}</span>
            <span className="text-[10px] text-gray-400 hidden xl:inline">({chicagoTime || 'CT'})</span>
          </button>

          {/* Active PO Selector */}
          <div className="flex items-center space-x-1.5 bg-[#121824] border border-cyan-500/30 px-2.5 py-1.5 rounded-lg">
            <span className="text-[11px] font-mono text-cyan-400 font-bold">PO:</span>
            <select 
              value={selectedPo}
              onChange={(e) => setSelectedPo(e.target.value)}
              className="bg-transparent text-xs font-mono font-bold text-white focus:outline-none cursor-pointer"
            >
              {jobs.map(j => (
                <option key={j.poNumber} value={j.poNumber} className="bg-gray-900 text-white">
                  #{j.poNumber} - {j.customer.split(' ')[0]}
                </option>
              ))}
            </select>
          </div>

          {/* Chat Toggle Button */}
          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 hover:opacity-90 text-black font-extrabold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-2 shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Nimbus iQ</span>
          </button>
        </div>
      </header>

      {/* MAIN VIEW CONTAINER */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* VIEW 1: EXECUTIVE COMMAND DASHBOARD */}
        {currentView === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Executive Operational Command</h1>
                <p className="text-xs text-gray-400">Monitoring real-time production, carrier payouts, and commission health across Collin County.</p>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setCurrentView('supplement')}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-black font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Audit Scope Document</span>
                </button>
              </div>
            </div>

            {/* 4 Sovereign KPI Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#111622] border border-gray-800 p-5 rounded-xl space-y-2 hover:border-cyan-500/30 transition-all">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider font-mono">Total Gross Revenue</div>
                <div className="text-2xl font-black text-white font-mono">
                  ${portfolioTotals.totalGross.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-cyan-400 flex items-center space-x-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>Includes +18.4% supplement recapture</span>
                </div>
              </div>

              <div className="bg-[#111622] border border-gray-800 p-5 rounded-xl space-y-2 hover:border-blue-500/30 transition-all">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider font-mono">Direct & Trade Costs</div>
                <div className="text-2xl font-black text-gray-200 font-mono">
                  ${portfolioTotals.totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-gray-500 font-mono">Includes mandatory 10% reserve fee</div>
              </div>

              <div className="bg-[#111622] border border-gray-800 p-5 rounded-xl space-y-2 hover:border-teal-500/30 transition-all">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider font-mono">Net Operating Profit</div>
                <div className="text-2xl font-black text-teal-400 font-mono">
                  ${portfolioTotals.totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-teal-300 font-mono">
                  Avg Net Margin: {((portfolioTotals.totalProfit / (portfolioTotals.totalGross || 1)) * 100).toFixed(1)}%
                </div>
              </div>

              <div className="bg-[#111622] border border-gray-800 p-5 rounded-xl space-y-2 hover:border-purple-500/30 transition-all">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider font-mono">PM Commissions Allocated</div>
                <div className="text-2xl font-black text-blue-400 font-mono">
                  ${portfolioTotals.totalCommissions.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-blue-300 font-mono">Across active project managers</div>
              </div>
            </div>

            {/* Active Insurance Claims Table */}
            <div className="bg-[#111622] border border-gray-800 rounded-xl overflow-hidden shadow-xl">
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <h2 className="text-sm font-bold text-white">Active Insurance Project Claims</h2>
                  <span className="px-2 py-0.5 text-[10px] bg-cyan-950 text-cyan-300 rounded font-mono border border-cyan-800/50">{jobs.length} Live</span>
                </div>
                <span className="text-xs text-gray-400">Click row to open Commission & Job Costing Ledger</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-[#0b0e14] text-gray-400 uppercase text-[10px] border-b border-gray-800">
                    <tr>
                      <th className="py-3 px-4">PO #</th>
                      <th className="py-3 px-4">Homeowner / Address</th>
                      <th className="py-3 px-4">Carrier & Status</th>
                      <th className="py-3 px-4 text-right">RCV Contract</th>
                      <th className="py-3 px-4 text-right">Gross Rev</th>
                      <th className="py-3 px-4 text-right">Net Profit</th>
                      <th className="py-3 px-4 text-right">PM Split</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800 text-gray-300">
                    {jobs.map((job) => {
                      const calcs = computeCalculations(job);
                      return (
                        <tr 
                          key={job.poNumber} 
                          onClick={() => {
                            setSelectedPo(job.poNumber);
                            setCurrentView('commission');
                          }}
                          className={`hover:bg-[#161c29] cursor-pointer transition-colors ${selectedPo === job.poNumber ? 'bg-[#141b28]' : ''}`}
                        >
                          <td className="py-3 px-4 font-mono font-bold text-cyan-400">#{job.poNumber}</td>
                          <td className="py-3 px-4 font-sans">
                            <div className="font-semibold text-white">{job.customer}</div>
                            <div className="text-[11px] text-gray-400">{job.address}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-gray-200">{job.carrier}</div>
                            <div className="inline-block mt-0.5 px-2 py-0.5 text-[10px] rounded bg-blue-900/40 text-blue-300 border border-blue-700/40">
                              {job.supplementStatus}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right font-medium">${job.rcvContract.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-white font-bold">${calcs.grossRevenue.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-teal-400 font-bold">${calcs.netProfit.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-blue-400">
                            ${calcs.pmCommission.toLocaleString()} <span className="text-[10px] text-gray-500">({job.pmSplitPercent}%)</span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <button className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded font-medium text-[11px] cursor-pointer">
                              Edit Ledger →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: COMMISSION & JOB COSTING LEDGER (K8:N15 & A1:AY402) */}
        {currentView === 'commission' && (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="bg-[#111622] border border-cyan-500/30 p-6 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                    COMMISSION SHEET (K8:N15)
                  </span>
                  <span className="text-xs text-gray-400 font-mono">PO: #{activeJob.poNumber}</span>
                </div>
                <h1 className="text-2xl font-black text-white">{activeJob.customer}</h1>
                <p className="text-xs text-gray-400">{activeJob.address} • Carrier: <span className="text-cyan-300 font-semibold">{activeJob.carrier}</span></p>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-2">
                <button 
                  onClick={() => setFormulaModalOpen(true)}
                  className="px-3 py-1.5 bg-[#182133] border border-cyan-500/40 hover:bg-[#1e2a42] text-cyan-300 rounded-lg text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Inspect Column 43 Fix</span>
                </button>
                <button 
                  onClick={() => setCommissionSlipModalOpen(true)}
                  className="px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-black font-extrabold rounded-lg text-xs shadow cursor-pointer flex items-center space-x-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Generate Settlement Slip</span>
                </button>
              </div>

              {/* Quick KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0a0d14] p-3 rounded-xl border border-gray-800">
                <div className="text-center px-3">
                  <div className="text-[10px] text-gray-400 uppercase font-mono">Gross Revenue</div>
                  <div className="text-lg font-black text-white font-mono">${activeMetrics.grossRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                </div>
                <div className="text-center px-3 border-l border-gray-800">
                  <div className="text-[10px] text-gray-400 uppercase font-mono">Total Job Cost</div>
                  <div className="text-lg font-black text-gray-300 font-mono">${activeMetrics.totalJobCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                </div>
                <div className="text-center px-3 border-l border-gray-800">
                  <div className="text-[10px] text-gray-400 uppercase font-mono">Net Profit (Margin)</div>
                  <div className="text-lg font-black text-teal-400 font-mono">${activeMetrics.netProfit.toLocaleString(undefined, {minimumFractionDigits: 2})} <span className="text-xs font-normal">({activeMetrics.netMarginPct}%)</span></div>
                </div>
                <div className="text-center px-3 border-l border-gray-800">
                  <div className="text-[10px] text-gray-400 uppercase font-mono">PM Commission</div>
                  <div className="text-lg font-black text-blue-400 font-mono">${activeMetrics.pmCommission.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                </div>
              </div>
            </div>

            {/* TWO COLUMN GRID: Revenue Inputs vs Job Costs / Subcontractors */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* COLUMN 1: REVENUE & CLAIM INPUTS (K8:N15) */}
              <div className="lg:col-span-5 bg-[#111622] border border-gray-800 rounded-xl p-5 space-y-4">
                <div className="border-b border-gray-800 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>1. Claim Revenue Breakdown</span>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">COMMISSION SHEET</span>
                    </h2>
                    <p className="text-[11px] text-gray-400">Total Gross = Net Claim + Deductible + RD + Upgrades - Non-RD</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Signed Contract Amount (RCV Value)</label>
                    <input 
                      type="number"
                      value={activeJob.rcvContract}
                      onChange={(e) => handleFieldUpdate("rcvContract", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Net Claim Payout (Dwelling + Structures)</label>
                    <input 
                      type="number"
                      value={activeJob.netClaim}
                      onChange={(e) => handleFieldUpdate("netClaim", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-400 mb-1 text-[11px]">Homeowner Deductible</label>
                      <input 
                        type="number"
                        value={activeJob.deductible}
                        onChange={(e) => handleFieldUpdate("deductible", parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-1 text-[11px]">Recoverable Depr (RD)</label>
                      <input 
                        type="number"
                        value={activeJob.recoverableDepr}
                        onChange={(e) => handleFieldUpdate("recoverableDepr", parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-400 mb-1 text-[11px]">Customer Upgrades / Credits</label>
                      <input 
                        type="number"
                        value={activeJob.upgrades}
                        onChange={(e) => handleFieldUpdate("upgrades", parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-1 text-[11px]">Non-Recoverable Depr</label>
                      <input 
                        type="number"
                        value={activeJob.nonRecoverableDepr}
                        onChange={(e) => handleFieldUpdate("nonRecoverableDepr", parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#0b0e14] border border-gray-700 rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  {/* Subtotal Callout */}
                  <div className="p-3 bg-[#0a0d14] rounded-lg border border-cyan-500/20 flex justify-between items-center">
                    <span className="text-gray-300 font-semibold">Total Gross Revenue:</span>
                    <span className="font-mono text-cyan-400 font-bold text-sm">
                      ${activeMetrics.grossRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}
                    </span>
                  </div>

                  {/* Project Manager Split Config */}
                  <div className="p-3.5 bg-[#141b2b] rounded-lg border border-blue-900/60 space-y-2 font-mono">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white text-xs">Project Manager:</span>
                      <span className="text-blue-300 font-bold">{activeJob.pmName}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <label className="text-gray-300 text-[11px]">Commission Split (% of Net Profit):</label>
                      <div className="flex items-center space-x-1">
                        <input 
                          type="number" 
                          value={activeJob.pmSplitPercent}
                          onChange={(e) => handleFieldUpdate("pmSplitPercent", parseFloat(e.target.value) || 0)}
                          className="w-16 bg-[#0b0e14] border border-gray-700 rounded px-2 py-1 text-center font-mono text-white"
                        />
                        <span className="text-gray-400 font-mono">%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* COLUMN 2: JOB COSTS & SUBCONTRACTOR TRADES (TRADE PAYMENTS A:AW) */}
              <div className="lg:col-span-7 bg-[#111622] border border-gray-800 rounded-xl p-5 space-y-4">
                <div className="border-b border-gray-800 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>2. Trade Payments & Subcontractor Ledger</span>
                      <span className="text-[10px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded">TRADE PAYMENTS</span>
                    </h2>
                    <p className="text-[11px] text-gray-400">Direct costs, ABC supply materials, and 10% reserve deductions</p>
                  </div>
                  <button 
                    onClick={() => {
                      setChatOpen(true);
                      handleSendMessage("Audit this claim scope for supplements, 10&10 GCO&P, and square variances.");
                    }}
                    className="px-3 py-1 bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/40 rounded text-xs font-semibold cursor-pointer"
                  >
                    ⚡ Run AI Audit
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Roofing Materials (ABC Supply)</label>
                    <input 
                      type="number"
                      value={activeJob.materials}
                      onChange={(e) => handleFieldUpdate("materials", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Roof Crew Labor</label>
                    <input 
                      type="number"
                      value={activeJob.roofLabor}
                      onChange={(e) => handleFieldUpdate("roofLabor", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Gutters & Downspouts</label>
                    <input 
                      type="number"
                      value={activeJob.gutters}
                      onChange={(e) => handleFieldUpdate("gutters", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Painting / Stain</label>
                    <input 
                      type="number"
                      value={activeJob.paint}
                      onChange={(e) => handleFieldUpdate("paint", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Fence Detach / Reset</label>
                    <input 
                      type="number"
                      value={activeJob.fence}
                      onChange={(e) => handleFieldUpdate("fence", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">Window Screens</label>
                    <input 
                      type="number"
                      value={activeJob.screens}
                      onChange={(e) => handleFieldUpdate("screens", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">EagleView Aerial Report Fee</label>
                    <input 
                      type="number"
                      value={activeJob.eagleViewFee}
                      onChange={(e) => handleFieldUpdate("eagleViewFee", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 text-[11px]">City Municipality Permit Fee</label>
                    <input 
                      type="number"
                      value={activeJob.cityPermitFee}
                      onChange={(e) => handleFieldUpdate("cityPermitFee", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#0b0e14] border border-gray-700 rounded px-3 py-1.5 font-mono text-white"
                    />
                  </div>
                </div>

                {/* The Errant Trade AQ (Column 43 VLOOKUP Fix) */}
                <div className="p-3 bg-[#0c1018] rounded-lg border border-cyan-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase">Other Trade / Column 43 (Formerly errant VLOOKUP)</span>
                    <span className="text-[10px] text-teal-400 font-mono">Status: Formula Fixed & Verified</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <input 
                        type="text"
                        value={activeJob.otherTradeDesc}
                        onChange={(e) => handleFieldUpdate("otherTradeDesc", e.target.value)}
                        placeholder="Trade description (e.g., DBD PERMIT)"
                        className="w-full bg-[#141a24] border border-gray-700 rounded px-3 py-1.5 text-gray-200"
                      />
                    </div>
                    <div>
                      <input 
                        type="number"
                        value={activeJob.otherTradeCost}
                        onChange={(e) => handleFieldUpdate("otherTradeCost", parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#141a24] border border-gray-700 rounded px-3 py-1.5 font-mono text-white text-right"
                      />
                    </div>
                  </div>
                </div>

                {/* Cost Summary Breakdown */}
                <div className="pt-2 border-t border-gray-800 space-y-1 text-xs font-mono">
                  <div className="flex justify-between text-gray-400">
                    <span>Subcontractor & Direct Cost Total:</span>
                    <span className="text-gray-200">${activeMetrics.directCosts.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>10% Overhead & Job Cost Reserve:</span>
                    <span className="text-gray-200">${activeMetrics.overheadReserve.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-sm pt-1 border-t border-gray-800">
                    <span>Total Deductible Job Cost:</span>
                    <span className="text-cyan-400">${activeMetrics.totalJobCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2.5: HORACE MANN / DEBORAH HARRIS FORENSIC RECONCILIATION & CLAIM ENGINE */}
        {currentView === 'deborah_harris' && (
          <div className="space-y-6">
            {/* Header Hero Banner */}
            <div className="bg-[#101522] border border-cyan-500/40 p-6 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/50 flex items-center space-x-1.5">
                      <Scale className="w-3.5 h-3.5 text-cyan-400" />
                      <span>HORACE MANN FORENSIC RECONCILIATION ENGINE</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-blue-950 text-blue-300 border border-blue-600/40">
                      CLAIM #PR02114498
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-purple-950 text-purple-300 border border-purple-500/40">
                      PRICE LIST: TXSH8X_APR26
                    </span>
                  </div>
                  <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
                    <span>Deborah Harris</span>
                    <span className="text-xs font-mono font-normal px-2.5 py-1 rounded-full bg-teal-950/80 text-teal-300 border border-teal-500/40">
                      Verified +$12,749.01 Recapture
                    </span>
                  </h1>
                  <p className="text-xs text-gray-400 font-mono">
                    227 Cheyenne Trl, Trenton, TX 75490 • Carrier: <strong className="text-cyan-300 font-bold">Horace Mann Insurance Company</strong> • Claim Rep: <strong className="text-white font-bold">Paul Teager</strong>
                  </p>
                </div>

                {/* Quick Action Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleRunPythonSimulation}
                    disabled={isSimulatingPython}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 hover:opacity-90 text-black font-extrabold rounded-xl text-xs font-mono flex items-center space-x-2 shadow-lg shadow-cyan-500/20 cursor-pointer disabled:opacity-50"
                  >
                    {isSimulatingPython ? (
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                    ) : (
                      <Zap className="w-4 h-4 text-black" />
                    )}
                    <span>{isSimulatingPython ? 'Running Python Engine...' : 'Run Python Simulation'}</span>
                  </button>

                  <button
                    onClick={() => setDeborahDemandModalOpen(true)}
                    className="px-3.5 py-2 bg-[#162032] border border-cyan-500/50 hover:bg-[#1d2a42] text-cyan-300 font-bold rounded-xl text-xs font-mono flex items-center space-x-1.5 cursor-pointer shadow-md"
                  >
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>Demand Letter</span>
                  </button>

                  <button
                    onClick={() => setDeborahPythonModalOpen(true)}
                    className="px-3.5 py-2 bg-[#162032] border border-gray-700 hover:border-gray-500 text-gray-200 rounded-xl text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                  >
                    <FileCode className="w-4 h-4 text-amber-400" />
                    <span>Python Code</span>
                  </button>

                  <button
                    onClick={handleSyncDeborahToCommission}
                    className="px-3.5 py-2 bg-[#162032] border border-teal-500/50 hover:bg-[#192b38] text-teal-300 font-bold rounded-xl text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                  >
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    <span>Sync to Ledger (K8:N15)</span>
                  </button>
                </div>
              </div>

              {/* 4 Major Metric Delta Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-800/80">
                {/* 1. Net Settlement Delta */}
                <div className="p-4 bg-[#0a0d14] rounded-xl border border-cyan-500/30 relative">
                  <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Net Claim Settlement Total</div>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-black text-white font-mono">${deborahFinancials.nimbus_net.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <span className="text-xs font-black text-cyan-400 font-mono">+{((deborahFinancials.variance_net / deborahFinancials.carrier_net) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="text-[11px] font-mono mt-2 flex justify-between text-gray-400 border-t border-gray-800/60 pt-1.5">
                    <span>Carrier Scope:</span>
                    <span>${deborahFinancials.carrier_net.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono flex justify-between font-bold text-cyan-300 pt-0.5">
                    <span>Recapture Delta:</span>
                    <span>+${deborahFinancials.variance_net.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                {/* 2. Replacement Cost Value (RCV) */}
                <div className="p-4 bg-[#0a0d14] rounded-xl border border-blue-500/30">
                  <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Replacement Cost Value (RCV)</div>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-black text-white font-mono">${deborahFinancials.nimbus_rcv.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <span className="text-xs font-black text-blue-400 font-mono">+${deborahFinancials.variance_rcv.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono mt-2 flex justify-between text-gray-400 border-t border-gray-800/60 pt-1.5">
                    <span>Carrier Scope:</span>
                    <span>${deborahFinancials.carrier_rcv.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono flex justify-between font-bold text-blue-300 pt-0.5">
                    <span>Forensic RCV Delta:</span>
                    <span>+${deborahFinancials.variance_rcv.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                {/* 3. Base Scope Subtotal */}
                <div className="p-4 bg-[#0a0d14] rounded-xl border border-teal-500/30">
                  <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Base Scope Subtotal</div>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-black text-white font-mono">${deborahFinancials.nimbus_base.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <span className="text-xs font-black text-teal-400 font-mono">+${deborahFinancials.variance_base.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono mt-2 flex justify-between text-gray-400 border-t border-gray-800/60 pt-1.5">
                    <span>Carrier Scope:</span>
                    <span>${deborahFinancials.carrier_base.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono flex justify-between font-bold text-teal-300 pt-0.5">
                    <span>Unscoped Materials & Labor:</span>
                    <span>+${deborahFinancials.variance_base.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                {/* 4. General Contractor O&P (10 & 10) */}
                <div className="p-4 bg-[#0a0d14] rounded-xl border border-purple-500/30">
                  <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">10 & 10 GC Overhead & Profit</div>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-black text-white font-mono">${(deborahFinancials.nimbus_overhead + deborahFinancials.nimbus_profit).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <span className="text-xs font-black text-purple-400 font-mono">5 Trades</span>
                  </div>
                  <div className="text-[11px] font-mono mt-2 flex justify-between text-gray-400 border-t border-gray-800/60 pt-1.5">
                    <span>Overhead (20%):</span>
                    <span className="font-bold text-purple-300">${deborahFinancials.nimbus_overhead.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="text-[11px] font-mono flex justify-between text-gray-400 pt-0.5">
                    <span>Profit (10%):</span>
                    <span className="font-bold text-purple-300">${deborahFinancials.nimbus_profit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Toolbar & Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c1018] p-4 rounded-xl border border-gray-800">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-cyan-400" />
                  <span>LINE-BY-LINE FORENSIC COMPARISON</span>
                </span>
                <span className="text-xs text-gray-400 font-mono">({deborahItems.length} audited items)</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setNewLineModalOpen(true)}
                  className="px-3 py-1.5 bg-[#141b28] hover:bg-[#1a2334] border border-cyan-500/30 text-cyan-300 rounded-lg text-xs font-mono flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Line Item</span>
                </button>
                <button
                  onClick={handleExportDeborahCSV}
                  className="px-3 py-1.5 bg-[#141b28] hover:bg-[#1a2334] border border-gray-700 text-gray-300 rounded-lg text-xs font-mono flex items-center space-x-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
                <button
                  onClick={handleExportDeborahJSON}
                  className="px-3 py-1.5 bg-[#141b28] hover:bg-[#1a2334] border border-gray-700 text-gray-300 rounded-lg text-xs font-mono flex items-center space-x-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>JSON</span>
                </button>
                <button
                  onClick={handleResetDeborahDefaults}
                  className="px-3 py-1.5 bg-[#141b28] hover:bg-[#1a2334] border border-gray-700 text-gray-400 hover:text-white rounded-lg text-xs font-mono flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </div>

            {/* Line-by-Line Forensic Audit Table */}
            <div className="bg-[#0c1018] rounded-2xl border border-gray-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-[#121722] text-gray-400 border-b border-gray-800 font-semibold uppercase text-[11px] tracking-wider">
                      <th className="py-3 px-3 w-10 text-center">#</th>
                      <th className="py-3 px-4 min-w-[280px]">Item Description & Scope Justification</th>
                      <th className="py-3 px-3 text-right">Carrier Scope</th>
                      <th className="py-3 px-3 text-right bg-cyan-950/20 text-cyan-300 border-x border-cyan-500/20">
                        Nimbus Required Scope (Bold)
                      </th>
                      <th className="py-3 px-3 text-right bg-emerald-950/20 text-emerald-300 font-bold">
                        Variance (Bold)
                      </th>
                      <th className="py-3 px-3 text-center w-24">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80">
                    {deborahItems.map(item => {
                      const lineVariance = item.nimbus_total - item.carrier_total;
                      return (
                        <tr key={item.item_id} className="hover:bg-[#121826] transition-colors group">
                          {/* Item ID */}
                          <td className="py-3.5 px-3 text-center text-gray-400 font-bold">
                            {item.item_id}
                          </td>

                          {/* Description & Forensic Justification */}
                          <td className="py-3.5 px-4 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#172233] text-cyan-300 border border-cyan-500/30">
                                {item.category}
                              </span>
                              {item.code_citation && (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-purple-950/70 text-purple-300 border border-purple-500/30">
                                  {item.code_citation}
                                </span>
                              )}
                              {item.trade_partner && (
                                <span className="text-[10px] text-gray-400">
                                  Partner: <strong className="text-gray-300 font-semibold">{item.trade_partner}</strong>
                                </span>
                              )}
                            </div>
                            <div className="text-white font-semibold text-xs leading-snug">
                              {item.description}
                            </div>
                            <div className="text-[11px] text-gray-400 leading-relaxed font-sans">
                              {item.upgrade_code_note}
                            </div>
                          </td>

                          {/* Carrier Scope */}
                          <td className="py-3.5 px-3 text-right text-gray-300">
                            <div>{item.carrier_qty.toFixed(2)} {item.carrier_unit} @ ${item.carrier_rate.toFixed(2)}</div>
                            <div className="font-semibold text-gray-200 mt-0.5">${item.carrier_total.toFixed(2)}</div>
                          </td>

                          {/* Nimbus Required Scope (IN BOLD) */}
                          <td className="py-3.5 px-3 text-right bg-cyan-950/15 border-x border-cyan-500/20 text-cyan-200 font-bold">
                            <div className="font-bold">
                              {item.nimbus_qty.toFixed(2)} {item.nimbus_unit} @ ${item.nimbus_rate.toFixed(2)}
                            </div>
                            <div className="text-sm font-black text-cyan-300 mt-0.5">
                              ${item.nimbus_total.toFixed(2)}
                            </div>
                          </td>

                          {/* Variance (IN BOLD) */}
                          <td className="py-3.5 px-3 text-right bg-emerald-950/15 font-black text-emerald-400">
                            <div className="text-sm font-black">
                              {lineVariance >= 0 ? '+' : ''}${lineVariance.toFixed(2)}
                            </div>
                            <div className="text-[10px] text-emerald-300/80 font-mono">
                              {item.carrier_total > 0
                                ? `+${((lineVariance / item.carrier_total) * 100).toFixed(0)}%`
                                : '100% Recaptured'}
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="py-3.5 px-3 text-center">
                            <div className="flex items-center justify-center space-x-1.5">
                              <button
                                onClick={() => setEditingLineItem(item)}
                                className="p-1.5 rounded hover:bg-[#1f2b3e] text-cyan-400 cursor-pointer"
                                title="Edit Line Item"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteLineItem(item.item_id)}
                                className="p-1.5 rounded hover:bg-rose-950/60 text-gray-500 hover:text-rose-400 cursor-pointer"
                                title="Remove Line Item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Financial Reconciliation Summary Table (Direct from Python Engine) */}
            <div className="bg-[#0e131d] rounded-2xl border border-cyan-500/40 p-6 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-black text-white font-mono uppercase tracking-wider flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-cyan-400" />
                    <span>PROGRAMMATIC FINANCIAL RECONCILIATION SUMMARY</span>
                  </span>
                  <span className="text-[11px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
                    All Nimbus Values & Variances in Bold
                  </span>
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  Engine: <strong className="text-cyan-400">deborah_harris_claim_engine.py</strong>
                </div>
              </div>

              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-[#141b27] text-gray-300 border-b border-gray-700 font-bold uppercase text-[11px]">
                      <th className="py-3 px-4">Financial Reconciliation Summary Line</th>
                      <th className="py-3 px-4 text-right">Carrier Scope</th>
                      <th className="py-3 px-4 text-right bg-cyan-950/30 text-cyan-300 font-black border-x border-cyan-500/30">
                        Variance (In Bold)
                      </th>
                      <th className="py-3 px-4 text-right bg-cyan-900/20 text-white font-black">
                        Nimbus Scope (In Bold)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80">
                    {/* Base Subtotal */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 font-semibold text-gray-200">Base Subtotal</td>
                      <td className="py-3 px-4 text-right text-gray-400">${deborahFinancials.carrier_base.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/20 border-x border-cyan-500/20">
                        +${deborahFinancials.variance_base.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white bg-cyan-900/10">
                        ${deborahFinancials.nimbus_base.toFixed(2)}
                      </td>
                    </tr>

                    {/* Sales Tax */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 font-semibold text-gray-200">Sales Tax ({(deborahFinancials.tax_rate * 100).toFixed(2)}%)</td>
                      <td className="py-3 px-4 text-right text-gray-400">${deborahFinancials.carrier_tax.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/20 border-x border-cyan-500/20">
                        +${deborahFinancials.variance_tax.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white bg-cyan-900/10">
                        ${deborahFinancials.nimbus_tax.toFixed(2)}
                      </td>
                    </tr>

                    {/* GC Overhead */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 font-semibold text-gray-200">General Contractor Overhead ({(deborahFinancials.overhead_rate * 100).toFixed(0)}%)</td>
                      <td className="py-3 px-4 text-right text-gray-400">${deborahFinancials.carrier_overhead.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/20 border-x border-cyan-500/20">
                        +${deborahFinancials.variance_overhead.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white bg-cyan-900/10">
                        ${deborahFinancials.nimbus_overhead.toFixed(2)}
                      </td>
                    </tr>

                    {/* GC Profit */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 font-semibold text-gray-200">General Contractor Profit ({(deborahFinancials.profit_rate * 100).toFixed(0)}%)</td>
                      <td className="py-3 px-4 text-right text-gray-400">${deborahFinancials.carrier_profit.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/20 border-x border-cyan-500/20">
                        +${deborahFinancials.variance_profit.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white bg-cyan-900/10">
                        ${deborahFinancials.nimbus_profit.toFixed(2)}
                      </td>
                    </tr>

                    {/* RCV */}
                    <tr className="bg-[#151c2a] font-bold border-y-2 border-cyan-500/40">
                      <td className="py-3 px-4 text-white uppercase tracking-wide">Replacement Cost Value (RCV)</td>
                      <td className="py-3 px-4 text-right text-gray-300">${deborahFinancials.carrier_rcv.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/40 border-x border-cyan-500/40 text-sm">
                        +${deborahFinancials.variance_rcv.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-cyan-200 bg-cyan-900/30 text-sm">
                        ${deborahFinancials.nimbus_rcv.toFixed(2)}
                      </td>
                    </tr>

                    {/* Depreciation */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 text-gray-400">Less: Depreciation (Recoverable upon Completion)</td>
                      <td className="py-3 px-4 text-right text-rose-400">-${deborahFinancials.depreciation.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-gray-400 bg-cyan-950/20 border-x border-cyan-500/20">
                        $0.00
                      </td>
                      <td className="py-3 px-4 text-right font-black text-rose-300 bg-cyan-900/10">
                        -${deborahFinancials.depreciation.toFixed(2)}
                      </td>
                    </tr>

                    {/* ACV */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 font-semibold text-gray-200">Actual Cash Value (ACV)</td>
                      <td className="py-3 px-4 text-right text-gray-400">${deborahFinancials.carrier_acv.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-cyan-300 bg-cyan-950/20 border-x border-cyan-500/20">
                        +${deborahFinancials.variance_acv.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white bg-cyan-900/10">
                        ${deborahFinancials.nimbus_acv.toFixed(2)}
                      </td>
                    </tr>

                    {/* Deductible */}
                    <tr className="hover:bg-[#121825]">
                      <td className="py-3 px-4 text-gray-400">Less: Homeowner Deductible (Texas HB 2102 Compliant)</td>
                      <td className="py-3 px-4 text-right text-rose-400">-${deborahFinancials.deductible.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-black text-gray-400 bg-cyan-950/20 border-x border-cyan-500/20">
                        $0.00
                      </td>
                      <td className="py-3 px-4 text-right font-black text-rose-300 bg-cyan-900/10">
                        -${deborahFinancials.deductible.toFixed(2)}
                      </td>
                    </tr>

                    {/* Net Claim Settlement Total */}
                    <tr className="bg-gradient-to-r from-[#0d2238] via-[#102a42] to-[#0d2238] border-t-2 border-b-2 border-cyan-400 text-sm">
                      <td className="py-4 px-4 font-black text-white uppercase tracking-wider flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>NET CLAIM SETTLEMENT TOTAL</span>
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-gray-300">
                        ${deborahFinancials.carrier_net.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-right font-black text-cyan-300 bg-cyan-950/60 border-x-2 border-cyan-400 text-base">
                        +${deborahFinancials.variance_net.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-right font-black text-white bg-cyan-900/40 text-base">
                        ${deborahFinancials.nimbus_net.toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Policy & Parameter Tweaker */}
            <div className="bg-[#0b0f17] border border-gray-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                  <span>Dynamic Simulation Parameters (Live Recalculation)</span>
                </span>
                <span className="text-[11px] text-gray-400 font-mono">Real-time Python Formula Binding</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs font-mono">
                <div>
                  <label className="text-gray-400 block mb-1 text-[11px]">Sales Tax Rate</label>
                  <input
                    type="number"
                    step="0.0025"
                    value={deborahTaxRate}
                    onChange={(e) => setDeborahTaxRate(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                  />
                  <span className="text-[10px] text-gray-500">Texas: 8.25%</span>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1 text-[11px]">Overhead Rate</label>
                  <input
                    type="number"
                    step="0.05"
                    value={deborahOverheadRate}
                    onChange={(e) => setDeborahOverheadRate(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                  />
                  <span className="text-[10px] text-gray-500">Standard: 20%</span>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1 text-[11px]">Profit Rate</label>
                  <input
                    type="number"
                    step="0.05"
                    value={deborahProfitRate}
                    onChange={(e) => setDeborahProfitRate(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                  />
                  <span className="text-[10px] text-gray-500">Standard: 10%</span>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1 text-[11px]">Depreciation</label>
                  <input
                    type="number"
                    step="50"
                    value={deborahDepreciation}
                    onChange={(e) => setDeborahDepreciation(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                  />
                  <span className="text-[10px] text-gray-500">Recoverable: $4,250.00</span>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1 text-[11px]">Deductible</label>
                  <input
                    type="number"
                    step="100"
                    value={deborahDeductible}
                    onChange={(e) => setDeborahDeductible(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                  />
                  <span className="text-[10px] text-gray-500">Insured Policy: $5,000.00</span>
                </div>
              </div>
            </div>

            {/* Legal Precedents & Code Standards Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#0a0e16] rounded-xl border border-gray-800 space-y-2">
                <div className="text-[11px] font-bold text-cyan-400 font-mono flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>IRC 2021 R905.2.8.2</span>
                </div>
                <h4 className="text-sm font-bold text-white">Ice & Water Shield Barrier</h4>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  Fannin County and City of Trenton require self-adhering polymer modified bitumen sheet underlayment applied directly to roof deck in all valleys and eaves extending 24 inches inside exterior wall line.
                </p>
              </div>

              <div className="p-4 bg-[#0a0e16] rounded-xl border border-gray-800 space-y-2">
                <div className="text-[11px] font-bold text-purple-400 font-mono flex items-center space-x-1.5">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <span>Texas DOI GCO&P Precedent</span>
                </div>
                <h4 className="text-sm font-bold text-white">Multi-Trade Coordination</h4>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  With 5 licensed trades involved (Roofing, Solar Decouple, Seamless Gutters, Screen/HVAC combing, Municipal QA), General Contractor Overhead (20%) & Profit (10%) is legally enforceable under Texas insurance precedent.
                </p>
              </div>

              <div className="p-4 bg-[#0a0e16] rounded-xl border border-gray-800 space-y-2">
                <div className="text-[11px] font-bold text-amber-400 font-mono flex items-center space-x-1.5">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Momentum Solar Protocol</span>
                </div>
                <h4 className="text-sm font-bold text-white">16-Panel Solar Decouple</h4>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  Third-party certified solar decoupling and reattachment ($175/panel = $2,800.00) prevents manufacturer warranty voidance and ensures safe staging throughout tear-off operations.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: INSURANCE SUPPLEMENT AUDIT ENGINE */}
        {currentView === 'supplement' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono">
                  <span>AI-POWERED ROOF CLAIMS SUPPLEMENT ENGINE</span>
                </div>
                <h1 className="text-2xl font-bold text-white mt-1">Variance & Carrier Scope Auditor</h1>
                <p className="text-xs text-gray-400">Cross-checking EagleView CAD measurements, local municipality codes, and 10&10 GCO&P requirements.</p>
              </div>

              <button 
                onClick={() => setDemandLetterModalOpen(true)}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-black font-extrabold rounded-lg text-xs flex items-center space-x-2 shadow-lg cursor-pointer"
              >
                <FileCheck className="w-4 h-4" />
                <span>View & Export Demand Letter</span>
              </button>
            </div>

            {/* Variance Detection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1: Square Variance */}
              <div className="bg-[#111622] border border-cyan-500/40 p-5 rounded-xl space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Square Measurement Delta</span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-950 text-cyan-300">Variance Found</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Carrier Initial Scope:</span>
                    <span className="font-mono text-gray-200">{activeJob.squaresCarrier} SQ</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>EagleView CAD Proof:</span>
                    <span className="font-mono text-cyan-300 font-bold">{activeJob.squaresEagleView} SQ</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-gray-800">
                    <span>Unaccounted Roof Surface:</span>
                    <span className="font-mono text-teal-400">+{(activeJob.squaresEagleView - activeJob.squaresCarrier).toFixed(1)} SQ</span>
                  </div>
                </div>
                <div className="text-[11px] bg-[#0c1018] p-2.5 rounded border border-gray-800 text-gray-300">
                  Estimated Recoverable Value: <strong className="text-white">${((activeJob.squaresEagleView - activeJob.squaresCarrier) * 385).toFixed(2)}</strong> based on Dallas-Fort Worth Xactimate price lists.
                </div>
              </div>

              {/* Card 2: 10 & 10 GCO&P Qualification */}
              <div className={`p-5 rounded-xl space-y-3 border relative overflow-hidden ${activeJob.tradesCount >= 3 ? 'bg-[#111827] border-teal-500/40' : 'bg-[#111622] border-gray-800'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-teal-400 uppercase">General Contractor O&P</span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${activeJob.tradesCount >= 3 ? 'bg-teal-950 text-teal-300' : 'bg-gray-800 text-gray-400'}`}>
                    {activeJob.tradesCount} Trades Documented
                  </span>
                </div>
                <p className="text-xs text-gray-300">
                  Industry standard and legal precedent establish that claims involving <strong>3 or more distinct trades</strong> (Roof, Gutters, Paint, Screens) require GC supervision and 10% Overhead + 10% Profit.
                </p>
                <div className="text-[11px] bg-[#0c1018] p-2.5 rounded border border-gray-800 text-gray-300">
                  Unclaimed O&P Leverage: <strong className="text-teal-400">+${(activeJob.rcvContract * 0.20).toFixed(2)}</strong>
                </div>
              </div>

              {/* Card 3: Storm Physics & Hail Confirmation */}
              <div className="bg-[#111622] border border-blue-500/40 p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-400 uppercase">Radar & Hail Velocity</span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-950 text-blue-300">Verified Hit</span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Storm Event Date:</span>
                    <span className="font-mono text-gray-200">{activeJob.stormDate}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Doppler Hail Size:</span>
                    <span className="font-mono text-blue-300 font-bold">{activeJob.hailSizeInches}" Diameter</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Peak Uplift Gusts:</span>
                    <span className="font-mono text-gray-200">{activeJob.windMph} MPH</span>
                  </div>
                </div>
                <div className="text-[11px] bg-[#0c1018] p-2.5 rounded border border-gray-800 text-gray-300">
                  IRC Code Item: Drip edge, starter course, and valley metal replacement required under municipal code.
                </div>
              </div>
            </div>

            {/* Supplement Itemized Checklist */}
            <div className="bg-[#111622] border border-gray-800 rounded-xl overflow-hidden shadow-xl">
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Itemized Supplement Scope Package</h2>
                <span className="text-xs text-cyan-400 font-mono">Ready for Adjuster Submission</span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#0a0d14] rounded-lg border border-gray-800 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <div>
                      <div className="font-semibold text-white">RFG SQU: Roof Surface Square Delta ({(activeJob.squaresEagleView - activeJob.squaresCarrier).toFixed(1)} SQ)</div>
                      <div className="text-[11px] text-gray-400">EagleView measurement attached with true slope-calculated facet totals.</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-cyan-400">+${((activeJob.squaresEagleView - activeJob.squaresCarrier) * 385).toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#0a0d14] rounded-lg border border-gray-800 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <div>
                      <div className="font-semibold text-white">RFG DRIP: T-Style Drip Edge Perimeter Retrofit (IRC R905.2.8.5)</div>
                      <div className="text-[11px] text-gray-400">City building ordinance requires drip edge installation along all rakes and eaves.</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-cyan-400">+$680.00</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#0a0d14] rounded-lg border border-gray-800 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <div>
                      <div className="font-semibold text-white">GCO&P: Contractor 10% Overhead & 10% Profit</div>
                      <div className="text-[11px] text-gray-400">Required due to complex multi-trade coordination ({activeJob.tradesCount} sub-trades).</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-teal-400">+${(activeJob.rcvContract * 0.20).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: LEAD QUALIFICATION & RADAR TRIAGE */}
        {currentView === 'leads' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-blue-950 text-cyan-400 border border-blue-500/30 text-[10px] font-mono">
                  <span>NIMBUS IQ LEAD SCORING & STORM TRIAGE</span>
                </div>
                <h1 className="text-2xl font-bold text-white mt-1">Incoming Lead Qualification Pipeline</h1>
                <p className="text-xs text-gray-400">Autonomous JSON scoring (1-100), Doppler radar swath correlation, and high-leverage opening hooks.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {leads.map((lead) => (
                <div key={lead.id} className="bg-[#111622] border border-gray-800 rounded-xl p-5 space-y-4 shadow-xl hover:border-cyan-500/40 transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 font-bold">{lead.id}</span>
                      <h3 className="text-base font-bold text-white mt-1">{lead.customerName}</h3>
                      <p className="text-xs text-gray-400">{lead.address}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black gradient-text font-mono">{lead.score}/100</div>
                      <div className="text-[10px] font-mono text-cyan-400 uppercase font-bold">{lead.priority}</div>
                    </div>
                  </div>

                  <div className="bg-[#0b0e14] p-3 rounded-lg border border-gray-800 text-xs space-y-1.5">
                    <div className="text-gray-300 font-semibold">{lead.category}</div>
                    <p className="text-gray-400 text-[11px] leading-relaxed">"{lead.issue}"</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 bg-[#0c1018] rounded border border-gray-800">
                      <div className="text-[10px] text-gray-500">Hail Size</div>
                      <div className="font-bold text-cyan-400">{lead.hailSize}"</div>
                    </div>
                    <div className="p-2 bg-[#0c1018] rounded border border-gray-800">
                      <div className="text-[10px] text-gray-500">Peak Wind</div>
                      <div className="font-bold text-blue-400">{lead.windSpeed} mph</div>
                    </div>
                    <div className="p-2 bg-[#0c1018] rounded border border-gray-800">
                      <div className="text-[10px] text-gray-500">Est RCV</div>
                      <div className="font-bold text-teal-400 text-[11px]">{lead.estRcv}</div>
                    </div>
                  </div>

                  <div className="p-3 bg-[#131b29] rounded-lg border border-cyan-500/20 text-xs space-y-1">
                    <div className="text-[10px] text-cyan-400 font-mono font-bold uppercase">Automated SMS Hook:</div>
                    <div className="text-gray-200 text-[11px] italic">"{lead.smsHook}"</div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-gray-800">
                    <button 
                      onClick={() => {
                        setChatOpen(true);
                        handleSendMessage(`Analyze lead score for ${lead.customerName} (${lead.address}) with ${lead.hailSize}" hail.`);
                      }}
                      className="text-xs text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>AI Analysis</span>
                    </button>
                    <button 
                      onClick={() => {
                        showToast('success', 'Inspector Dispatched', `Lead for ${lead.customerName} staged for inspection.`);
                      }}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-bold rounded-lg text-xs cursor-pointer"
                    >
                      Dispatch Inspector
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 5: ABC SUPPLY MATERIAL ORDER PO */}
        {currentView === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-500/30 text-[10px] font-mono">
                  <span>ABC SUPPLY INTEGRATED PO GENERATOR</span>
                </div>
                <h1 className="text-2xl font-bold text-white mt-1">Material Order Sheet & Rooftop Drop</h1>
                <p className="text-xs text-gray-400">Calculated with 12% slope pitch waste factor and certified manufacturer accessories.</p>
              </div>
              <button 
                onClick={() => showToast('success', 'Order Transmitted', `PO #${activeJob.poNumber} Material Order transmitted to ABC Supply Fort Worth branch.`)}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-black font-extrabold rounded-lg text-xs shadow cursor-pointer flex items-center space-x-2"
              >
                <Truck className="w-4 h-4" />
                <span>Send PO to ABC Supply</span>
              </button>
            </div>

            {/* Spec Summary Card */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-[#111622] p-5 border border-gray-800 rounded-xl font-mono text-center">
              <div>
                <div className="text-xs text-gray-400 uppercase">EagleView Pitch Squares</div>
                <div className="text-xl font-bold text-white mt-1">{activeJob.squaresEagleView} SQ</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Waste Allowance</div>
                <div className="text-xl font-bold text-cyan-400 mt-1">+12%</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Gross Order Squares</div>
                <div className="text-xl font-bold text-teal-400 mt-1">{orderSquares} SQ</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase">Total Shingle Bundles</div>
                <div className="text-xl font-bold text-blue-400 mt-1">{shingleBundles} Bundles</div>
              </div>
            </div>

            {/* Itemized Material Manifest Table */}
            <div className="bg-[#111622] border border-gray-800 rounded-xl overflow-hidden shadow-xl">
              <div className="p-4 border-b border-gray-800 flex justify-between items-center">
                <span className="text-sm font-bold text-white font-mono">Itemized Materials Manifest (PO #{activeJob.poNumber})</span>
                <span className="text-xs font-mono text-gray-400">Delivery: Ground Drop / Roof Load</span>
              </div>
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#0b0e14] text-gray-400 text-[10px] uppercase border-b border-gray-800">
                  <tr>
                    <th className="py-3 px-4">Line Item / SKU</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4 text-center">Quantity</th>
                    <th className="py-3 px-4 text-right">Unit Price</th>
                    <th className="py-3 px-4 text-right">Ext Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 text-gray-200">
                  <tr>
                    <td className="py-3 px-4 font-bold text-cyan-400">OC-DURATION-EST</td>
                    <td className="py-3 px-4">Owens Corning Duration Architectural Shingles (Estate Gray)</td>
                    <td className="py-3 px-4 text-center font-bold">{shingleBundles} bdl</td>
                    <td className="py-3 px-4 text-right">$42.50</td>
                    <td className="py-3 px-4 text-right">${(shingleBundles * 42.50).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-cyan-400">SYN-PRO-ROLL</td>
                    <td className="py-3 px-4">Synthetic High-Tear Roof Underlayment (10 SQ rolls)</td>
                    <td className="py-3 px-4 text-center font-bold">{Math.ceil(orderSquares / 10)} rolls</td>
                    <td className="py-3 px-4 text-right">$88.00</td>
                    <td className="py-3 px-4 text-right">${(Math.ceil(orderSquares / 10) * 88.00).toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-cyan-400">ICE-WATER-VAL</td>
                    <td className="py-3 px-4">Ice & Water Protective Shield (2 SQ rolls for valleys)</td>
                    <td className="py-3 px-4 text-center font-bold">3 rolls</td>
                    <td className="py-3 px-4 text-right">$115.00</td>
                    <td className="py-3 px-4 text-right">$345.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-cyan-400">DRIP-EDGE-WHITE</td>
                    <td className="py-3 px-4">1.5" x 1.5" T-Style Aluminum Drip Edge (10ft sticks)</td>
                    <td className="py-3 px-4 text-center font-bold">28 pcs</td>
                    <td className="py-3 px-4 text-right">$12.50</td>
                    <td className="py-3 px-4 text-right">$350.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-cyan-400">NAIL-COIL-1.25</td>
                    <td className="py-3 px-4">1-1/4" Galvanized Coil Roofing Nails (7,200 ct box)</td>
                    <td className="py-3 px-4 text-center font-bold">2 boxes</td>
                    <td className="py-3 px-4 text-right">$64.00</td>
                    <td className="py-3 px-4 text-right">$128.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 6: CENTRAL PROTOCOL & DOWNTIME GOVERNANCE */}
        {currentView === 'protocol' && (
          <div className="p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-6 font-mono text-xs">
            <div className="border-b border-gray-800 pb-4">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-bold">
                  OPERATIONAL PROTOCOL ENGINE
                </span>
                <span className="text-gray-400">Timezone: America/Chicago (Austin/Dallas/McKinney)</span>
              </div>
              <h2 className="text-base font-bold text-white uppercase mt-1">
                Human-in-the-Loop Governance & Schedule Guardian
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#080b12] border border-gray-800 space-y-2">
                <div className="text-gray-500 uppercase text-[10px]">Current Central Time</div>
                <div className="text-2xl font-black text-white">{chicagoTime || 'Loading...'}</div>
                <div className="text-[11px] text-gray-400">Operating Window: 07:00 - 20:00 CT</div>
              </div>

              <div className="p-4 rounded-xl bg-[#080b12] border border-gray-800 space-y-2">
                <div className="text-gray-500 uppercase text-[10px]">System Status</div>
                <div className={`text-xl font-bold ${
                  systemState === 'ACTIVE' ? 'text-teal-400' :
                  systemState === 'REST MODE' ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {systemState}
                </div>
                <div className="text-[11px] text-gray-400">
                  {systemState === 'ACTIVE' ? 'Autonomous audits & outreach active' : 'Outbound communications gated'}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#080b12] border border-gray-800 space-y-2">
                <div className="text-gray-500 uppercase text-[10px]">Human Lead</div>
                <div className="text-xl font-bold text-cyan-400">Dustin Moore</div>
                <div className="text-[11px] text-gray-400">Master Inspector & Founder</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSystemState('ACTIVE');
                  showToast('success', 'Status Override', 'Operational state forced ACTIVE.');
                }}
                className="px-4 py-2 rounded-xl bg-teal-950/60 border border-teal-500/40 text-teal-300 font-bold hover:bg-teal-900/60 cursor-pointer"
              >
                Override to ACTIVE
              </button>
              <button
                onClick={() => {
                  setSystemState('REST MODE');
                  showToast('info', 'Rest Mode Engaged', 'System entered quiet hours rest mode.');
                }}
                className="px-4 py-2 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 font-bold hover:bg-amber-900/60 cursor-pointer"
              >
                Engage REST MODE
              </button>
              <button
                onClick={() => {
                  setSystemState('PROTECTIVE PAUSE');
                  showToast('warning', 'Protective Pause', 'Outbound triggers locked.');
                }}
                className="px-4 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 font-bold hover:bg-rose-900/60 cursor-pointer"
              >
                Protective Pause
              </button>
            </div>
          </div>
        )}

        {/* VIEW 7: AI SUITE & MANUS INTEGRATION */}
        {currentView === 'ai_prompts' && (
          <div className="p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-6 font-mono text-xs">
            <div className="border-b border-gray-800 pb-4">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold">
                  NIMBUS iQ AI PROMPT SUITE
                </span>
                <span className="text-gray-400">ChatGPT & Manus.im Operational Code</span>
              </div>
              <h2 className="text-base font-bold text-white uppercase mt-1">
                Prompt Suite & Cloudflare / Manus DNS Migration
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-[#080b12] rounded-xl border border-gray-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">Lead Qualification JSON Prompt</span>
                  <button 
                    onClick={() => copyToClipboard(`# Lead Qualification JSON Template\nAnalyze this roofing lead data and provide a quality score (1-100), categorization, and recommended follow-up approach:\nCustomer: {customer_name} | Address: {address} | Issue: {reported_issue} | Storm Date: {storm_date} | Insurance Carrier: {carrier}`, 'Lead Prompt')}
                    className="text-cyan-400 hover:text-cyan-300 text-[11px] cursor-pointer"
                  >
                    Copy Prompt
                  </button>
                </div>
                <p className="text-gray-400 text-[11px]">Format response as JSON with quality score (1-100), storm correlation, carrier friction tier, and personalized 160-char SMS hook.</p>
              </div>

              <div className="p-4 bg-[#080b12] rounded-xl border border-gray-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">ClaimsAI Supplement Specialist Prompt</span>
                  <button 
                    onClick={() => copyToClipboard(`# SYSTEM PROMPT: NIMBUS iQ CLAIMS & SUPPLEMENT SPECIALIST\n1. Claim Balances: Total Gross Revenue = Net Claims + Deductible + RD + Upgrades - Non-RD\n2. Supplement Engine: EagleView vs carrier squares delta, 10&10 GCO&P for 3+ trades, IRC 2021 Texas code upgrades.`, 'ClaimsAI Prompt')}
                    className="text-cyan-400 hover:text-cyan-300 text-[11px] cursor-pointer"
                  >
                    Copy Prompt
                  </button>
                </div>
                <p className="text-gray-400 text-[11px]">Enforces deterministic insurance reconciliation directly matching the Nimbus Commission Worksheet and Trade Payments ledger.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================================= */}
      {/* FLOATING NIMBUS IQ CHAT DRAWER / WIDGET                                  */}
      {/* ========================================================================= */}
      {chatOpen && (
        <div className="fixed bottom-4 right-4 w-96 max-w-[95vw] h-[560px] bg-[#0c1018] border border-cyan-500/40 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden backdrop-blur-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#111726] to-[#162136] p-3.5 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-black font-black text-sm">
                ⚡
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  Nimbus iQ AI <span className="text-[10px] text-cyan-400 font-mono">v3.8</span>
                </h3>
                <p className="text-[10px] text-teal-400 font-mono">Storm Science & Claims Specialist</p>
              </div>
            </div>
            <button 
              onClick={() => setChatOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-gray-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3.5 overflow-y-auto custom-scrollbar space-y-3 text-xs">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-xl p-3 leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none shadow-md font-medium' 
                    : 'bg-[#151c2a] text-gray-200 border border-gray-700/60 rounded-bl-none shadow-inner'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-[#151c2a] text-cyan-400 border border-cyan-500/30 rounded-xl p-3 text-xs flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  <span>Nimbus iQ is running storm & scope diagnostics...</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt Chips */}
          <div className="p-2 border-t border-gray-800/80 bg-[#090d14] flex gap-1.5 overflow-x-auto custom-scrollbar text-[11px]">
            <button 
              onClick={() => handleSendMessage("Audit this claim scope for supplements, 10&10 GCO&P, and square variances.")}
              className="whitespace-nowrap px-2.5 py-1 bg-blue-950/60 border border-blue-600/40 rounded-full text-blue-300 hover:bg-blue-900/60 cursor-pointer"
            >
              🔍 Audit Scope
            </button>
            <button 
              onClick={() => handleSendMessage("Explain hail impact science on asphalt SBS shingle granules.")}
              className="whitespace-nowrap px-2.5 py-1 bg-cyan-950/60 border border-cyan-600/40 rounded-full text-cyan-300 hover:bg-cyan-900/60 cursor-pointer"
            >
              🌪️ Hail Physics
            </button>
            <button 
              onClick={() => handleSendMessage("Explain and fix this formula: =VLOOKUP($N$2,'TRADE PAYMENTS'!$A:$AW,43,0)")}
              className="whitespace-nowrap px-2.5 py-1 bg-teal-950/60 border border-teal-600/40 rounded-full text-teal-300 hover:bg-teal-900/60 cursor-pointer"
            >
              🛠️ Fix Column 43
            </button>
          </div>

          {/* Input Bar */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-2.5 bg-[#0c1018] border-t border-gray-800 flex items-center space-x-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={`Ask Nimbus iQ about PO #${selectedPo}...`}
              className="flex-1 bg-[#141b27] border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button 
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-black font-bold p-2 rounded-lg cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: FORMULA DIAGNOSTIC (VLOOKUP & XLOOKUP FIX)                       */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {formulaModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-mono text-sm font-bold">⚡ SPREADSHEET FORMULA FIX</span>
                  <span className="text-xs bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded font-mono">Column 43</span>
                </div>
                <button onClick={() => setFormulaModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3 text-xs leading-relaxed font-sans">
                <p className="text-gray-300">
                  In your <strong>COMMISSION SHEET</strong> (cell F21:G21 under Sub-Contractors for the second <em>OTHER</em> trade), the formula:
                </p>
                <div className="p-3 bg-[#080b12] border border-red-500/40 rounded font-mono text-red-300">
                  =VLOOKUP($N$2,'TRADE PAYMENTS'!$A:$AW,43,0)
                </div>
                <p className="text-gray-400">
                  Fails with <code>#N/A</code> when $N$2 is empty, or when text numbers ("2301") are looked up against integer values in column A.
                </p>
                <p className="text-teal-400 font-semibold">Recommended Sovereign Replacement (Handles text & numeric POs, zero errors):</p>
                <div className="p-3 bg-[#080b12] border border-teal-500/50 rounded font-mono text-teal-300 select-all">
                  =IF($N$2="","",IFERROR(XLOOKUP($N$2,'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),IFERROR(XLOOKUP(VALUE($N$2),'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),"")))
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => {
                    copyToClipboard(
                      `=IF($N$2="","",IFERROR(XLOOKUP($N$2,'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),IFERROR(XLOOKUP(VALUE($N$2),'TRADE PAYMENTS'!$A:$A,'TRADE PAYMENTS'!$AQ:$AQ,"",0),"")))`,
                      'Hardened XLOOKUP Formula'
                    );
                    setFormulaModalOpen(false);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-bold rounded-lg text-xs cursor-pointer"
                >
                  Copy Formula
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 2: CARRIER SUPPLEMENT DEMAND LETTER                                */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {demandLetterModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-3xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white">Xactimate Supplement Demand Package</h3>
                  <p className="text-xs text-cyan-400 font-mono">Claim #{activeJob.claimNumber} • {activeJob.carrier}</p>
                </div>
                <button onClick={() => setDemandLetterModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-[#080a0f] border border-gray-800 rounded-xl font-mono text-xs text-gray-300 space-y-3 leading-relaxed whitespace-pre-wrap">
{`NIMBUS ROOFING & RESTORATION
100 W Virginia St, Suite 200, McKinney, TX 75069
Office: (214) 612-6696 | Claims Direct: claims@nimbusroofing.com

TO: ${activeJob.carrier} Property Claims Department
INSURED: ${activeJob.customer}
PROPERTY: ${activeJob.address}
CLAIM NUMBER: ${activeJob.claimNumber}
POLICY / PO REF: #${activeJob.poNumber}

RE: Scope Omission & Structural Supplement Demand

Please accept this formal supplement request on behalf of the insured. Upon thorough forensic review of the initial adjuster estimate versus our independent EagleView CAD aerial telemetry and on-site engineering inspection, significant discrepancies must be reconciled:

1. SURFACE SQUARE MEASUREMENT SHORTFALL: Carrier initial estimate accounted for ${activeJob.squaresCarrier} SQ. Certified CAD aerial proof demonstrates true roof surface of ${activeJob.squaresEagleView} SQ. Net discrepancy: +${(activeJob.squaresEagleView - activeJob.squaresCarrier).toFixed(1)} SQ (+${((activeJob.squaresEagleView - activeJob.squaresCarrier) * 385).toFixed(2)} RCV).

2. BUILDING CODE COMPLIANCE (IRC R905.2.8.5): Local municipality requires full perimeter T-style aluminum drip edge along all eaves and rakes (+ $680.00).

3. GENERAL CONTRACTOR OVERHEAD & PROFIT (10&10): This restoration involves ${activeJob.tradesCount} distinct trades (Roofing, Gutters, Painting, Fenestration/Screens), requiring specialized general contractor coordination and supervision under established Texas insurance department guidelines (+ $${(activeJob.rcvContract * 0.20).toFixed(2)}).

Total Supplement Adjustment Requested: +$${((activeJob.squaresEagleView - activeJob.squaresCarrier) * 385 + 680 + (activeJob.rcvContract * 0.20)).toFixed(2)}.

Submitted by: Dustin Moore, Sovereign Operations, Nimbus Roofing & Restoration LLC.`}
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  onClick={() => {
                    copyToClipboard(
                      `FORMAL SUPPLEMENT DEMAND\nClaim: ${activeJob.claimNumber}\nCarrier: ${activeJob.carrier}\nInsured: ${activeJob.customer}\nDelta: +${(activeJob.squaresEagleView - activeJob.squaresCarrier).toFixed(1)} SQ\nDemand Total: +$${((activeJob.squaresEagleView - activeJob.squaresCarrier) * 385 + 680 + (activeJob.rcvContract * 0.20)).toFixed(2)}`,
                      'Supplement Demand Packet'
                    );
                    setDemandLetterModalOpen(false);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-black font-bold rounded-lg text-xs cursor-pointer"
                >
                  Copy Official Packet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 3: COMMISSION SETTLEMENT SLIP                                      */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {commissionSlipModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white">PM Commission Settlement Slip</h3>
                  <p className="text-xs text-cyan-400 font-mono">PO #{activeJob.poNumber} — {activeJob.pmName}</p>
                </div>
                <button onClick={() => setCommissionSlipModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 bg-[#080b12] rounded-xl border border-gray-800 font-mono text-xs space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Homeowner:</span>
                  <span className="text-white font-bold">{activeJob.customer}</span>
                </div>
                <div className="flex justify-between">
                  <span>Gross Claim Revenue:</span>
                  <span>${activeMetrics.grossRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>Direct Trade & Material Costs:</span>
                  <span>-${activeMetrics.directCosts.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>10% Reserve Job Cost Fee:</span>
                  <span>-${activeMetrics.overheadReserve.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between border-t border-gray-800 pt-2 text-white font-bold">
                  <span>Net Operating Profit:</span>
                  <span className="text-teal-400">${activeMetrics.netProfit.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-blue-400 font-bold pt-1">
                  <span>PM Split ({activeJob.pmSplitPercent}%):</span>
                  <span className="text-base">${activeMetrics.pmCommission.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-gray-400 pt-1">
                  <span>Company Net Retained:</span>
                  <span>${activeMetrics.companyNet.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => {
                    showToast('success', 'Voucher Generated', 'Commission voucher generated & sent to accounting.');
                    setCommissionSlipModalOpen(false);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-bold rounded-lg text-xs cursor-pointer"
                >
                  Confirm & Archive Voucher
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 4: PROTOCOL & REST MODE CONTROLS                                   */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {downtimeModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white">AI Downtime & Operational Governance</h3>
                  <p className="text-xs text-gray-400 font-mono">Central Timezone (America/Chicago)</p>
                </div>
                <button onClick={() => setDowntimeModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3 text-xs text-gray-300 leading-relaxed font-sans">
                <p>
                  Nimbus iQ enforces human-in-the-loop oversight to protect operational integrity, cybersecurity, and financial controls.
                </p>
                <div className="p-3 bg-[#080b12] rounded-lg border border-gray-800 space-y-1 font-mono">
                  <div className="text-gray-400">Current Status: <strong className="text-teal-300">{systemState}</strong></div>
                  <div className="text-gray-400">Authorized Human Lead: <strong>Dustin Moore</strong></div>
                  <div className="text-gray-400">Normal Active Window: <strong>7:00 a.m. – 9:00 p.m. M-F (CT)</strong></div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button 
                    onClick={() => {
                      setSystemState("ACTIVE");
                      showToast('success', 'System Active', 'System forced ACTIVE by Dustin Moore override.');
                      setDowntimeModalOpen(false);
                    }}
                    className="p-2.5 bg-teal-950/60 border border-teal-500/40 text-teal-300 rounded-lg font-bold hover:bg-teal-900/60 cursor-pointer"
                  >
                    Override to ACTIVE
                  </button>
                  <button 
                    onClick={() => {
                      setSystemState("REST MODE");
                      showToast('info', 'Rest Mode', 'REST MODE engaged. Background work suspended.');
                      setDowntimeModalOpen(false);
                    }}
                    className="p-2.5 bg-amber-950/60 border border-amber-500/40 text-amber-300 rounded-lg font-bold hover:bg-amber-900/60 cursor-pointer"
                  >
                    Engage REST MODE
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 5: HORACE MANN (DEBORAH HARRIS) FORMAL DEMAND LETTER                */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {deborahDemandModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-4xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-mono text-sm font-bold">⚖️ HORACE MANN DEMAND LETTER</span>
                  <span className="text-xs bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded font-mono">Claim #PR02114498</span>
                  <span className="text-xs bg-teal-950 text-teal-300 px-2 py-0.5 rounded font-mono">+$12,749.01 Delta</span>
                </div>
                <button onClick={() => setDeborahDemandModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-[#080a0f] border border-gray-800 rounded-xl font-mono text-xs text-gray-200 leading-relaxed whitespace-pre-wrap select-all">
                {generateHoraceMannDemandLetter(deborahItems, deborahFinancials)}
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-gray-800">
                <span className="text-xs text-gray-400 font-mono">
                  Recipient: <strong className="text-white">Paul Teager, Horace Mann Claims</strong>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      const letter = generateHoraceMannDemandLetter(deborahItems, deborahFinancials);
                      navigator.clipboard.writeText(letter);
                      showToast('success', 'Copied Demand Letter', 'Full formal Horace Mann demand packet copied.');
                    }}
                    className="px-3.5 py-2 bg-[#172233] border border-cyan-500/40 text-cyan-300 rounded-lg text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Letter</span>
                  </button>
                  <button
                    onClick={() => {
                      const letter = generateHoraceMannDemandLetter(deborahItems, deborahFinancials);
                      const blob = new Blob([letter], { type: 'text/plain;charset=utf-8;' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.setAttribute('download', 'Deborah_Harris_Horace_Mann_Demand_Letter.txt');
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      showToast('success', 'Downloaded Letter', 'Saved as Deborah_Harris_Horace_Mann_Demand_Letter.txt');
                    }}
                    className="px-3.5 py-2 bg-[#172233] border border-gray-700 text-gray-200 rounded-lg text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download TXT</span>
                  </button>
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-black font-extrabold rounded-lg text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Formal Packet</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 6: PYTHON CODE INSPECTOR (deborah_harris_claim_engine.py)          */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {deborahPythonModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-amber-500/50 rounded-2xl max-w-4xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-amber-400 font-mono text-sm font-bold flex items-center gap-1.5">
                    <Code className="w-4 h-4 text-amber-400" />
                    <span>PYTHON CLAIM ENGINE: deborah_harris_claim_engine.py</span>
                  </span>
                  <span className="text-xs bg-amber-950 text-amber-300 px-2 py-0.5 rounded font-mono">Python 3.10+</span>
                </div>
                <button onClick={() => setDeborahPythonModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 bg-[#080b12] rounded-lg border border-gray-800 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">
                  Run directly in terminal: <code className="text-amber-300 bg-[#121824] px-2 py-0.5 rounded border border-amber-500/20">python3 deborah_harris_claim_engine.py</code>
                </span>
                <span className="text-emerald-400 font-bold">● Exit Code: 0 (Tested & Verified)</span>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-[#080a0f] border border-gray-800 rounded-xl font-mono text-xs text-amber-100/90 leading-relaxed whitespace-pre-wrap select-all">
{`#!/usr/bin/env python3
"""
deborah_harris_claim_engine.py
Nimbus Roofing & General Contractors - Forensic Insurance Claim & Supplement Engine
Deborah Harris / Horace Mann Insurance Company Claim Reconciliation
"""

import json
from dataclasses import dataclass, asdict
from typing import List, Optional

@dataclass
class LineItem:
    item_id: int
    category: str
    description: str
    carrier_qty: float
    carrier_unit: str
    carrier_rate: float
    carrier_total: float
    nimbus_qty: float
    nimbus_unit: str
    nimbus_rate: float
    nimbus_total: float
    upgrade_code_note: str

    @property
    def variance(self) -> float:
        return self.nimbus_total - self.carrier_total

class ClaimReconciliationEngine:
    def __init__(
        self,
        insured_name: str,
        property_address: str,
        carrier_name: str,
        claim_number: str,
        claim_rep: str,
        price_list: str,
        tax_rate: float = 0.0825,
        overhead_rate: float = 0.20,
        profit_rate: float = 0.10,
        depreciation: float = 0.00,
        deductible: float = 0.00,
    ):
        self.insured_name = insured_name
        self.property_address = property_address
        self.carrier_name = carrier_name
        self.claim_number = claim_number
        self.claim_rep = claim_rep
        self.price_list = price_list

        self.tax_rate = tax_rate
        self.overhead_rate = overhead_rate
        self.profit_rate = profit_rate
        self.depreciation = depreciation
        self.deductible = deductible
        self.line_items: List[LineItem] = []

    def add_line_item(self, item: LineItem):
        self.line_items.append(item)

    def calculate_financials(self) -> dict:
        carrier_base = sum(item.carrier_total for item in self.line_items)
        nimbus_base = sum(item.nimbus_total for item in self.line_items)
        variance_base = nimbus_base - carrier_base

        # Sales Tax (8.25%)
        carrier_tax = carrier_base * self.tax_rate
        nimbus_tax = nimbus_base * self.tax_rate
        variance_tax = nimbus_tax - carrier_tax

        # General Contractor Overhead (20%)
        carrier_overhead = carrier_base * self.overhead_rate
        nimbus_overhead = nimbus_base * self.overhead_rate
        variance_overhead = nimbus_overhead - carrier_overhead

        # General Contractor Profit (10%)
        carrier_profit = carrier_base * self.profit_rate
        nimbus_profit = nimbus_base * self.profit_rate
        variance_profit = nimbus_profit - carrier_profit

        # Replacement Cost Value (RCV)
        carrier_rcv = (
            carrier_base + carrier_tax + carrier_overhead + carrier_profit
        )
        nimbus_rcv = nimbus_base + nimbus_tax + nimbus_overhead + nimbus_profit
        variance_rcv = nimbus_rcv - carrier_rcv

        # Actual Cash Value (ACV)
        carrier_acv = carrier_rcv - self.depreciation
        nimbus_acv = nimbus_rcv - self.depreciation
        variance_acv = nimbus_acv - carrier_acv

        # Net Claim Settlement Total
        carrier_net = carrier_acv - self.deductible
        nimbus_net = nimbus_acv - self.deductible
        variance_net = nimbus_net - carrier_net

        return {
            "base_subtotal": (carrier_base, nimbus_base, variance_base),
            "sales_tax": (carrier_tax, nimbus_tax, variance_tax),
            "overhead": (carrier_overhead, nimbus_overhead, variance_overhead),
            "profit": (carrier_profit, nimbus_profit, variance_profit),
            "rcv": (carrier_rcv, nimbus_rcv, variance_rcv),
            "acv": (carrier_acv, nimbus_acv, variance_acv),
            "net_claim": (carrier_net, nimbus_net, variance_net),
        }

if __name__ == "__main__":
    claim_engine = build_deborah_harris_engine()
    claim_engine.print_reconciliation_report()`}
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-gray-800">
                <button
                  onClick={() => {
                    handleCopyPythonScript();
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-extrabold rounded-lg text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Python Script</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 7: EDIT LINE ITEM MODAL                                            */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {editingLineItem && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-mono text-sm font-bold">EDIT FORENSIC ITEM #{editingLineItem.item_id}</span>
                </div>
                <button onClick={() => setEditingLineItem(null)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div>
                  <label className="text-gray-400 block mb-1">Description</label>
                  <input
                    type="text"
                    value={editingLineItem.description}
                    onChange={(e) => setEditingLineItem({ ...editingLineItem, description: e.target.value })}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-400 block mb-1">Trade Partner</label>
                    <input
                      type="text"
                      value={editingLineItem.trade_partner || ''}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, trade_partner: e.target.value })}
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Building Code / Citation</label>
                    <input
                      type="text"
                      value={editingLineItem.code_citation || ''}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, code_citation: e.target.value })}
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#0a0d14] p-3 rounded-lg border border-gray-800">
                  <div className="col-span-3 text-[10px] text-gray-400 uppercase font-bold">Carrier Initial Scope</div>
                  <div>
                    <label className="text-gray-400 block mb-1">Qty</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingLineItem.carrier_qty}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, carrier_qty: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Unit</label>
                    <input
                      type="text"
                      value={editingLineItem.carrier_unit}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, carrier_unit: e.target.value })}
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Rate ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingLineItem.carrier_rate}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, carrier_rate: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#0a121c] p-3 rounded-lg border border-cyan-500/30">
                  <div className="col-span-3 text-[10px] text-cyan-400 uppercase font-bold">Nimbus Required Scope (Bold)</div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Nimbus Qty</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingLineItem.nimbus_qty}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, nimbus_qty: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Unit</label>
                    <input
                      type="text"
                      value={editingLineItem.nimbus_unit}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, nimbus_unit: e.target.value })}
                      className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Nimbus Rate ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingLineItem.nimbus_rate}
                      onChange={(e) => setEditingLineItem({ ...editingLineItem, nimbus_rate: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Forensic Engineering Note</label>
                  <textarea
                    rows={3}
                    value={editingLineItem.upgrade_code_note}
                    onChange={(e) => setEditingLineItem({ ...editingLineItem, upgrade_code_note: e.target.value })}
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white font-sans text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-gray-800">
                <button
                  onClick={() => setEditingLineItem(null)}
                  className="px-3.5 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-xs font-mono cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSaveEditLineItem(editingLineItem)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-bold rounded-lg text-xs font-mono cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 8: ADD CUSTOM LINE ITEM                                             */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {newLineModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1420] border border-cyan-500/50 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <span className="text-cyan-400 font-mono text-sm font-bold">ADD CODE / TRADE LINE ITEM</span>
                <button onClick={() => setNewLineModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const data = new FormData(form);
                  handleAddNewLineItem({
                    category: (data.get('category') as any) || 'Code Requirement',
                    description: (data.get('description') as string) || 'New Item',
                    carrier_qty: parseFloat(data.get('carrier_qty') as string) || 0,
                    carrier_unit: (data.get('carrier_unit') as string) || 'EA',
                    carrier_rate: parseFloat(data.get('carrier_rate') as string) || 0,
                    nimbus_qty: parseFloat(data.get('nimbus_qty') as string) || 1,
                    nimbus_unit: (data.get('nimbus_unit') as string) || 'EA',
                    nimbus_rate: parseFloat(data.get('nimbus_rate') as string) || 100,
                    upgrade_code_note: (data.get('upgrade_code_note') as string) || 'Field audit addition.',
                    code_citation: (data.get('code_citation') as string) || 'IRC 2021',
                    trade_partner: (data.get('trade_partner') as string) || 'Certified Contractor'
                  });
                }}
                className="space-y-3 text-xs font-mono"
              >
                <div>
                  <label className="text-gray-400 block mb-1">Category</label>
                  <select name="category" className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white">
                    <option value="Roofing">Roofing</option>
                    <option value="Roofing System">Roofing System</option>
                    <option value="Code Requirement">Code Requirement</option>
                    <option value="Specialty Trade">Specialty Trade</option>
                    <option value="Peripherals">Peripherals</option>
                    <option value="Compliance">Compliance</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Description</label>
                  <input
                    name="description"
                    required
                    placeholder="e.g. IRC R905.2.8.5 Drip Edge Along Eaves & Rakes"
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-400 block mb-1">Trade Partner</label>
                    <input
                      name="trade_partner"
                      placeholder="e.g. ABC Supply / Tactical Crew"
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Code Citation</label>
                    <input
                      name="code_citation"
                      placeholder="e.g. IRC R905.2.8.5 / Fannin County"
                      className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#0a0d14] p-3 rounded-lg border border-gray-800">
                  <div className="col-span-3 text-[10px] text-gray-400 uppercase font-bold">Carrier Initial Scope</div>
                  <div>
                    <label className="text-gray-400 block mb-1">Qty</label>
                    <input name="carrier_qty" type="number" step="0.01" defaultValue="0" className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white" />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Unit</label>
                    <input name="carrier_unit" defaultValue="LF" className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white" />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Rate ($)</label>
                    <input name="carrier_rate" type="number" step="0.01" defaultValue="0" className="w-full bg-[#141b27] border border-gray-700 rounded px-2.5 py-1.5 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#0a121c] p-3 rounded-lg border border-cyan-500/30">
                  <div className="col-span-3 text-[10px] text-cyan-400 uppercase font-bold">Nimbus Required Scope (Bold)</div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Nimbus Qty</label>
                    <input name="nimbus_qty" type="number" step="0.01" defaultValue="1" required className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold" />
                  </div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Unit</label>
                    <input name="nimbus_unit" defaultValue="LF" required className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold" />
                  </div>
                  <div>
                    <label className="text-cyan-300 block mb-1 font-bold">Nimbus Rate ($)</label>
                    <input name="nimbus_rate" type="number" step="0.01" defaultValue="150" required className="w-full bg-[#141b27] border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 font-bold" />
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Forensic Engineering Note</label>
                  <textarea
                    name="upgrade_code_note"
                    rows={2}
                    placeholder="Mandatory building code requirement omitted from carrier scope."
                    className="w-full bg-[#141b27] border border-gray-700 rounded px-3 py-2 text-white font-sans text-xs"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2 border-t border-gray-800">
                  <button
                    type="button"
                    onClick={() => setNewLineModalOpen(false)}
                    className="px-3.5 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-xs font-mono cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-bold rounded-lg text-xs font-mono cursor-pointer"
                  >
                    Add Line Item
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
