import React, { useState } from 'react';
import { 
  ShieldCheck, FileSearch, TrendingUp, Layers, CheckCircle2, 
  ChevronDown, ArrowRight, Sparkles, Scale, Database, Zap, Cpu, DollarSign, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TcmLandingProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  onLaunchDashboard: () => void;
}

export default function TcmLandingSections({
  onOpenBooking,
  onOpenEstimator,
  onLaunchDashboard
}: TcmLandingProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stats = [
    { label: "Revenue Recaptured", value: "$18.4M+", desc: "Via forensic IRC code & O&P supplements" },
    { label: "Verified 5-Star Reviews", value: "500+", desc: "5.0 rating across Google & BBB" },
    { label: "Code Audit Accuracy", value: "100%", desc: "Aligned with IRC 2021 Texas standard" },
    { label: "Rapid Storm Turnaround", value: "< 24 Hrs", desc: "Drone inspection & scope analysis" }
  ];

  const steps = [
    {
      num: "01",
      title: "Drone & EagleView Ingestion",
      desc: "NEXRAD Dual-Pol radar data correlates with 3D aerial measurements to identify true square shortages and steep pitch multipliers.",
      badge: "Ingestion Layer"
    },
    {
      num: "02",
      title: "ClaimsAI Forensic Scope Audit",
      desc: "Automatically audits carrier paperwork for mandatory Texas building codes (IRC R905 drip edge, valley membrane) and 10 & 10 GCO&P.",
      badge: "Intelligence Layer"
    },
    {
      num: "03",
      title: "Commission & Job Cost Sync",
      desc: "Feeds verified numbers directly into the Nimbus Commission Worksheet with trade payouts, ABC Supply costs, and PM splits.",
      badge: "Settlement Layer"
    }
  ];

  const features = [
    {
      icon: FileSearch,
      title: "Forensic Scope Auditor",
      desc: "Scans carrier line items against IRC 2021 municipal requirements to capture under-scoped drip edge, starter strip, and flashing."
    },
    {
      icon: Cpu,
      title: "Automated Lead Qualification",
      desc: "Scores incoming homeowner requests 1-100 based on hail proximity, carrier settlement speed, and generates instant rep phone hooks."
    },
    {
      icon: Layers,
      title: "Contractor 10 & 10 (GCO&P) Engine",
      desc: "Verifies 3 or more distinct trades (Roofing, Gutters, Paint, Windows) to unlock legitimate General Contractor Overhead & Profit."
    },
    {
      icon: DollarSign,
      title: "Commission & Job Cost Matrix",
      desc: "Connects ABC Supply pricing, direct trade labor, and a mandatory 10% reserve fee to dynamically calculate exact PM commission payouts."
    },
    {
      icon: Zap,
      title: "NEXRAD Dual-Pol Weather Core",
      desc: "Precise street-level hail swath mapping across McKinney, Frisco, Celina, and Prosper with verified kinetic impact tracking."
    },
    {
      icon: Scale,
      title: "TDI § 4102.158 Legal Guardrails",
      desc: "Deterministic software compliance enforcing Texas general contractor scope boundaries and HB 2102 deductible verification."
    }
  ];

  const faqs = [
    {
      q: "How does Nimbus iQ AI identify missing insurance line items?",
      a: "Our ClaimsAI forensic engine cross-references carrier adjusters' estimates with local municipal building requirements (specifically Texas IRC 2021). Missing items such as T-Style 2x2 drip edge (R905.2.8.5), ice and water shield in valleys (R905.1.2), high-wind starters (R905.2.7), and aerial measurement square shortages are automatically surfaced with exact code citations."
    },
    {
      q: "When does a roofing project qualify for General Contractor O&P (10 & 10)?",
      a: "Under standard insurance adjusting guidelines, General Contractor Overhead & Profit (10% overhead, 10% profit) is warranted when the scope requires the coordination of three or more distinct trades (e.g., roofing shingles, seamless gutters, exterior paint/drywall, and window screens). Nimbus validates trade distribution to legitimately claim GCO&P."
    },
    {
      q: "How does the Commission Worksheet connect to job costing and PM splits?",
      a: "Gross Revenue is calculated using Net Claims + Deductible + Recoverable Depreciation - Non-Recoverable Depreciation. Direct job costs (ABC Supply materials, trade labor, permits, EagleView) are tallied and adjusted with a 10% job cost reserve fee. The remaining Net Profit is split dynamically based on the PM's negotiated pay rate (default 40%)."
    },
    {
      q: "What is Texas HB 2102 and why is deductible verification mandatory?",
      a: "Texas Insurance Code § 707 (HB 2102) makes it a criminal misdemeanor for contractors to pay, waive, absorb, or rebate a homeowner's property insurance deductible. Nimbus incorporates a mandatory deductible payment verification gate to protect all parties from legal liability."
    },
    {
      q: "Can this system integrate with QuickBooks or external accounting software?",
      a: "Yes. All audited commission sheets, subcontractor trade payouts, and materials invoices are formatted into clean JSON or exportable tabular structures compatible with QuickBooks, Stripe, and standard construction ERPs."
    },
    {
      q: "Is Nimbus Roofing licensed and certified in North Texas?",
      a: "Nimbus Roofing operates under strict IRC 2021 compliance in McKinney and Collin County, with Haag Certified Residential Inspectors (HCI-R), FAA Part 107 Commercial Drone Pilots, and Owens Corning Platinum / GAF Master Elite credentials."
    }
  ];

  return (
    <div className="space-y-24 py-12">
      {/* 1. Animated Stats / Metrics Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl shadow-2xl">
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1.5 p-3 text-center sm:text-left border-l-2 border-blue-500/40 pl-4">
              <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
                {s.value}
              </div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">{s.label}</div>
              <div className="text-[11px] text-zinc-400 font-mono hidden sm:block">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. "How It Works" 3-Step Visual Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Deterministic 3-Stage Process</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            How Nimbus iQ AI Works
          </h2>
          <p className="text-sm text-zinc-400">
            From raw storm hail detection to contractor scope supplement and net commission settlement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 hover:border-cyan-500/40 transition-all space-y-5 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black font-mono text-zinc-700 group-hover:text-cyan-400 transition-colors">
                  {step.num}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono uppercase font-bold">
                  {step.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Feature / Capability Grid (6 items) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>Sovereign Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Enterprise Roofing Intelligence
          </h2>
          <p className="text-sm text-zinc-400">
            Engineered specifically for Texas storm restoration contractors and project managers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-blue-500/30 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-cyan-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase font-mono tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Expandable FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-teal-400" />
            <span>Knowledge Base</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-zinc-400">
            Legal standards, IRC 2021 building code compliance, and claim supplement mechanisms.
          </p>
        </div>

        <div className="space-y-3 font-sans">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl bg-zinc-900/40 border border-zinc-800/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-sm font-bold text-white hover:text-cyan-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 pb-5 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/50 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
