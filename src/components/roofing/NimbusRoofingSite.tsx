import React, { useState, useEffect } from "react";
import {
  Phone,
  ShieldCheck,
  Check,
  ArrowRight,
  MapPin,
  FileText,
  Home,
  Award,
  CheckCircle2,
  Clock,
  Camera,
  Receipt,
  Building2,
  Database,
  RefreshCw,
} from "lucide-react";

import heroRoofImg from "../../assets/images/modern_home_dusk_1790296391660.jpg";
import completedRoofImg from "../../assets/images/nimbus_completed_roof_1781030229901.png";
import roofCrewImg from "../../assets/images/nimbus_roof_crew_1781030250059.png";
import droneInspectImg from "../../assets/images/nimbus_drone_inspect_1788270869576.jpg";

interface NimbusRoofingSiteProps {
  onOpenGhostConsole: (tab?: "command" | "claimcore" | "satcalc" | "storm" | "swarm") => void;
}

type CarrierName = "USAA" | "State Farm" | "Farmers" | "Allstate" | "Liberty Mutual" | "Amica";

interface CarrierIntel {
  name: CarrierName;
  tierLabel: string;
  typicalOmissions: string[];
  adjusterProtocol: string;
  avgSupplementRecovery: string;
  depreciationReleaseSla: string;
}

const CARRIER_INTEL_MAP: Record<CarrierName, CarrierIntel> = {
  USAA: {
    name: "USAA",
    tierLabel: "Collin County High-Volume Carrier · EagleView Integrated",
    typicalOmissions: [
      "IRC R905.1.2 Ice & Water Shield in valleys often omitted on initial desk scope",
      "Starter strip course grouped into base shingle waste instead of dedicated line item",
      "Steep-slope labor multiplier (10/12–12/12 pitch) underestimated on two-story elevations",
    ],
    adjusterProtocol:
      "We meet USAA field or Hancock ladder-assist adjusters on-site with pre-marked 10x10 chalk test squares, digital pitch gauge readings, and McKinney IRC code citations.",
    avgSupplementRecovery: "+$7,850 avg code & geometry supplement",
    depreciationReleaseSla: "5–7 business days after City of McKinney Certificate of Completion upload",
  },
  "State Farm": {
    name: "State Farm",
    tierLabel: "Largest McKinney 75071 Policyholder Footprint",
    typicalOmissions: [
      "IRC R905.2.8.5 Drip Edge (2x2 galvanized T-style) frequently excluded from initial ACV estimate",
      "Ridge vent & high-profile hip/ridge cap downgraded to standard 3-tab cut shingles",
      "Gutter & downspout soft-metal hail denting separated from roof trade scope",
    ],
    adjusterProtocol:
      "We document brittle test failures, creasing, and granule loss per slope in CompanyCam and submit a line-by-line Xactimate supplement matched to the current TXDFW8X price list.",
    avgSupplementRecovery: "+$9,420 avg supplement delta",
    depreciationReleaseSla: "7–10 business days upon final invoice + City permit green-tag submission",
  },
  Farmers: {
    name: "Farmers",
    tierLabel: "Strict Valley & Flashing Documentation Carrier",
    typicalOmissions: [
      "Step flashing and counter-flashing marked as 'reuse existing' despite hail/tear-off distortion",
      "Effective waste factor capped at 10% on cut-up McKinney hip roofs requiring 15%–17% waste",
      "Solar panel detach & reset or pergola staining excluded from multi-trade GCO&P calculation",
    ],
    adjusterProtocol:
      "We provide macro photo evidence of existing flashing gauge, valley liner width, and deck substrate condition during tear-off to secure full Xactimate line-item approval.",
    avgSupplementRecovery: "+$8,910 avg supplement delta",
    depreciationReleaseSla: "7–12 business days after COC & itemized QuickBooks final billing",
  },
  Allstate: {
    name: "Allstate",
    tierLabel: "Forensic Evidence & Code Citation Intensive",
    typicalOmissions: [
      "Partial slope repair scopes issued instead of full system replacement on weathered shingles",
      "Omission of mandatory City of McKinney municipal permit fee and mid-roof inspection compliance",
      "Exclusion of General Contractor Overhead & Profit (10% & 10%) on 3+ trade losses",
    ],
    adjusterProtocol:
      "We prepare a complete Haag-standard forensic packet with shingle discontinue/matching verification, IRC R908.3 re-roofing code proof, and physical adjuster reinspection advocacy.",
    avgSupplementRecovery: "+$11,640 avg supplement delta",
    depreciationReleaseSla: "10–14 business days following signed Certificate of Completion",
  },
  "Liberty Mutual": {
    name: "Liberty Mutual",
    tierLabel: "Symbility & Xactimate Dual-Platform Carrier",
    typicalOmissions: [
      "Under-measurement of steep-pitch dormers and two-story high-access roof squares",
      "Omission of synthetic underlayment high-wind fastener pattern (cap nails per IRC R905.2.7)",
      "Window screen and fence hail splatter excluded from initial field inspection",
    ],
    adjusterProtocol:
      "We cross-check Liberty Mutual scopes against EagleView Premium 3D diagrams and submit annotated photo proof of collateral damage across gutters, screens, and cedar fencing.",
    avgSupplementRecovery: "+$8,320 avg supplement delta",
    depreciationReleaseSla: "7–10 business days after McKinney permit sign-off",
  },
  Amica: {
    name: "Amica",
    tierLabel: "Premium Policyholder & Class 4 Impact Upgrade Specialist",
    typicalOmissions: [
      "Class 4 UL 2218 impact-resistant shingle endorsement credits or upgrade deltas overlooked",
      "Custom copper/pre-painted chimney crickets and saddle flashing priced as standard galvanized",
      "Attic intake/exhaust ventilation balancing (IRC R806) omitted on steep-hip replacements",
    ],
    adjusterProtocol:
      "We coordinate directly with Amica desk examiners to verify UL 2218 Class 4 impact ratings (GAF ArmorShield II / OC Duration Storm) so homeowners capture maximum premium discounts.",
    avgSupplementRecovery: "+$9,180 avg supplement delta",
    depreciationReleaseSla: "5–7 business days upon Certificate of Completion delivery",
  },
};

type ClaimStepIndex = 0 | 1 | 2 | 3;

