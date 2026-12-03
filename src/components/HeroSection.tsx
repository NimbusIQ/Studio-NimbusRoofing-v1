import React, { useState } from 'react';
import { 
  ShieldCheck, Star, ArrowRight, CloudLightning, CheckCircle2, 
  MapPin, Award, Phone, Calendar, Sparkles, Hammer, FileText, Check,
  Monitor
} from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  onOpenMockup?: () => void;
}

export default function HeroSection({ onOpenBooking, onOpenEstimator, onOpenMockup }: HeroSectionProps) {
  const [quickAddress, setQuickAddress] = useState('');

  const handleQuickInspection = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBooking();
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-zinc-900">
      {/* Dynamic Background Lighting Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-blue-600/15 blur-[140px] rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-cyan-600/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-zinc-950 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & High-Conversion CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Trust Pill & Storm Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>AI-Powered Roofing Inspection & Workflow Platform</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>5.0 Rated Master Contractor (500+ Reviews)</span>
              </div>
              {onOpenMockup && (
                <button
                  onClick={onOpenMockup}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-300 text-xs font-mono font-bold transition-all shadow-sm shadow-cyan-500/10 cursor-pointer group"
                >
                  <Monitor className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Dusk Hero Mockup</span>
                  <ArrowRight className="w-3 h-3 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
            </div>

            {/* Main Headline & Brand Slogan */}
            <div className="space-y-4">
              <div className="text-sm font-mono uppercase font-black tracking-widest text-cyan-400">
                ONE CALL WE DO IT ALL.
              </div>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight uppercase leading-[0.92] text-white">
                Forensic Roofing. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-500">
                  Engineered Standard.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-2xl">
                McKinney's elite storm damage and full roof restoration authority. We combine forensic drone imagery, Haag engineering inspections, and <span className="text-white font-semibold">IRC 2021 Texas code compliance</span> to deliver bulletproof Class 4 hail-resistant roof systems.
              </p>
            </div>

            {/* Quick Property Inspection Bar (Primary & Secondary CTAs) */}
            <div className="p-2 sm:p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-xl shadow-2xl max-w-xl">
              <form onSubmit={handleQuickInspection} className="flex flex-col sm:flex-row items-center gap-2">
                <div className="flex items-center space-x-3 px-4 py-3 bg-zinc-950/80 border border-zinc-800 rounded-xl w-full flex-1 focus-within:border-cyan-500 transition-colors">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <input
                    type="text"
                    value={quickAddress}
                    onChange={(e) => setQuickAddress(e.target.value)}
                    placeholder="Enter McKinney/Collin Co. property address..."
                    className="bg-transparent text-sm text-white placeholder-zinc-500 outline-none w-full font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all shrink-0 active:scale-95"
                >
                  <span>Check My Property</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              <div className="flex items-center justify-between px-3 pt-2.5 text-[11px] text-zinc-400 font-mono">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>NEXRAD KFWS Dual-Pol Swath Lookup</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>100% Free Haag Inspection</span>
                </span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl text-sm font-black uppercase tracking-wider shadow-xl shadow-blue-500/30 flex items-center space-x-2 transition-all active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                <span>Get a Free Inspection</span>
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-6 py-4 bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/40 rounded-xl text-sm font-bold text-zinc-200 hover:text-white flex items-center space-x-2 transition-all"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Calculate My Roof Cost</span>
              </button>

              <a
                href="tel:2146126696"
                className="px-5 py-4 text-sm font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-2 transition-colors font-mono"
              >
                <Phone className="w-4 h-4" />
                <span>Hotline: (214) 612-6696</span>
              </a>
            </div>

            {/* Verification Tickers / Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-zinc-900">
              <div className="space-y-1">
                <div className="text-2xl font-black text-white font-mono">2,500+</div>
                <div className="text-xs text-zinc-400 font-medium">Roofs Restored</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-amber-400 font-mono">5.0 ★</div>
                <div className="text-xs text-zinc-400 font-medium">500+ Reviews</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-blue-400 font-mono">$4.8M+</div>
                <div className="text-xs text-zinc-400 font-medium">Insurance Claims Delta</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-emerald-400 font-mono">100%</div>
                <div className="text-xs text-zinc-400 font-medium">IRC 2021 Compliant</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Drone Project & Live Status */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[2.5rem] p-1 bg-gradient-to-b from-blue-500/20 via-zinc-800/40 to-transparent shadow-2xl">
              <div className="relative rounded-[2.3rem] overflow-hidden bg-zinc-900 border border-zinc-800 aspect-[4/5] sm:aspect-[3/4]">
                {/* Real Completed Project Image */}
                <img
                  src="/src/assets/images/nimbus_completed_roof_1781030229901.png"
                  alt="Nimbus Roofing completed architectural shingle project in Stonebridge Ranch McKinney TX"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 opacity-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Floating Top Badge */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <div className="px-3 py-1.5 bg-zinc-950/80 backdrop-blur-md rounded-full border border-zinc-800 text-[11px] font-mono font-bold text-white flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>STONEBRIDGE RANCH, MCKINNEY</span>
                  </div>
                  <div className="px-3 py-1.5 bg-blue-600/90 backdrop-blur-md rounded-full text-[10px] font-bold tracking-wider uppercase text-white shadow-lg">
                    Class 4 Certified
                  </div>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-zinc-950/85 backdrop-blur-xl border border-zinc-800/90 space-y-3 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">Owens Corning Duration Flex</h3>
                      <p className="text-xs text-zinc-400">Class 4 Hail Resistance • 130 MPH Wind Warranty</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-900 text-center font-mono text-[11px]">
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                      <div className="text-zinc-500 uppercase text-[9px]">Tear-off</div>
                      <div className="font-bold text-zinc-200">100% Full</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                      <div className="text-zinc-500 uppercase text-[9px]">Drip Edge</div>
                      <div className="font-bold text-emerald-400">IRC 2021</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                      <div className="text-zinc-500 uppercase text-[9px]">Warranty</div>
                      <div className="font-bold text-blue-400">50-Year</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Trust Card */}
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center space-x-3 p-4 bg-zinc-900/95 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-white">500+ Verified 5-Star Reviews</div>
                <div className="text-zinc-400 font-mono">Google Business Profile • McKinney, TX</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
