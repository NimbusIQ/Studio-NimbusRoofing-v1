import React, { useState } from 'react';
import { 
  ROOFING_SERVICES, ServiceItem 
} from '../data/roofingData';
import { 
  Home, CloudLightning, Building2, Shield, Search, 
  Wind, CheckCircle2, ArrowRight, Sparkles, ChevronRight, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
}

export default function ServicesSection({ onOpenBooking, onOpenEstimator }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'residential' | 'commercial' | 'storm' | 'specialty'>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const filteredServices = selectedCategory === 'all'
    ? ROOFING_SERVICES
    : ROOFING_SERVICES.filter(s => s.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <Home className="w-5 h-5 text-blue-400" />;
      case 'CloudLightning': return <CloudLightning className="w-5 h-5 text-amber-400" />;
      case 'Building2': return <Building2 className="w-5 h-5 text-cyan-400" />;
      case 'Shield': return <Shield className="w-5 h-5 text-purple-400" />;
      case 'Search': return <Search className="w-5 h-5 text-emerald-400" />;
      case 'Wind': return <Wind className="w-5 h-5 text-sky-400" />;
      default: return <Home className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-zinc-950/60 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Master Certified Roofing Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
            Services Engineered For <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500">
              Texas Climate Extremes
            </span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            From hail-rated Class 4 impact shingles to commercial TPO membranes and 24-gauge standing seam metal, we build roofs that endure.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'residential', label: 'Residential' },
              { id: 'storm', label: 'Storm Damage' },
              { id: 'commercial', label: 'Commercial' },
              { id: 'specialty', label: 'Metal & Specialty' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/40'
                    : 'bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-blue-500/50 transition-all flex flex-col overflow-hidden shadow-xl hover:-translate-y-1"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                
                <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 shadow-md">
                  {getServiceIcon(service.iconName)}
                </div>

                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">
                  {service.category}
                </div>

                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-mono font-semibold text-emerald-400 bg-zinc-950/90 px-2.5 py-1 rounded-md border border-zinc-800">
                    {service.warranty}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key Features Bullet Points */}
                <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1.5 transition-colors"
                  >
                    <span>Full Specifications</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onOpenBooking}
                    className="px-3.5 py-2 bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-blue-300 hover:text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Book Inspection
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner for Calculator / Claim Review */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-r from-blue-950/60 via-zinc-900 to-zinc-900 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">
              Instant Estimate & Code Check
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Need a Fast Roof Replacement Estimate?
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl">
              Use our interactive estimator to calculate squares, material costs, and Texas insurance deductible savings in under 60 seconds.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onOpenEstimator}
              className="w-full sm:w-auto px-6 py-3.5 bg-zinc-900 border border-zinc-700 hover:border-blue-400 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Launch Calculator</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all active:scale-95"
            >
              <span>Schedule Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Lightbox Modal */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-blue-600/20 border border-blue-500/30">
                  {getServiceIcon(activeModalService.iconName)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white uppercase">{activeModalService.title}</h3>
                  <span className="text-xs font-mono text-blue-400">{activeModalService.warranty}</span>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeModalService.fullDesc}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Engineered Standards & Code Features
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {activeModalService.features.map((feat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start space-x-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Approved Manufacturer Materials
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalService.materials.map((mat, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-medium text-blue-300">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-4">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="px-5 py-2.5 text-xs font-bold text-zinc-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setActiveModalService(null);
                    onOpenBooking();
                  }}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/20"
                >
                  Schedule This Service
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