const CLAIM_STEPS = [
  {
    number: "01",
    title: "Document",
    subtitle: "Haag-Certified Inspection & CompanyCam Evidence Packet",
    detail:
      "Within 24 hours of your call, our McKinney project team conducts a comprehensive roof, attic, gutter, and perimeter audit. Every hail bruise, wind-creased tab, soft-metal dent on vents/AC fins, and flashing deficiency is photographed with GPS timestamps in CompanyCam.",
    deliverable: "75+ Timestamped Photos + EagleView 3D Roof Measurement Report",
  },
  {
    number: "02",
    title: "File",
    subtitle: "Storm Date Verification & Xactimate Baseline Scope",
    detail:
      "We anchor your claim to verified NOAA Dual-Pol hail swath radar data for your exact street in McKinney or Collin County. Before the carrier adjuster arrives, we build a complete Xactimate estimate reflecting true local material and labor costs.",
    deliverable: "NOAA Hail Swath Date-of-Loss Report + Line-Item Xactimate Scope",
  },
  {
    number: "03",
    title: "Advocate",
    subtitle: "On-Site Insurance Adjuster Meeting on Your Roof",
    detail:
      "You never face the insurance company alone. We meet your carrier's adjuster at your home, set the ladders, walk every slope together, verify 10x10 test squares, and ensure collateral damage to gutters, screens, and fences is recorded on the spot.",
    deliverable: "Physical On-Roof Adjuster Representation + Scope Alignment",
  },
  {
    number: "04",
    title: "Maximize",
    subtitle: "IRC Code Supplementing & Recoverable Depreciation Release",
    detail:
      "Carriers routinely leave off $6,000–$12,000 in mandatory building code items (drip edge, valley ice & water shield, starter strip, steep labor). Our supplement team submits IRC R905 citations to get them paid, then closes out your City of McKinney permit to release 100% of your held recoverable depreciation.",
    deliverable: "Full Code Supplement Approval + Certificate of Completion Depreciation Release",
  },
];

interface CityServiceData {
  city: string;
  zipCodes: string;
  neighborhoods: string;
  permitRequirement: string;
  recentStormNote: string;
  completedRoofs: number;
}

const SERVICE_AREA_CITIES: CityServiceData[] = [
  {
    city: "McKinney (HQ)",
    zipCodes: "75071 · 75070 · 75069 · 75072",
    neighborhoods: "Trinity Falls (HQ Base), Stonebridge Ranch, Craig Ranch, Tucker Hill, Historic Downtown, Adriatica",
    permitRequirement: "City of McKinney CSS Permit Portal + Mandatory Final Roof Inspection for COC",
    recentStormNote: "1.75\" to 2.50\" hail swath verified across 75071 & 75070 corridors",
    completedRoofs: 412,
  },
  {
    city: "Celina",
    zipCodes: "75009",
    neighborhoods: "Light Farms, Mustang Lakes, Lilyana, Carter Ranch, Green Meadows, Sutton Fields",
    permitRequirement: "City of Celina Residential Re-Roof Permit + IRC 2021 High-Wind Starter & Drip Edge",
    recentStormNote: "Severe 70 MPH straight-line wind & 2.0\" hail across FM 428 & Preston Rd",
    completedRoofs: 118,
  },
  {
    city: "Frisco",
    zipCodes: "75033 · 75034 · 75035 · 75036",
    neighborhoods: "Starwood, Phillips Creek Ranch, Newman Village,Richwoods, Hollyhock, The Trails",
    permitRequirement: "City of Frisco Building Inspections + Mandatory Ice & Water Shield in Valleys",
    recentStormNote: "Repeated 1.75\"+ hail events impacting steep-slope architectural roofs",
    completedRoofs: 194,
  },
  {
    city: "Plano",
    zipCodes: "75023 · 75024 · 75025 · 75074 · 75075 · 75093",
    neighborhoods: "Willow Bend, Deerfield, Kings Ridge, Whiffletree, Lakeside on Preston",
    permitRequirement: "City of Plano Re-Roof Permit + Deck Substrate & Flashing Code Verification",
    recentStormNote: "High concentration of aged 30-year laminated shingles with hail bruising",
    completedRoofs: 165,
  },
  {
    city: "Allen",
    zipCodes: "75002 · 75013",
    neighborhoods: "Twin Creeks, Montgomery Farm, StarCreek, Watters Crossing, Waterford Parks",
    permitRequirement: "City of Allen Residential Roofing Permit + Final Municipal Sign-Off",
    recentStormNote: "2.0\" hail core tracked across Stacy Rd & Exchange Pkwy subdivisions",
    completedRoofs: 142,
  },
  {
    city: "Prosper",
    zipCodes: "75078",
    neighborhoods: "Windsong Ranch, Whitley Place, Star Trail, Gentle Creek, Lakes of La Cima",
    permitRequirement: "Town of Prosper Re-Roof Permit + Strict HOA Class 4 / Architectural Color Match",
    recentStormNote: "High-velocity wind & large hail along US-380 & Frontier Pkwy",
    completedRoofs: 129,
  },
  {
    city: "The Colony",
    zipCodes: "75056",
    neighborhoods: "Austin Ranch, Tribute, Legends, Stewart Peninsula",
    permitRequirement: "City of The Colony Building Permit + High-Wind Lakefront Fastening Spec",
    recentStormNote: "Lake Lewisville wind fetch + 1.75\" hail damage on exposed ridges",
    completedRoofs: 64,
  },
  {
    city: "Little Elm",
    zipCodes: "75068",
    neighborhoods: "Union Park, Paloma Creek, Valencia on the Lake, Frisco Hills",
    permitRequirement: "Town of Little Elm Re-Roof Permit + Final Inspection Release",
    recentStormNote: "US-380 corridor hail swath impacting roof vents, gutters, and cedar fences",
    completedRoofs: 78,
  },
  {
    city: "Carrollton",
    zipCodes: "75006 · 75007 · 75010",
    neighborhoods: "Castle Hills, Indian Creek, Oak Hills, Coyote Ridge",
    permitRequirement: "City of Carrollton Contractor Registration + Re-Roof Inspection",
    recentStormNote: "Hail & wind creasing across Castle Hills and Hebron Pkwy corridors",
    completedRoofs: 71,
  },
  {
    city: "Richardson",
    zipCodes: "75080 · 75081 · 75082",
    neighborhoods: "Canyon Creek, Sherrill Park, Arapaho Heights, Reservation",
    permitRequirement: "City of Richardson Building Inspection + Decking/Flashing Upgrade Check",
    recentStormNote: "Mature tree limb impact & hail granule loss on mid-century & custom homes",
    completedRoofs: 59,
  },
  {
    city: "Denton",
    zipCodes: "76201 · 76205 · 76208 · 76210",
    neighborhoods: "Robson Ranch, Forrestridge, Southridge, Unicorn Lake, Ryan Ranch",
    permitRequirement: "City of Denton Re-Roof Permit + IRC 2021 Energy & Ventilation Compliance",
    recentStormNote: "I-35W /I-35E severe thunderstorm hail cores with widespread soft-metal collateral",
    completedRoofs: 68,
  },
];

