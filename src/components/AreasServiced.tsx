import React, { useState } from 'react';
import { AREAS_SERVICED, NeighborhoodItem } from '../data/roofingData';
import { 
  MapPin, CheckCircle2, Shield, Search, ArrowRight, 
  Building, Navigation, Compass, AlertCircle
} from 'lucide-react';

interface AreasServicedProps {
  onOpenBooking: () => void;
}

export default function AreasServiced({ onOpenBooking }: AreasServicedProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<NeighborhoodItem>(AREAS_SERVICED[0]);

  const filteredAreas = AREAS_SERVICED.filter((area) => 
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.zip.includes(searchQuery)
  );

  return (
    <section id="areas" className="py-24 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>North Texas Service Coverage</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Areas Serviced In <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                McKinney & Collin County
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              We specialize in local municipal building codes, HOA architectural review criteria, and localized storm corridors across McKinney, Frisco, Prosper, Celina, Plano, and Allen.
            </p>
          </div>

          {/* Quick Search */}
          <div className="w-full md:w-80">
            <div className="flex items-center space-x-3 px-4 py-3 bg-zinc-900/90 border border-zinc-800 rounded-2xl focus-within:border-blue-500 transition-colors">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search neighborhood or zip..."
                className="bg-transparent text-xs text-white placeholder-zinc-500 outline-none w-full font-mono"
              />
            </div>
          </div>
        </div>

        {/* Interactive Master Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Neighborhood List */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredAreas.map((area, idx) => {
              const isSelected = selectedNeighborhood.name === area.name;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedNeighborhood(area)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500/60 shadow-lg shadow-blue-500/10'
                      : 'bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${isSelected ? 'bg-blue-400 animate-pulse' : 'bg-zinc-600'}`} />
                      <h4 className="font-bold text-sm text-white">{area.name}</h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded-md border border-zinc-800">
                      {area.zip}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                    <span>{area.city}</span>
                    <span className="font-mono text-emerald-400 font-semibold">{area.completedRoofs}+ Roofs</span>
                  </div>
                </div>
              );
            })}

            {filteredAreas.length === 0 && (
              <div className="p-8 text-center rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-2">
                <AlertCircle className="w-6 h-6 text-zinc-500 mx-auto" />
                <div className="text-sm text-zinc-300 font-bold">No exact match found</div>
                <p className="text-xs text-zinc-500">We service all addresses in Collin, Denton, and Dallas counties. Call us directly for rapid dispatch.</p>
              </div>
            )}
          </div>

          {/* Right Detailed Neighborhood Intelligence Panel */}
          <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            {/* Top Badge & Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-6">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-400 text-[10px] font-mono font-bold uppercase tracking-wider border border-blue-500/30">
                    {selectedNeighborhood.tag}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">Zip: {selectedNeighborhood.zip}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  {selectedNeighborhood.name}
                </h3>
                <div className="text-xs font-mono text-zinc-400 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>{selectedNeighborhood.city} • Collin County</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-center">
                <div className="text-2xl font-black text-emerald-400 font-mono">
                  {selectedNeighborhood.completedRoofs}
                </div>
                <div className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">Completed Roofs</div>
              </div>
            </div>

            {/* Neighborhood Narrative */}
            <p className="text-sm text-zinc-300 leading-relaxed">
              {selectedNeighborhood.description}
            </p>

            {/* Local Technical Specifications */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold flex items-center space-x-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Primary Material Standard</span>
                </div>
                <div className="text-xs font-semibold text-white">
                  {selectedNeighborhood.popularMaterial}
                </div>
                <div className="text-[11px] text-zinc-500">HOA approved colors & class 4 hail rating</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center space-x-1.5">
                  <Building className="w-3.5 h-3.5" />
                  <span>Local Municipal Code Directives</span>
                </div>
                <div className="text-xs font-semibold text-white">
                  {selectedNeighborhood.codeNotes}
                </div>
                <div className="text-[11px] text-zinc-500">100% inspected and passed before final sign-off</div>
              </div>
            </div>

            {/* Dispatch Call to Action */}
            <div className="p-5 rounded-2xl bg-blue-950/30 border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-center sm:text-left">
                <div className="text-xs font-bold text-white uppercase">Live in {selectedNeighborhood.name}?</div>
                <div className="text-xs text-zinc-400">Get a free same-day drone inspection & storm hail damage assessment.</div>
              </div>
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 shrink-0 transition-all shadow-md shadow-blue-500/20"
              >
                <span>Request Inspection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
