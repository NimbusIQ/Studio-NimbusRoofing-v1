import React, { useState } from 'react';
import { 
  X, Sparkles, Calculator, ShieldCheck, DollarSign, 
  ArrowRight, CheckCircle2, Sliders, AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface CostEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export default function CostEstimatorModal({ isOpen, onClose, onOpenBooking }: CostEstimatorModalProps) {
  const [sqft, setSqft] = useState(3200);
  const [pitch, setPitch] = useState<'standard' | 'steep' | 'extreme'>('standard');
  const [material, setMaterial] = useState<'shingle_arch' | 'shingle_class4' | 'metal_standing_seam' | 'commercial_tpo'>('shingle_class4');

  if (!isOpen) return null;

  // Pricing Model Logic
  const materialRates = {
    shingle_arch: { name: 'Architectural Shingles (GAF HDZ)', pricePerSq: 410, insuranceDiscount: 10 },
    shingle_class4: { name: 'Owens Corning Duration Flex (Class 4)', pricePerSq: 495, insuranceDiscount: 28 },
    metal_standing_seam: { name: '24-Gauge Standing Seam Metal', pricePerSq: 980, insuranceDiscount: 32 },
    commercial_tpo: { name: 'Commercial 60-Mil TPO Membrane', pricePerSq: 560, insuranceDiscount: 15 }
  };

  const pitchMultipliers = {
    standard: 1.0,  // 4/12 - 6/12
    steep: 1.15,    // 7/12 - 9/12
    extreme: 1.30   // 10/12+
  };

  const squares = Math.round((sqft / 100) * 1.12); // 12% standard waste factor
  const baseRate = materialRates[material].pricePerSq * pitchMultipliers[pitch];
  const totalEstimatedCost = Math.round(squares * baseRate);
  const annualInsuranceSavings = Math.round(3200 * (materialRates[material].insuranceDiscount / 100)); // based on avg $3,200 North Texas homeowner premium

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[92vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Forensic Roofing Cost Engine</span>
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tight">
            Interactive Roof Cost Calculator
          </h3>
          <p className="text-xs text-zinc-400">
            Calculate accurate North Texas material costs, waste factors, and Texas insurance premium discounts.
          </p>
        </div>

        <div className="space-y-5">
          {/* Square Footage Slider */}
          <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-zinc-300 font-bold uppercase">
                Estimated Home Footprint (Sq Ft)
              </label>
              <span className="text-sm font-mono font-black text-blue-400">
                {sqft.toLocaleString()} sq ft ({squares} Roofing Squares)
              </span>
            </div>
            <input
              type="range"
              min="1200"
              max="7000"
              step="100"
              value={sqft}
              onChange={e => setSqft(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500">
              <span>1,200 sq ft</span>
              <span>3,500 sq ft (Collin Co. Avg)</span>
              <span>7,000 sq ft</span>
            </div>
          </div>

          {/* Roof Pitch Selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Roof Pitch & Complexity
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'standard', label: 'Standard Pitch', sub: '4/12 - 6/12 Walkable' },
                { id: 'steep', label: 'Steep Pitch', sub: '7/12 - 9/12 Harness' },
                { id: 'extreme', label: 'Multi-Gabled', sub: '10/12+ Complex' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPitch(p.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    pitch === p.id
                      ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[10px] font-mono text-zinc-500">{p.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Material Selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Roofing Material System
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {(Object.keys(materialRates) as Array<keyof typeof materialRates>).map((key) => {
                const mat = materialRates[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMaterial(key)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                      material === key
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold">{mat.name}</div>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-blue-400">~${mat.pricePerSq}/SQ</span>
                      <span className="text-emerald-400 font-semibold">{mat.insuranceDiscount}% Ins. Discount</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calculated Output Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-950/60 to-zinc-950 border border-blue-500/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold">
                  Estimated Total Roof Investment
                </div>
                <div className="text-3xl font-black text-white font-mono">
                  ${(totalEstimatedCost * 0.95).toLocaleString()} – ${(totalEstimatedCost * 1.08).toLocaleString()}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-right">
                <div className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                  Annual Insurance Savings
                </div>
                <div className="text-xl font-black text-emerald-300 font-mono">
                  ~${annualInsuranceSavings}/year
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono text-zinc-400">
              <div className="p-2 rounded-xl bg-zinc-950/80">
                <div className="text-[10px] text-zinc-500">Gross Squares</div>
                <div className="font-bold text-white">{squares} SQ</div>
              </div>
              <div className="p-2 rounded-xl bg-zinc-950/80">
                <div className="text-[10px] text-zinc-500">Waste Factor</div>
                <div className="font-bold text-white">12% Included</div>
              </div>
              <div className="p-2 rounded-xl bg-zinc-950/80">
                <div className="text-[10px] text-zinc-500">Warranty</div>
                <div className="font-bold text-blue-400">50-Yr Lifetime</div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Action CTA */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-zinc-400 font-mono text-center sm:text-left">
            * Estimates include tear-off, synthetic underlayment & IRC 2021 drip edge.
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <span>Lock In Estimate With Free Inspection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