export const NimbusRoofingSite: React.FC<NimbusRoofingSiteProps> = ({ onOpenGhostConsole }) => {
  const [selectedCarrier, setSelectedCarrier] = useState<CarrierName>("State Farm");
  const [activeClaimStep, setActiveClaimStep] = useState<ClaimStepIndex>(0);
  const [selectedCityIndex, setSelectedCityIndex] = useState<number>(0);

  // Free 24hr Inspection Form State (Wired to JobNimbus Webhook + BigQuery CRM Backend)
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadAddress, setLeadAddress] = useState("");
  const [leadCarrier, setLeadCarrier] = useState("State Farm");
  const [leadTriage, setLeadTriage] = useState<"FREE_INSPECTION" | "ACTIVE_LEAK" | "SUPPLEMENT_AUDIT">(
    "FREE_INSPECTION"
  );
  const [leadNotes, setLeadNotes] = useState("");
  const [tcpaConsent, setTcpaConsent] = useState(true);
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadReceipt, setLeadReceipt] = useState<{
    request_id: string;
    contact_id: string;
    job_id: string;
    row_id: string;
    workflow_status: string;
    routed_to: string[];
    timestamp: string;
  } | null>(null);

  // Live CRM Ledger Drawer state so user can verify JobNimbus + BigQuery entries
  const [crmLedgerRecords, setCrmLedgerRecords] = useState<any[]>([]);
  const [showWebhookInspector, setShowWebhookInspector] = useState(false);

  const loadCrmLedger = async () => {
    try {
      const res = await fetch("/api/v1/leads/ledger");
      const data = await res.json();
      if (data.records) {
        setCrmLedgerRecords(data.records);
      }
    } catch (_) {
      // ignore
    }
  };

  useEffect(() => {
    loadCrmLedger();
  }, []);

  const handleInspectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);

    if (!tcpaConsent) {
      setLeadError("Please confirm the TCPA & Texas HB 2102 deductible acknowledgment checkbox.");
      return;
    }

    setSubmittingLead(true);
    const payload = {
      signal_class: "01-LEADS" as const,
      triage_category: leadTriage,
      lead: {
        name: leadName.trim(),
        phone: leadPhone.trim(),
        email: leadEmail.trim(),
        address: leadAddress.trim(),
        carrier: leadCarrier,
        notes: leadNotes.trim(),
        tcpa_consent: true as const,
      },
      routing_targets: [
        "email@nimbusroofing.com",
        "dustin@nimbusiq.ai",
        "admin@nimbusroofing.com",
      ],
      tenant_id: "nimbus_roofing" as const,
      timestamp: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/v1/leads/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setLeadError(
          data.errors?.join(" · ") || "Please enter a valid name, phone, email, and property address."
        );
      } else {
        setLeadReceipt({
          request_id: data.request_id,
          contact_id: data.data.jobnimbus_sync.contact_id,
          job_id: data.data.jobnimbus_sync.job_id,
          row_id: data.data.bigquery_audit.row_id,
          workflow_status: data.data.jobnimbus_sync.workflow_status,
          routed_to: data.data.routed_to,
          timestamp: data.timestamp,
        });
        setLeadName("");
        setLeadPhone("");
        setLeadEmail("");
        setLeadAddress("");
        setLeadNotes("");
        loadCrmLedger();
      }
    } catch (_) {
      setLeadError("Network error while connecting to JobNimbus & BigQuery relay.");
    } finally {
      setSubmittingLead(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeCarrierIntel = CARRIER_INTEL_MAP[selectedCarrier];
  const activeCity = SERVICE_AREA_CITIES[selectedCityIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-600 selection:text-white">
      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800/90">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Nimbus Roofing
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#services"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#insurance"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Insurance Claims
            </a>
            <a
              href="#how-it-works"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#why-nimbus"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Why Nimbus
            </a>
            <a
              href="#service-area"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Service Area
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection("inspection-form-card")}
              className="px-4 py-2 text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Schedule Free Inspection
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION: 2-Column Split + Full-Width Above-The-Fold Trust Bar */}
      <section id="top" className="relative border-b border-slate-800/80 pt-10 pb-16 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Column: Core Proposition, Credentials, & Architectural Visual */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-400 tracking-wide">
                  <span>McKinney, TX Headquarters (75071)</span>
                  <span aria-hidden="true">·</span>
                  <span>$3.9M/yr Local Operator</span>
                  <span aria-hidden="true">·</span>
                  <span>Trinity Falls Base</span>
                </div>

                {/* Hero Display Headline */}
                <h1
                  className="font-extrabold tracking-tight text-white leading-[1.08]"
                  style={{
                    fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
                    textWrap: "balance",
                  }}
                >
                  McKinney&apos;s Storm Damage Experts. We Fight Your Insurance, So You Don&apos;t Have To.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  We aren&apos;t out-of-town storm chasers in a rented pickup truck. Nimbus Roofing is a permanent{" "}
                  <strong className="text-white">$3.9M/yr McKinney general contractor</strong> anchored in Trinity Falls. We install complete{" "}
                  <strong className="text-white">GAF Timberline HDZ &amp; Owens Corning Duration</strong> roofing systems, write line-item{" "}
                  <strong className="text-white">Xactimate supplements</strong>, meet your adjuster on the roof, and close out your City of McKinney permit so your carrier releases every dollar owed.
                </p>

                {/* Primary CTA + Direct Local Phone */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection("inspection-form-card")}
                    className="px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Book Free 24hr Storm Inspection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="tel:+12146126696"
                    className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>(214) 612-6696</span>
                  </a>
                </div>
              </div>

              {/* Architectural Roof System Showcase Frame with Scrim & Fallback */}
              <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[250px] flex-1">
                <img
                  src={heroRoofImg}
                  alt="Completed GAF Timberline HDZ and Owens Corning Duration architectural shingle roof in McKinney Trinity Falls TX 75071"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover min-h-[250px]"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent flex flex-col justify-end p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-amber-400">
                        TRINITY FALLS &amp; STONEBRIDGE RANCH · MCKINNEY, TX 75071
                      </p>
                      <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                        Full IRC Code-Compliant Class 3 &amp; Class 4 Impact-Resistant Roof Systems
                      </p>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <p className="text-xs text-slate-300">Avg Supplement Recapture</p>
                      <p className="text-base font-bold text-emerald-400">+$8,400 – $14,200 / Claim</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Free 24hr Inspection Form Wired to JobNimbus Webhook + BigQuery CRM */}
            <div
              id="inspection-form-card"
              className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-4">
                  <div className="flex items-center justify-between text-xs font-mono text-sky-400">
                    <span>FREE 24-HOUR ROOF &amp; CLAIM AUDIT</span>
                    <span>NO OBLIGATION</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">
                    Request Your Free McKinney Storm Inspection
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Includes Haag-certified roof walk, CompanyCam photo report, and Xactimate insurance scope review.
                  </p>
                </div>

                {/* Interactive Priority Selector Buttons */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Select Inspection Priority:
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
                    {(
                      [
                        { id: "FREE_INSPECTION", label: "Free 24hr Inspection" },
                        { id: "SUPPLEMENT_AUDIT", label: "Claim / Xactimate" },
                        { id: "ACTIVE_LEAK", label: "Active Leak" },
                      ] as const
                    ).map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => {
                          setLeadTriage(btn.id);
                          setLeadReceipt(null);
                        }}
                        className={`py-2 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 truncate ${
                          leadTriage === btn.id
                            ? "bg-sky-600 text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {leadReceipt ? (
                  <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Inspection Dispatched to McKinney Field Team</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Your inspection request has been logged into our{" "}
                      <strong className="text-white">JobNimbus CRM</strong> and{" "}
                      <strong className="text-white">BigQuery</strong> dispatch queue. Dustin Moore&apos;s team will reach out shortly to confirm your time window.
                    </p>
                    <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono space-y-1.5 text-[11px] tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-slate-400">JobNimbus Contact ID:</span>
                        <span className="text-sky-400 font-bold">{leadReceipt.contact_id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">JobNimbus Job Ticket:</span>
                        <span className="text-white font-bold">{leadReceipt.job_id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">BigQuery CRM Row:</span>
                        <span className="text-emerald-400">{leadReceipt.row_id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Workflow Stage:</span>
                        <span className="text-amber-400">{leadReceipt.workflow_status}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLeadReceipt(null)}
                      className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg transition-colors"
                    >
                      Submit Another Property Address
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInspectionSubmit} className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1">
                        Homeowner Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Brandon & Sarah Miller"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-slate-300 block mb-1">
                          Mobile Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="(214) 555-0199"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-300 block mb-1">
                          Insurance Carrier
                        </label>
                        <select
                          value={leadCarrier}
                          onChange={(e) => setLeadCarrier(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                        >
                          <option value="State Farm">State Farm</option>
                          <option value="USAA">USAA</option>
                          <option value="Farmers">Farmers</option>
                          <option value="Allstate">Allstate</option>
                          <option value="Liberty Mutual">Liberty Mutual</option>
                          <option value="Amica">Amica</option>
                          <option value="Other / Retail Cash">Other / Retail Quote</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-slate-300 block mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-300 block mb-1">
                          Street Address &amp; ZIP *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="1204 Trinity Falls Pkwy, 75071"
                          value={leadAddress}
                          onChange={(e) => setLeadAddress(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1">
                        Storm Damage / Claim Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Tell us about hail date, adjuster visit, or gutters/fence damage..."
                        value={leadNotes}
                        onChange={(e) => setLeadNotes(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-[11px] text-slate-400 leading-snug cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={tcpaConsent}
                        onChange={(e) => setTcpaConsent(e.target.checked)}
                        required
                        className="mt-0.5 rounded border-slate-700 text-sky-600"
                      />
                      <span>
                        I consent to receive inspection scheduling updates via call/SMS from Nimbus Roofing. Per Texas HB 2102, homeowners are responsible for applicable insurance policy deductibles.
                      </span>
                    </label>

                    {leadError && (
                      <div className="bg-red-950/60 border border-red-800 rounded-lg p-2.5 text-xs text-red-300">
                        {leadError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submittingLead}
                      className="w-full py-3.5 px-5 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>
                        {submittingLead
                          ? "Syncing to JobNimbus & BigQuery..."
                          : "Schedule My Free 24hr Inspection"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>JobNimbus Webhook + BigQuery Live</span>
                <button
                  type="button"
                  onClick={() => setShowWebhookInspector((prev) => !prev)}
                  className="text-sky-400 hover:underline font-semibold"
                >
                  {showWebhookInspector ? "Hide CRM Stream" : "Inspect CRM Webhook"}
                </button>
              </div>
            </div>
          </div>

          {/* ABOVE-THE-FOLD TRUST & CREDENTIALS STRIP (4-Column Full-Width Row) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-mono text-amber-400">MANUFACTURER TIER</p>
              <p className="text-lg font-bold text-white mt-1">
                GAF Master Elite &amp; OC Preferred
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Top 2% of roofing contractors nationwide—eligible for Golden Pledge &amp; System Plus warranties.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-mono text-sky-400">TEXAS TRADE AUTHORITY</p>
              <p className="text-lg font-bold text-white mt-1">
                NTRCA Member · 6+ Years
              </p>
              <p className="text-xs text-slate-400 mt-1">
                North Texas Roofing Contractors Association vetted operator with 10+ years in Collin County.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-mono text-emerald-400">LOCAL SCALE &amp; PERMANENCE</p>
              <p className="text-lg font-bold font-mono tabular-nums text-white mt-1">
                $3.9M/yr Local Operator
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Headquartered in Trinity Falls (75071). Fully insured, QuickBooks transparent billing, zero storm-chaser games.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-mono text-amber-400">VERIFIED HOMEOWNER TRUST</p>
              <p className="text-lg font-bold font-mono tabular-nums text-white mt-1">
                4.9★ Rating · 500+ Reviews
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Real references across Stonebridge Ranch, Trinity Falls, Craig Ranch, Frisco, and Prosper.
              </p>
            </div>
          </div>

          {/* Optional Live JobNimbus + BigQuery Webhook Drawer */}
          {showWebhookInspector && (
            <div className="bg-slate-900 border border-sky-500/40 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">
                    JobNimbus Webhook + BigQuery CRM Backend Live Stream (`/api/v1/leads/intake`)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Every submission above is validated via Zod (`LeadIntakeSchema`), assigned a JobNimbus Contact &amp; Job ID, written to SQLite + BigQuery (`nimbus_iq_ai.crm_warehouse.leads_intake_2026`), and relayed to `email@nimbusroofing.com` &amp; `dustin@nimbusiq.ai`.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadCrmLedger}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-sky-400 rounded-lg flex items-center gap-1.5 self-start whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Stream</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 px-3">JobNimbus Contact</th>
                      <th className="py-2 px-3">Job Ticket</th>
                      <th className="py-2 px-3">Homeowner</th>
                      <th className="py-2 px-3">Property Address</th>
                      <th className="py-2 px-3">Carrier</th>
                      <th className="py-2 px-3">BigQuery Row</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {crmLedgerRecords.slice(0, 5).map((r) => (
                      <tr key={r.request_id}>
                        <td className="py-2.5 px-3 text-sky-400 font-bold">{r.jobnimbus_sync?.contact_id}</td>
                        <td className="py-2.5 px-3 text-white">{r.jobnimbus_sync?.job_id}</td>
                        <td className="py-2.5 px-3 font-sans text-slate-200">{r.lead?.name}</td>
                        <td className="py-2.5 px-3 font-sans text-slate-400">{r.lead?.address}</td>
                        <td className="py-2.5 px-3 font-sans text-amber-400">{r.lead?.carrier || "State Farm"}</td>
                        <td className="py-2.5 px-3 text-emerald-400">{r.bigquery_audit?.row_id}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 1: SERVICES — ROOFING ONLY (5 Core Capabilities in Asymmetric Bento Grid) */}
      <section id="services" className="py-20 border-b border-slate-800/80">
        <div className="max-w-[1320px] mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <span>Roofing &amp; Exterior Restoration Only</span>
              <span aria-hidden="true">·</span>
              <span>IRC 2021 / 2024 Code Compliant</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
              style={{ textWrap: "balance" }}
            >
              Built to Beat Texas Hail. Scoped to Beat Carrier Underpayments.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              We don&apos;t install builder-grade shortcuts. Every Nimbus roof is a complete engineered weather barrier backed by forensic Xactimate documentation and full municipal closeout.
            </p>
          </div>

          {/* Asymmetric Bento Grid: 2 Top Marquee Cards + 3 Bottom Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 01. Storm Roof Replacement (Marquee col-span-7) */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-sky-400">
                  <span>01. COMPLETE ENGINEERED ROOF SYSTEM</span>
                  <span>130 MPH WIND · UL 2218 CLASS 3 &amp; 4</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  01. Storm Roof Replacement
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We install the complete <strong className="text-white">GAF Timberline HDZ</strong> and{" "}
                  <strong className="text-white">Owens Corning Duration</strong> architectural &amp; impact-resistant systems—never mixing off-brand components over old felt.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-200">
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">Timberline HDZ / OC Duration Shingles</p>
                    <p className="text-slate-400 mt-1">
                      LayerLock &amp; SureNail fabric strip technology rated up to 130 MPH winds, plus Class 4 UL 2218 impact upgrades that cut Texas insurance premiums.
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">Breathable Synthetic Felt + Ice &amp; Water</p>
                    <p className="text-slate-400 mt-1">
                      Full-deck tear-off to bare OSB, high-traction synthetic underlayment, and self-adhering Ice &amp; Water membrane (<code className="text-sky-400">IRC R905.1.2</code>) in all valleys &amp; penetrations.
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">2x2 Galvanized Drip Edge &amp; Starter Strip</p>
                    <p className="text-slate-400 mt-1">
                      Factory adhesive starter course along all eaves/rakes (<code className="text-sky-400">IRC R905.2.7</code>) and heavy-gauge T-style metal drip edge (<code className="text-sky-400">IRC R905.2.8.5</code>).
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">High-Profile Ridge Cap &amp; Cobra Ventilation</p>
                    <p className="text-slate-400 mt-1">
                      Z-Ridge / Seal-A-Ridge high-profile hip &amp; ridge armor paired with balanced intake/exhaust attic ventilation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs">
                <span className="text-slate-400 font-mono">
                  1-Day Installation · Triple Magnet Yard Sweep · CompanyCam Deck Photos
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection("inspection-form-card")}
                  className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Inspect My Roof System</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 02. Insurance Claims & Supplementing (Marquee col-span-5 — Money Skill) */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                  <span>02. OUR CORE ADVOCACY SKILL</span>
                  <span>XACTIMATE TXDFW8X</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  02. Insurance Claims &amp; Supplementing
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Initial insurance adjuster estimates in McKinney routinely under-scope roofs by{" "}
                  <strong className="text-white">25% to 40%</strong>. This is where Nimbus wins for homeowners.
                </p>

                <div className="space-y-2.5 pt-1 text-xs">
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">Forensic Xactimate Line-Item Auditing</p>
                    <p className="text-slate-400 mt-1">
                      We audit your carrier&apos;s paper scope line-by-line against EagleView 3D aerial geometry and McKinney IRC building codes to capture omitted drip edge, valley membrane, steep charges, and waste factor shortfalls.
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">RCV vs. ACV &amp; Recoverable Depreciation</p>
                    <p className="text-slate-400 mt-1">
                      We make sure your carrier pays full Replacement Cost Value (RCV)—not a lowball Actual Cash Value (ACV) payout—and we handle the entire depreciation release paperwork.
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
                    <p className="font-bold text-white">On-Site Physical Adjuster Meetings</p>
                    <p className="text-slate-400 mt-1">
                      Our project manager meets your USAA, State Farm, Farmers, or Allstate adjuster on your roof so no hail hit or collateral trade is ignored.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                <span className="font-mono text-emerald-400 font-bold tabular-nums">
                  Avg Supplement Delta: +$8,400 to +$14,200
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection("insurance")}
                  className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>See Carrier Playbook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 03. Seamless Gutters (col-span-4) */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-xs font-mono text-sky-400">03. WATER DRAINAGE &amp; FASCIA</p>
                <h3 className="text-xl font-bold text-white">03. Seamless Gutters</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Custom on-site mobile extrusion of heavy-gauge <code className="text-slate-200">.032</code>{" "}
                  <strong className="text-white">5-inch and 6-inch seamless K-style aluminum gutters</strong> and oversized <code className="text-slate-200">3x4</code> downspouts engineered for North Texas cloudbursts.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
                  <li>· Hidden screw hangers spaced every 24 inches into fascia rafters</li>
                  <li>· 30+ baked-enamel colors matched to McKinney HOA palettes</li>
                  <li>· Stainless micro-mesh leaf &amp; oak-tassel gutter guards</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-slate-400">
                Installed Post-Roof Tear-Off to Prevent Ladder Dents
              </div>
            </div>

            {/* 04. Fence Staining / Exterior (col-span-4) */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-xs font-mono text-sky-400">04. MULTI-TRADE EXTERIOR RESTORATION</p>
                <h3 className="text-xl font-bold text-white">
                  04. Fence Staining &amp; Exterior
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Hail storms strip stain off cedar fences, shred solar window screens, and pit exterior trim. We restore your entire property envelope so you don&apos;t juggle four contractors.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
                  <li>· Power washing &amp; deep-penetrating oil stain for Western Red Cedar fences</li>
                  <li>· Custom solar &amp; standard window screen re-fabrication</li>
                  <li>· Exterior fascia, soffit, garage door, and pergola painting</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-amber-400">
                3+ Trades Qualify Claim for GC 10% &amp; 10% O&amp;P
              </div>
            </div>

            {/* 05. Permit + Certificate of Completion Recovery (col-span-4) */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-xs font-mono text-emerald-400">05. DEPRECIATION RELEASE CLOSEOUT</p>
                <h3 className="text-xl font-bold text-white">
                  05. Permit + Certificate of Completion Recovery
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Insurance carriers hold back thousands in recoverable depreciation until your city permit is closed. We manage the entire{" "}
                  <strong className="text-white">City of McKinney permit &amp; final inspection</strong> process from day one.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
                  <li>· Official City of McKinney CSS permit registration &amp; posting</li>
                  <li>· Municipal inspector closeout verification &amp; green-tag archival</li>
                  <li>· Same-day Certificate of Completion (COC) dispatch to release Check #2</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-emerald-400">
                100% Municipal Code Closeout Guarantee
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSURANCE CLAIMS & RECOVERABLE DEPRECIATION SECTION */}
      <section id="insurance" className="py-20 bg-slate-900/40 border-b border-slate-800/80">
        <div className="max-w-[1320px] mx-auto px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <span>Collin County Carrier Playbook</span>
                <span aria-hidden="true">·</span>
                <span>Document · File · Advocate · Maximize</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ textWrap: "balance" }}
              >
                We Speak Xactimate With Every Major Insurance Carrier.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Select your insurance carrier below to see how we audit their initial scope and recover omitted building code items across McKinney and North Texas:
              </p>
            </div>

            {/* Interactive Carrier Selector Buttons */}
            <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 self-start">
              {(["USAA", "State Farm", "Farmers", "Allstate", "Liberty Mutual", "Amica"] as CarrierName[]).map(
                (carrier) => (
                  <button
                    key={carrier}
                    type="button"
                    onClick={() => setSelectedCarrier(carrier)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      selectedCarrier === carrier
                        ? "bg-sky-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {carrier}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Selected Carrier Intelligence Panel + Explicit Depreciation Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Carrier Field Intelligence Card (col-span-7) */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-mono text-sky-400">{activeCarrierIntel.tierLabel}</p>
                  <h3 className="text-2xl font-bold text-white mt-0.5">
                    {activeCarrierIntel.name} Claim &amp; Supplement Playbook
                  </h3>
                </div>
                <span className="text-sm font-mono font-bold text-emerald-400 tabular-nums">
                  {activeCarrierIntel.avgSupplementRecovery}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Common Initial Scope Omissions We Catch on {activeCarrierIntel.name} Claims:
                </p>
                <div className="space-y-2">
                  {activeCarrierIntel.typicalOmissions.map((omission, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                    >
                      <span className="font-mono font-bold text-amber-400 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{omission}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2 text-xs">
                <p className="font-bold text-white">
                  How Nimbus Handles Your {activeCarrierIntel.name} Adjuster Meeting:
                </p>
                <p className="text-slate-300 leading-relaxed">{activeCarrierIntel.adjusterProtocol}</p>
                <p className="text-sky-400 font-mono pt-1">
                  Depreciation Check Release Window: {activeCarrierIntel.depreciationReleaseSla}
                </p>
              </div>
            </div>

            {/* Explicit Recoverable Depreciation & RCV vs. ACV Callout (col-span-5) */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-4">
                  <p className="text-xs font-mono text-amber-400">
                    EXPLICIT DEPRECIATION &amp; RCV CALLOUT
                  </p>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Don&apos;t Leave Your Recoverable Depreciation on the Table.
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Most homeowners get confused by two checks from their insurance carrier. Here is the exact math on a typical McKinney storm replacement:
                  </p>
                </div>

                {/* Tabular Math Breakdown */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs font-mono tabular-nums">
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                    <span className="text-slate-300">Initial Carrier RCV Scope:</span>
                    <span className="text-white font-bold">$26,400.00</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                    <span className="text-slate-400">Less Policy Deductible (TX HB 2102):</span>
                    <span className="text-slate-300">-$3,200.00</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                    <span className="text-slate-400">Less Held Depreciation (Withheld):</span>
                    <span className="text-amber-400">-$7,450.00</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                    <span className="text-sky-400 font-bold">Check #1 (Initial ACV Payment):</span>
                    <span className="text-sky-400 font-bold">$15,750.00</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/80">
                    <span className="text-emerald-400 font-bold">
                      + Nimbus IRC Code Supplements:
                    </span>
                    <span className="text-emerald-400 font-bold">+$8,620.00</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-white font-bold">
                      Check #2 (Depreciation + Supplements):
                    </span>
                    <span className="text-emerald-400 font-bold text-sm">$16,070.00</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-white">How we unlock Check #2:</strong> As soon as your roof passes its City of McKinney final inspection, we submit the signed Certificate of Completion (COC), permit green-tag, and itemized QuickBooks invoice directly to your desk adjuster so your held depreciation + code supplements are released immediately.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-[11px] text-slate-400 leading-snug">
                <strong className="text-slate-200">TX HB 2102 &amp; Ch. 4102 Notice:</strong> Under Texas law (HB 2102), policyholders are required to pay their policy deductible; contractors may not waive or absorb deductibles. Nimbus Roofing provides factual construction scopes, IRC code verification, and Xactimate pricing as your General Contractor.
              </div>
            </div>
          </div>

          {/* Dynamic 4-Step Insurance Claim Process: Document / File / Advocate / Maximize */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <p className="text-xs font-mono text-sky-400">DYNAMIC 4-STEP CLAIM ADVOCACY</p>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  Document · File · Advocate · Maximize
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
                {CLAIM_STEPS.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => setActiveClaimStep(idx as ClaimStepIndex)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      activeClaimStep === idx
                        ? "bg-sky-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {s.number}. {s.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {CLAIM_STEPS.map((step, idx) => {
                const isActive = activeClaimStep === idx;
                return (
                  <div
                    key={step.number}
                    onClick={() => setActiveClaimStep(idx as ClaimStepIndex)}
                    className={`rounded-xl p-5 border transition-colors cursor-pointer flex flex-col justify-between space-y-4 ${
                      isActive
                        ? "bg-slate-950 border-sky-500/60"
                        : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className={isActive ? "text-sky-400 font-bold" : "text-slate-500"}>
                          STEP {step.number}
                        </span>
                        {isActive && <span className="text-amber-400">Selected</span>}
                      </div>
                      <h4 className="text-lg font-bold text-white">{step.title}</h4>
                      <p className="text-xs font-semibold text-slate-300">{step.subtitle}</p>
                      <p className="text-xs text-slate-400 leading-relaxed pt-1">{step.detail}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400">
                      Output: {step.deliverable}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS (4-Step Homeowner Workflow) */}
      <section id="how-it-works" className="py-20 border-b border-slate-800/80">
        <div className="max-w-[1320px] mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <span>Zero-Headache Process</span>
              <span aria-hidden="true">·</span>
              <span>From First Knock to Final City Green-Tag</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
              style={{ textWrap: "balance" }}
            >
              How It Works: 4 Clear Steps From Storm Inspection to Warranty.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono text-sky-400 font-bold">STEP 01 · WITHIN 24 HOURS</p>
                <h3 className="text-xl font-bold text-white">01. Free 24hr Inspection</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We inspect your shingles, ridge caps, valleys, flashings, gutters, window screens, and attic decking within 24 hours. If your roof doesn&apos;t have legitimate storm damage, we tell you honestly so you don&apos;t file an unnecessary claim.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-slate-400">
                Haag-Certified Hail &amp; Wind Assessment
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono text-sky-400 font-bold">STEP 02 · FORENSIC SCOPE</p>
                <h3 className="text-xl font-bold text-white">
                  02. Detailed Report + Xactimate Estimate
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  You receive a shareable CompanyCam photo gallery and an itemized Xactimate estimate citing exact McKinney IRC building codes (`R905.2.8.5` Drip Edge, `R905.1.2` Valley Ice &amp; Water Shield, `R905.2.7` High-Wind Starter).
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-slate-400">
                CompanyCam Link + EagleView 3D Report
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono text-amber-400 font-bold">STEP 03 · ADJUSTER ADVOCACY</p>
                <h3 className="text-xl font-bold text-white">
                  03. Insurance Coordination + Adjuster Meeting
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We meet your carrier&apos;s adjuster on-site, walk every slope together, submit code supplements for omitted line items, and align the final RCV scope before construction starts.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-amber-400">
                Full Supplement &amp; O&amp;P Reconciliation
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono text-emerald-400 font-bold">STEP 04 · BUILD &amp; CLOSEOUT</p>
                <h3 className="text-xl font-bold text-white">
                  04. Install + City Inspection + Warranty
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Most residential roofs are completed in 1 day with landscape protection and a triple magnetic nail sweep. We pass the City of McKinney final inspection, release your depreciation check, and register your GAF / Owens Corning warranty.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs font-mono text-emerald-400">
                COC Issued + Lifetime Shingle Warranty
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY NIMBUS VS. STORM CHASERS */}
      <section id="why-nimbus" className="py-20 bg-slate-900/40 border-b border-slate-800/80">
        <div className="max-w-[1320px] mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <span>Trinity Falls Base (75071)</span>
                <span aria-hidden="true">·</span>
                <span>10+ Years in North Texas</span>
                <span aria-hidden="true">·</span>
                <span>40-City DFW Footprint</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ textWrap: "balance" }}
              >
                Why McKinney Homeowners Choose Nimbus Over Storm Chasers.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Every time 2-inch hail hits Collin County, hundreds of out-of-town trucks flood McKinney with magnetic door signs and a temporary P.O. Box. Six months later, when a flashing leaks or the city flags an unpermitted install, their phone number is disconnected.
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
                <img
                  src={roofCrewImg}
                  alt="Nimbus Roofing McKinney installation crew"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover shrink-0 border border-slate-700"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="text-xs">
                  <p className="font-bold text-white">Nimbus GC, LLC dba Nimbus Roofing</p>
                  <p className="text-slate-400 mt-0.5">
                    Founder: Dustin Moore · Trinity Falls, McKinney, TX 75071
                  </p>
                  <p className="text-sky-400 font-mono mt-0.5">
                    CompanyCam + QuickBooks + NTRCA Vetted
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Comparison Matrix */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800 text-slate-300">
                    <th className="py-4 px-5 font-bold">Verification Standard</th>
                    <th className="py-4 px-5 font-bold text-sky-400">
                      Nimbus Roofing (McKinney HQ 75071)
                    </th>
                    <th className="py-4 px-5 font-bold text-slate-500">
                      Out-of-Town Storm Chasers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Physical Base &amp; Longevity</td>
                    <td className="py-4 px-5 text-slate-200">
                      Anchored in <strong className="text-white">Trinity Falls (McKinney 75071)</strong> · 10+ years operating across 40 DFW cities · $3.9M/yr volume.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      Out-of-state plates, rented coworking mail drop, vanishes after storm season.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Jobsite Photo Documentation</td>
                    <td className="py-4 px-5 text-slate-200">
                      <strong className="text-white">CompanyCam live photo feed on every job</strong>—showing bare decking, Ice &amp; Water shield in valleys, drip edge, and final roof.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      Zero photos of what was actually installed underneath your shingles.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Billing &amp; Financial Transparency</td>
                    <td className="py-4 px-5 text-slate-200">
                      <strong className="text-white">QuickBooks transparent itemized billing</strong> reconciled penny-for-penny with your carrier RCV/ACV statement.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      Vague carbon-copy contingency forms and surprise add-on charges.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Municipal Permits &amp; Depreciation</td>
                    <td className="py-4 px-5 text-slate-200">
                      We pull your <strong className="text-white">City of McKinney permit</strong>, pass city inspection, and deliver the Certificate of Completion to release held depreciation.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      Skips municipal permits, leaving your recoverable depreciation stuck with the carrier.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Manufacturer &amp; Trade Standing</td>
                    <td className="py-4 px-5 text-slate-200">
                      <strong className="text-white">GAF Master Elite · Owens Corning Preferred · NTRCA 6+ Years</strong> · 4.9★ across 500+ reviews.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      Unverified crews buying leftover shingle lots with no manufacturer system warranty.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-white">Verifiable Local References</td>
                    <td className="py-4 px-5 text-slate-200">
                      Real homeowners you can call in <strong className="text-white">Trinity Falls, Stonebridge Ranch, Craig Ranch, Frisco, and Celina</strong>.
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      No local references older than last month&apos;s hail storm.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3 Attributable Local Homeowner Testimonials (Claim-to-Proof Adjacency) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                &ldquo;State Farm&apos;s first adjuster scoped our roof in Trinity Falls at $19,800 and left off drip edge, valley ice &amp; water shield, and our gutters. Dustin&apos;s team met the second adjuster on the roof, documented the IRC code requirements in Xactimate, and got our claim approved at $31,450 with full depreciation released.&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-800 text-xs">
                <p className="font-bold text-white">Marcus &amp; Elena Vance</p>
                <p className="text-slate-400">
                  Trinity Falls Homeowner · McKinney, TX 75071 · +$11,650 Supplement Recovery
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                &ldquo;What impressed me most was the CompanyCam link. While I was at work, I watched 90+ live photos of our old shingles coming off, rotten decking by the chimney being replaced, Ice &amp; Water going into the valleys, and the Owens Corning Duration shingles going down. Done in one day and passed McKinney city inspection the next morning.&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-800 text-xs">
                <p className="font-bold text-white">Robert Henderson, Col. (Ret.)</p>
                <p className="text-slate-400">
                  Stonebridge Ranch Homeowner · McKinney, TX 75070 · USAA Claim Restoration
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                &ldquo;Nimbus handled our roof replacement, 6-inch seamless gutters, window screens, and Western Red Cedar fence staining under one QuickBooks ledger. Because they coordinated all three trades, Farmers approved General Contractor O&amp;P and released our held depreciation check within 6 days of completion.&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-800 text-xs">
                <p className="font-bold text-white">Stephanie &amp; David Cho</p>
                <p className="text-slate-400">
                  Star Trail Homeowner · Prosper / Celina Corridor · Multi-Trade Storm Claim
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICE AREA — HQ ANCHORED IN MCKINNEY 75071 (40-City DFW Coverage) */}
      <section id="service-area" className="py-20 border-b border-slate-800/80">
        <div className="max-w-[1320px] mx-auto px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                <span>HQ Anchored in McKinney 75071</span>
                <span aria-hidden="true">·</span>
                <span>40-City North Texas Service Area</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ textWrap: "balance" }}
              >
                Local Municipal Permit &amp; Storm Coverage Across Collin, Denton &amp; Dallas Counties.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Select your city below to view local municipal re-roof permit requirements, neighborhoods served, and verified completed installations:
              </p>
            </div>

            <div className="text-xs font-mono text-slate-400 tabular-nums">
              Dispatch HQ: Trinity Falls, McKinney, TX 75071 · (214) 612-6696
            </div>
          </div>

          {/* Interactive 11-City Filter Bar */}
          <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800">
            {SERVICE_AREA_CITIES.map((cityObj, idx) => (
              <button
                key={cityObj.city}
                type="button"
                onClick={() => setSelectedCityIndex(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCityIndex === idx
                    ? "bg-sky-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {cityObj.city}
              </button>
            ))}
          </div>

          {/* Active City Details Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-mono text-sky-400">
                      ZIP CODES SERVED: {activeCity.zipCodes}
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-0.5">
                      {activeCity.city} Storm Restoration &amp; Roofing
                    </h3>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <span className="text-xs text-slate-400 block">Verified Installations</span>
                    <span className="text-xl font-bold text-emerald-400">
                      {activeCity.completedRoofs}+ Roofs
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-1.5">
                    <p className="font-bold text-white">Key Neighborhoods &amp; Subdivisions</p>
                    <p className="text-slate-300 leading-relaxed">{activeCity.neighborhoods}</p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-1.5">
                    <p className="font-bold text-white">Municipal Permit &amp; Code Protocol</p>
                    <p className="text-slate-300 leading-relaxed">{activeCity.permitRequirement}</p>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-amber-400 font-mono font-bold">RECENT STORM RADAR: </span>
                    <span className="text-slate-200">{activeCity.recentStormNote}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection("inspection-form-card")}
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Book {activeCity.city.replace(" (HQ)", "")} Inspection
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
                Also serving Melissa, Anna, Princeton, Lucas, Fairview, Parker, Murphy, Wylie, Sachse, Rowlett, Garland, Addison, Farmers Branch, Coppell, Flower Mound, Highland Village, Corinth, and Trophy Club.
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
              <img
                src={completedRoofImg}
                alt="Nimbus Roofing completed steep-slope residential roof in Collin County TX"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <p className="text-xs font-mono text-sky-400">HEADQUARTERS DISPATCH</p>
                  <h4 className="text-lg font-bold text-white">
                    Nimbus GC, LLC dba Nimbus Roofing
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Trinity Falls · McKinney, TX 75071
                  </p>
                  <p className="text-xs font-mono text-slate-400 pt-1">
                    Phone: (214) 612-6696 · Email: email@nimbusroofing.com
                  </p>
                </div>
                <a
                  href="tel:+12146126696"
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-lg text-center transition-colors block"
                >
                  Call McKinney Dispatch: (214) 612-6696
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER: Focus on Nimbus GC, LLC dba Nimbus Roofing + De-emphasized NimbusIQ.ai Footnote */}
      <footer className="bg-slate-950 py-14 text-xs text-slate-400">
        <div className="max-w-[1320px] mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
            <div className="md:col-span-5 space-y-3">
              <p className="text-base font-extrabold text-white tracking-tight">
                Nimbus GC, LLC dba Nimbus Roofing
              </p>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                McKinney&apos;s local storm damage restoration, GAF Master Elite &amp; Owens Corning Preferred roofing contractor, and forensic Xactimate supplement specialists.
              </p>
              <p className="font-mono text-slate-300 tabular-nums">
                Trinity Falls · McKinney, TX 75071 · (214) 612-6696 · email@nimbusroofing.com
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="font-bold text-white">Roofing Services</p>
              <ul className="space-y-1.5 text-slate-400">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Storm Roof Replacement (HDZ / Duration)
                  </a>
                </li>
                <li>
                  <a href="#insurance" className="hover:text-white transition-colors">
                    Insurance Claims &amp; Xactimate Supplements
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    5&quot; &amp; 6&quot; Seamless Aluminum Gutters
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Fence Staining &amp; Exterior Restoration
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    McKinney Permit &amp; COC Depreciation Recovery
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="font-bold text-white">Texas Statutory Compliance</p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                <strong>Texas HB 2102 Notice:</strong> Texas law requires insured homeowners to pay their applicable insurance deductible and prohibits contractors from waiving, absorbing, or rebating any portion of an insurance deductible.
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                <strong>Texas Insurance Code Ch. 4102:</strong> Nimbus GC, LLC dba Nimbus Roofing operates strictly as a General Contractor providing factual construction scope, IRC building code citations, and Xactimate market pricing.
              </p>
            </div>
          </div>

          {/* Bottom Bar with De-emphasized "Systems powered by NimbusIQ.ai" */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
            <div>
              © {new Date().getFullYear()} Nimbus GC, LLC dba Nimbus Roofing. All rights reserved. Anchored in McKinney, TX 75071.
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span>Systems powered by NimbusIQ.ai</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenGhostConsole("command")}
                className="text-slate-400 hover:text-sky-400 underline underline-offset-4 transition-colors"
              >
                Admin: Ghost Console (v4.2-PROD)
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenGhostConsole("claimcore")}
                className="text-slate-400 hover:text-sky-400 underline underline-offset-4 transition-colors"
              >
                ClaimCore Workbench
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
