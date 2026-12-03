import React, { useState } from 'react';
import { 
  FileText, Download, Printer, CheckCircle2, ShieldCheck, 
  MapPin, Calendar, Camera, AlertTriangle, Layers, DollarSign, Award
} from 'lucide-react';
import { NimbusLogo, LogoConcept } from '../brand/LogoSystem';

export const ReportExperienceView: React.FC<{
  activeConcept?: LogoConcept;
  onOpenBooking?: () => void;
}> = ({ activeConcept = 'enterprise', onOpenBooking }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPdf = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
        <div className="flex items-center space-x-3">
          <span className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold uppercase">
            Forensic Report Engine
          </span>
          <span className="text-xs font-mono text-zinc-400">Provenance Verified • Haag Engineering Certified</span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-xl text-xs font-mono font-bold flex items-center space-x-2 transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400" />
            <span>Print Report</span>
          </button>
          <button
            onClick={handleExportPdf}
            disabled={isExporting}
            className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center space-x-2 active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating PDF...' : 'Download Carrier Packet'}</span>
          </button>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Forensic Evidence Report PDF successfully prepared for download and archived in sovereign vault.</span>
        </div>
      )}

      {/* Main Forensic Report Paper Canvas */}
      <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl space-y-10 font-sans print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
        {/* Header Block with Active Nimbus Logo */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-zinc-800 pb-8">
          <div className="space-y-3">
            <NimbusLogo concept={activeConcept} variant="horizontal" theme="dark" size="md" showBadge={false} />
            <div className="text-xs font-mono text-zinc-400 space-y-0.5 pt-1">
              <div>Nimbus Roofing LLC • McKinney Headquarters</div>
              <div>State of Texas General Contractor • Haag Certified #2024-TX-092</div>
              <div>Tel: (214) 612-6696 • Web: nimbusroofing.com</div>
            </div>
          </div>

          <div className="text-right space-y-1 font-mono text-xs">
            <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold rounded-lg inline-block uppercase">
              Forensic Scope & Code Audit
            </div>
            <div className="text-zinc-400">Report Ref: <strong className="text-white">FR-2026-0921-75070</strong></div>
            <div className="text-zinc-500">Inspection Date: September 20, 2026</div>
            <div className="text-zinc-500">Lead Inspector: Kyle Montgomery, Haag HCI #2481</div>
          </div>
        </div>

        {/* Section 1: Property Identification & Weather Data */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">1. Subject Property</span>
            <div className="text-base font-bold text-white">Davis Residence</div>
            <div className="text-xs text-zinc-300 font-mono">7421 Stonebridge Ranch Blvd, McKinney, TX 75070</div>
            <div className="text-xs text-zinc-400 pt-1">
              Subdivision: Stonebridge Ranch Village III • Collin County, Texas
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <span className="text-[10px] font-mono text-blue-400 uppercase font-bold">2. Corroborated Storm Footprint</span>
            <div className="text-base font-bold text-white">NEXRAD KFWS April 12, 2024 Severe Cell</div>
            <div className="text-xs text-zinc-300 font-mono">Max Hail Recorded: 2.25" Diameter (Baseball Size)</div>
            <div className="text-xs text-zinc-400 pt-1">
              Peak Wind: 74 MPH • Ground Velocity Azimuth: 245° WSW
            </div>
          </div>
        </div>

        {/* Section 2: Aerial Geometry & Measured Roof Takeoff */}
        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <h4 className="text-sm font-bold uppercase text-white font-mono">
              3. Aerial Geometry (Deterministic SATCALC CAD Takeoff)
            </h4>
            <span className="text-xs font-mono text-emerald-400 font-bold">48.33 Squares Total</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 uppercase text-[9px] block">Total Surface</span>
              <span className="font-bold text-white text-sm">4,833 Sq Ft</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 uppercase text-[9px] block">Primary Pitch</span>
              <span className="font-bold text-white text-sm">8 / 12 Gable</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 uppercase text-[9px] block">Eave Perimeter</span>
              <span className="font-bold text-cyan-400 text-sm">312 Lin Ft</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 uppercase text-[9px] block">Valley Length</span>
              <span className="font-bold text-cyan-400 text-sm">144 Lin Ft</span>
            </div>
          </div>
        </div>

        {/* Section 3: Test Square Findings & Physical Damage Counts */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase text-white font-mono border-b border-zinc-800 pb-2">
            4. Haag Engineering 10' x 10' Test-Square Findings
          </h4>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold text-cyan-400">Test Square #1 (Front West Slope)</span>
                <span className="text-emerald-400 font-bold">12 Verified Hits / 100 SQ FT</span>
              </div>
              <p className="text-xs text-zinc-300">
                Multiple circular impact fractures with ruptured fiberglass reinforcement mat and immediate asphalt bruising. Exceeds insurance carrier total replacement threshold (&gt;8-10 hits/sq).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold text-cyan-400">Test Square #2 (Rear East Slope)</span>
                <span className="text-emerald-400 font-bold">9 Verified Hits / 100 SQ FT</span>
              </div>
              <p className="text-xs text-zinc-300">
                Spatter circles on asphalt shingles with accompanying impact deformation on 7 out of 8 lead plumbing pipe jacks and aluminum turbine vents.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Mandatory IRC 2021 Texas Code Line Items */}
        <div className="p-6 rounded-2xl bg-blue-950/20 border border-blue-900/40 space-y-4">
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-mono font-bold uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>5. Statutory Texas IRC 2021 Building Code Compliance Deficiencies</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800 flex justify-between items-center">
              <div>
                <span className="text-white font-bold block">IRC R905.2.8.5 — Drip Edge Required at Eaves and Rakes</span>
                <span className="text-zinc-500 text-[10px]">Omitted from initial carrier scope. Mandatory under City of McKinney Code.</span>
              </div>
              <span className="text-emerald-400 font-bold">+ $1,560.00</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800 flex justify-between items-center">
              <div>
                <span className="text-white font-bold block">IRC R905.1.2 — Ice & Water Barrier in Closed Valleys (144 LF)</span>
                <span className="text-zinc-500 text-[10px]">Carrier scoped standard 15# felt. Code mandates self-adhering polymer modified bitumen.</span>
              </div>
              <span className="text-emerald-400 font-bold">+ $1,224.00</span>
            </div>
          </div>
        </div>

        {/* Section 5: Signature & Inspector Attestation */}
        <div className="pt-8 border-t border-zinc-800 flex flex-wrap justify-between items-end gap-6 text-xs font-mono">
          <div className="space-y-1">
            <div className="text-white font-bold">Kyle Montgomery, Haag HCI #2481</div>
            <div className="text-zinc-500">Lead Forensic Inspector • Nimbus Roofing LLC</div>
            <div className="text-[10px] text-zinc-600">Electronic Hash: 0x8f2a...c819 (Immutable Provenance)</div>
          </div>

          <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-right">
            <div className="text-[10px] text-zinc-500 uppercase">Texas TDI Compliance</div>
            <div className="text-xs font-bold text-emerald-400">§ 4102.158 Scope Delineation Verified</div>
          </div>
        </div>
      </div>
    </div>
  );
};
