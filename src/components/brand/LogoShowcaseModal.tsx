import React, { useState } from 'react';
import { 
  Check, Copy, Download, Sparkles, Shield, Cpu, 
  Layers, Truck, Shirt, FileText, Smartphone, Laptop, 
  ChevronRight, ArrowRight, Eye, RefreshCw
} from 'lucide-react';
import { 
  NimbusLogo, 
  LogoConcept, 
  LogoVariant, 
  LogoTheme,
  EnterpriseSymbol,
  IntelligenceSymbol,
  AuthoritySymbol,
  CloudSymbol
} from './LogoSystem';
import { HeroWebsiteMockup } from './HeroWebsiteMockup';

interface LogoShowcaseModalProps {
  activeConcept: LogoConcept;
  onSelectConcept: (concept: LogoConcept) => void;
  onClose?: () => void;
}

export const LogoShowcaseModal: React.FC<LogoShowcaseModalProps> = ({
  activeConcept,
  onSelectConcept,
  onClose
}) => {
  const [selectedPreviewConcept, setSelectedPreviewConcept] = useState<LogoConcept>(activeConcept);
  const [activeTab, setActiveTab] = useState<'concepts' | 'mockups' | 'guidelines'>('concepts');
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const concepts: {
    id: LogoConcept;
    title: string;
    subtitle: string;
    description: string;
    recommendedFor: string;
    symbol: React.ReactNode;
  }[] = [
    {
      id: 'enterprise',
      title: 'Concept A — Nimbus Enterprise',
      subtitle: 'Architectural Monogram + Aerodynamic Cloud',
      description: 'Geometric N formed by an angled roof rafter, structural eave, and subtle aerodynamic cloud contour. Flat, vector-first, and credible beside modern enterprise infrastructure.',
      recommendedFor: 'Cloud Run dashboards, fleet vehicle wraps, public website, inspector uniforms, proposals, and 16px favicons.',
      symbol: <EnterpriseSymbol className="w-14 h-14" />
    },
    {
      id: 'intelligence',
      title: 'Concept B — Nimbus Intelligence',
      subtitle: 'Twin Roof Pitches + AI Data Node',
      description: 'Abstract N constructed from two intersecting gable roof slopes, with calibrated negative space framing an illuminated data node and cloud apex. Technology-forward.',
      recommendedFor: 'Agentic inspection workflows, forensic claim reports, LiveVoice field console, and AI-native digital tools.',
      symbol: <IntelligenceSymbol className="w-14 h-14" />
    },
    {
      id: 'authority',
      title: 'Concept C — Nimbus Authority',
      subtitle: 'Modernized Architectural Shield & Crest',
      description: 'Modernized N shield derived from the legacy badge, stripped of heavy bevels into razor-sharp corporate geometry with an integrated roofline peak.',
      recommendedFor: 'Insurance adjuster negotiations, warranty certificates, institutional commercial bids, and corporate branding.',
      symbol: <AuthoritySymbol className="w-14 h-14" />
    },
    {
      id: 'cloud',
      title: 'Concept D — Nimbus Sovereign Cloud',
      subtitle: 'Stylized Cyan Cloud Outline + Roof Crest',
      description: 'Aerodynamic cloud contour rendered in electric cyan and sky blue vector strokes with subtle inner ambient glow and an integrated architectural roof ridge accent.',
      recommendedFor: 'Modern hero website mockup, mobile app icons, digital customer dashboards, 24/7 storm alert overlays, and high-visibility digital touchpoints.',
      symbol: <CloudSymbol className="w-14 h-14" />
    }
  ];

  const handleCopySvg = (name: string) => {
    setCopiedFormat(name);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="bg-zinc-950 text-white rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden max-w-6xl w-full mx-auto">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-950/80 via-zinc-900 to-zinc-950 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              Brand Identity System
            </span>
            <span className="text-zinc-400 text-xs font-mono">• Vector Production Grade</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white flex items-center space-x-3">
            <span>NIMBUS ROOFING</span>
            <span className="text-sm font-mono font-normal text-zinc-400">Core Identity Marks</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
            Exact primary wording: <strong className="text-white">NIMBUS ROOFING</strong> (NIMBUS dominant, ROOFING secondary). Taglines handled separately in editorial copy to ensure the mark remains pristine at all scales.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onSelectConcept(selectedPreviewConcept)}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all active:scale-95"
          >
            <Check className="w-4 h-4" />
            <span>Apply Concept to Site</span>
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 sm:px-8 border-b border-zinc-800 bg-zinc-900/60 flex items-center space-x-4">
        <button
          onClick={() => setActiveTab('concepts')}
          className={`py-3.5 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'concepts' 
              ? 'border-cyan-400 text-cyan-400' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>4 Exploration Marks</span>
        </button>
        <button
          onClick={() => setActiveTab('mockups')}
          className={`py-3.5 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'mockups' 
              ? 'border-cyan-400 text-cyan-400' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Real-World Mockups</span>
        </button>
        <button
          onClick={() => setActiveTab('guidelines')}
          className={`py-3.5 text-xs font-mono font-bold uppercase tracking-wider border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'guidelines' 
              ? 'border-cyan-400 text-cyan-400' 
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Identity Guidelines</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="p-6 sm:p-8 space-y-8">
        {activeTab === 'concepts' && (
          <div className="space-y-8">
            {/* 4 Main Concept Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {concepts.map((c) => {
                const isCurrentActive = activeConcept === c.id;
                const isSelected = selectedPreviewConcept === c.id;

                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedPreviewConcept(c.id)}
                    className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                      isSelected
                        ? 'bg-zinc-900/90 border-cyan-500 shadow-[0_0_25px_rgba(0,229,255,0.15)] ring-1 ring-cyan-500/50'
                        : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60'
                    }`}
                  >
                    {isCurrentActive && (
                      <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase">
                        Active on Site
                      </div>
                    )}

                    <div className="w-16 h-16 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-5 shadow-inner">
                      {c.symbol}
                    </div>

                    <h3 className="text-base font-bold text-white tracking-tight">{c.title}</h3>
                    <div className="text-xs font-mono text-cyan-400 mb-3">{c.subtitle}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4">{c.description}</p>

                    <div className="pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500">
                      <strong className="text-zinc-400 block mb-1">Recommended for:</strong>
                      {c.recommendedFor}
                    </div>

                    <div className="mt-4 pt-3 flex items-center justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectConcept(c.id);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          isCurrentActive 
                            ? 'bg-zinc-800 text-zinc-400 cursor-default' 
                            : 'bg-cyan-500 text-zinc-950 hover:bg-cyan-400 shadow-sm'
                        }`}
                      >
                        {isCurrentActive ? 'Applied' : 'Select'}
                      </button>
                      <span className="text-[11px] text-cyan-400 font-mono flex items-center space-x-1">
                        <span>Previewing</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Concept Deep-Dive Inspection Matrix */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h4 className="text-sm font-mono font-bold uppercase text-zinc-300">
                    Active Inspection: <span className="text-cyan-400 capitalize">{selectedPreviewConcept}</span> System
                  </h4>
                  <p className="text-xs text-zinc-500">
                    Evaluating horizontal, stacked, symbol-only, monochrome, and micro-scale legibility.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopySvg(selectedPreviewConcept)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 border border-zinc-700 flex items-center space-x-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{copiedFormat ? 'SVG Copied!' : 'Copy Vector Code'}</span>
                  </button>
                </div>
              </div>

              {/* Grid of Variants */}
              <div className="grid md:grid-cols-4 gap-4">
                {/* 1. Horizontal Lockup (Default Dark) */}
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between space-y-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">1. Horizontal Lockup (Dark)</span>
                  <div className="py-4 flex items-center justify-center">
                    <NimbusLogo concept={selectedPreviewConcept} variant="horizontal" theme="dark" size="sm" />
                  </div>
                  <span className="text-[10px] text-zinc-500 text-center font-mono">Navbar & Header Primary</span>
                </div>

                {/* 2. Stacked Lockup (Default Dark) */}
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between space-y-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">2. Stacked Lockup</span>
                  <div className="py-2 flex items-center justify-center">
                    <NimbusLogo concept={selectedPreviewConcept} variant="stacked" theme="dark" size="sm" />
                  </div>
                  <span className="text-[10px] text-zinc-500 text-center font-mono">Apparel, Signage & Cards</span>
                </div>

                {/* 3. Solid White Monochrome */}
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between space-y-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">3. Solid White (Monochrome)</span>
                  <div className="py-4 flex items-center justify-center">
                    <NimbusLogo concept={selectedPreviewConcept} variant="horizontal" theme="mono-white" size="sm" />
                  </div>
                  <span className="text-[10px] text-zinc-500 text-center font-mono">Embroidered & Stamped</span>
                </div>

                {/* 4. Solid Black on Light */}
                <div className="p-5 rounded-xl bg-zinc-100 border border-zinc-300 flex flex-col justify-between space-y-4">
                  <span className="text-[10px] font-mono text-zinc-600 uppercase">4. Solid Black on Light</span>
                  <div className="py-4 flex items-center justify-center">
                    <NimbusLogo concept={selectedPreviewConcept} variant="horizontal" theme="mono-black" size="sm" />
                  </div>
                  <span className="text-[10px] text-zinc-600 text-center font-mono">Permits, Contracts & Fax</span>
                </div>
              </div>

              {/* Favicon & Micro-Scale Legibility Test */}
              <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-zinc-300 uppercase">Favicon & App Icon Legibility</span>
                  <p className="text-[11px] text-zinc-500">
                    Testing optical balance from 16px browser tab favicon up to 64px PWA app icon.
                  </p>
                </div>
                <div className="flex items-center space-x-6">
                  {/* 16px */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-5 h-5 bg-zinc-900 border border-zinc-700 rounded flex items-center justify-center p-0.5">
                      <NimbusLogo concept={selectedPreviewConcept} variant="symbol" size="xs" />
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500">16px</span>
                  </div>
                  {/* 24px */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-7 h-7 bg-zinc-900 border border-zinc-700 rounded-md flex items-center justify-center p-1">
                      <NimbusLogo concept={selectedPreviewConcept} variant="symbol" size="xs" />
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500">24px</span>
                  </div>
                  {/* 32px */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-9 h-9 bg-zinc-900 border border-zinc-700 rounded-lg flex items-center justify-center p-1">
                      <NimbusLogo concept={selectedPreviewConcept} variant="symbol" size="sm" />
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500">32px</span>
                  </div>
                  {/* 48px */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-12 h-12 bg-zinc-900 border border-cyan-500/40 rounded-xl flex items-center justify-center p-1 shadow-lg shadow-cyan-500/10">
                      <NimbusLogo concept={selectedPreviewConcept} variant="symbol" size="md" />
                    </div>
                    <span className="text-[9px] font-mono text-cyan-400">48px</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mockups' && (
          <div className="space-y-8">
            {/* Flagship Mockup: Desktop Hero Mockup with Modern Dusk Home */}
            <div className="border-b border-zinc-800/80 pb-8">
              <HeroWebsiteMockup 
                onSelectCloudConcept={() => onSelectConcept('cloud')}
                isApplied={activeConcept === 'cloud'}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Mockup 1: Fleet Truck Wrap */}
              <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase">
                <Truck className="w-4 h-4" />
                <span>Fleet Truck Decal (Ford F-250 Response Rig)</span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-900 border border-zinc-800 flex items-center justify-center p-8">
                {/* Truck Silhouette Representation with Illuminated Door Decal */}
                <div className="relative w-full max-w-sm p-6 rounded-2xl bg-zinc-950/90 border border-zinc-700/80 shadow-2xl backdrop-blur-md">
                  <div className="flex items-center space-x-3 mb-2">
                    <NimbusLogo concept={selectedPreviewConcept} variant="horizontal" theme="dark" size="sm" />
                  </div>
                  <div className="pt-2 border-t border-zinc-800 text-[10px] font-mono text-zinc-400 space-y-0.5">
                    <div>MCKINNEY RAPID HAIL UNIT #04</div>
                    <div className="text-cyan-400 font-bold">(214) 612-6696 • NIMBUSROOFING.COM</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                High-visibility nocturnal contrast using 3M reflective vinyl with cobalt and electric cyan pigments.
              </p>
            </div>

            {/* Mockup 2: Technical Field Polo Uniform */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase">
                <Shirt className="w-4 h-4" />
                <span>Field Inspector Technical Apparel</span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-950 border border-zinc-800 flex items-center justify-center p-8">
                <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-700/70 shadow-2xl max-w-xs text-center space-y-3">
                  <div className="inline-block p-3 rounded-full bg-zinc-950 border border-zinc-800 shadow-inner">
                    <NimbusLogo concept={selectedPreviewConcept} variant="symbol" theme="dark" size="md" />
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase text-white tracking-wider">NIMBUS ROOFING</div>
                    <div className="text-[10px] font-mono text-cyan-400">CERTIFIED HAAG INSPECTOR</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                Embroidered left-chest placement on moisture-wicking technical slate fabric for onsite insurance adjuster summits.
              </p>
            </div>

            {/* Mockup 3: Forensic Claim Proposal Cover */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase">
                <FileText className="w-4 h-4" />
                <span>Forensic Claim Packet & Code Audit Cover</span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-video bg-zinc-950 border border-zinc-800 flex items-center justify-center p-6">
                <div className="w-64 p-5 rounded-lg bg-zinc-100 text-zinc-900 shadow-2xl border border-zinc-300 space-y-3 font-sans">
                  <div className="flex justify-between items-center border-b border-zinc-300 pb-2">
                    <NimbusLogo concept={selectedPreviewConcept} variant="horizontal" theme="mono-black" size="xs" />
                    <span className="text-[9px] font-mono font-bold text-zinc-500">IRC 2021 AUDIT</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold">Comprehensive Forensic Scope Audit</div>
                    <div className="text-[9px] text-zinc-600 font-mono">Stonebridge Ranch HOA • McKinney, TX</div>
                  </div>
                  <div className="h-12 bg-zinc-200 rounded flex items-center justify-center text-[9px] text-zinc-500 font-mono">
                    [ Certified Drone Orthomosaic Attached ]
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                High-contrast monochrome print compliance for insurance carrier submission under Texas Insurance Code § 4102.158.
              </p>
            </div>

            {/* Mockup 4: Cloud Run Platform Favicon & Browser Tab */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase">
                <Laptop className="w-4 h-4" />
                <span>Sovereign OS & Cloud Run Browser Tab</span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-video bg-zinc-950 border border-zinc-800 flex items-center justify-center p-6">
                <div className="w-full max-w-sm bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl overflow-hidden">
                  <div className="px-3 py-2 bg-zinc-950 flex items-center space-x-2 border-b border-zinc-800">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-zinc-900 rounded-md border border-zinc-800 text-[11px] text-zinc-200 font-mono">
                      <NimbusLogo concept={selectedPreviewConcept} variant="symbol" size="xs" />
                      <span>Nimbus Roofing — Cloud Run</span>
                    </div>
                  </div>
                  <div className="p-4 text-[10px] font-mono text-zinc-500 flex items-center justify-between">
                    <span>https://nimbusroofing.com</span>
                    <span className="text-emerald-400">● 200 OK</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                Crisp vector optical alignment inside Google Chrome, Safari, and progressive mobile app icons.
              </p>
            </div>
          </div>
        </div>
      )}

        {activeTab === 'guidelines' && (
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-6">
            <h3 className="text-base font-bold text-white uppercase tracking-tight">
              Brand Architecture & Typographic Rules
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-xs text-zinc-400">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="font-mono text-cyan-400 font-bold uppercase block">1. Wording Rule</span>
                <p>
                  The mark wording is strictly <strong className="text-white">NIMBUS ROOFING</strong>.
                </p>
                <p className="text-zinc-500">
                  Taglines such as <em>"ONE CALL WE DO IT ALL"</em> or location qualifiers like <em>"McKinney, Texas"</em> live dynamically in site copy and campaigns, not baked into the permanent vector logo mark.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="font-mono text-cyan-400 font-bold uppercase block">2. Typography Weights</span>
                <p>
                  <strong className="text-white">NIMBUS</strong> is dominant (Extra Bold / Black Display Sans), <strong className="text-white">ROOFING</strong> is secondary (Tracked Mono/Sans, 0.22em tracking).
                </p>
                <p className="text-zinc-500">
                  Maintains visual hierarchy, legibility at high highway speeds, and instant software product recognition.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="font-mono text-cyan-400 font-bold uppercase block">3. Chromatic Palette</span>
                <div className="space-y-1.5 font-mono text-[11px] pt-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-3.5 h-3.5 rounded bg-[#020617] border border-zinc-700"></div>
                    <span>#020617 Midnight Navy</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3.5 h-3.5 rounded bg-[#00E5FF]"></div>
                    <span>#00E5FF Electric Cyan</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3.5 h-3.5 rounded bg-[#2563EB]"></div>
                    <span>#2563EB Cobalt Blue</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3.5 h-3.5 rounded bg-[#F8FAFC]"></div>
                    <span>#F8FAFC Pure Titanium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="p-4 sm:p-6 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between">
        <div className="text-xs text-zinc-500 font-mono">
          Nimbus iQ Sovereign OS • Brand Identity Engine v2.0
        </div>
        <button
          onClick={() => onSelectConcept(selectedPreviewConcept)}
          className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all active:scale-95"
        >
          <Check className="w-4 h-4" />
          <span>Apply Active Logo</span>
        </button>
      </div>
    </div>
  );
};
