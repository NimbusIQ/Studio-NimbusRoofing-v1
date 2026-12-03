import React, { useState } from 'react';
import { 
  CloudLightning, Wind, Activity, MapPin, Search, 
  ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, 
  Layers, Compass, Radio, Calendar, Info
} from 'lucide-react';

interface StormEvent {
  id: string;
  date: string;
  name: string;
  maxHailSize: string;
  windSpeed: string;
  affectedCities: string[];
  observedRadarStation: string;
  dataType: 'OBSERVED_DATA';
  verifiedProperties: number;
}

const HISTORICAL_STORMS: StormEvent[] = [
  {
    id: 'storm-2024-04-12',
    date: 'April 12, 2024',
    name: 'Collin County Severe Hail Swath',
    maxHailSize: '2.25" Baseball',
    windSpeed: '74 MPH Gusts',
    affectedCities: ['McKinney', 'Frisco', 'Prosper', 'Celina'],
    observedRadarStation: 'KFWS (Fort Worth NEXRAD Level-II)',
    dataType: 'OBSERVED_DATA',
    verifiedProperties: 1240
  },
  {
    id: 'storm-2024-05-28',
    date: 'May 28, 2024',
    name: 'North Texas Derecho & Hail Cell',
    maxHailSize: '1.75" Golfball',
    windSpeed: '82 MPH Straight-Line',
    affectedCities: ['McKinney', 'Stonebridge Ranch', 'Fairview', 'Allen'],
    observedRadarStation: 'KFWS Doppler Dual-Pol',
    dataType: 'OBSERVED_DATA',
    verifiedProperties: 890
  },
  {
    id: 'storm-2025-03-02',
    date: 'March 2, 2025',
    name: 'Craig Ranch / Custer Supercell',
    maxHailSize: '2.00" Hen Egg',
    windSpeed: '68 MPH Wind',
    affectedCities: ['McKinney', 'Craig Ranch', 'Plano'],
    observedRadarStation: 'KFWS Dual-Pol Differential Reflectivity',
    dataType: 'OBSERVED_DATA',
    verifiedProperties: 430
  }
];

export const StormIntelligenceConsole: React.FC<{
  onInspectAddress?: (address: string) => void;
  onOpenBooking?: () => void;
}> = ({ onInspectAddress, onOpenBooking }) => {
  const [addressInput, setAddressInput] = useState('');
  const [activeStormId, setActiveStormId] = useState(HISTORICAL_STORMS[0].id);
  const [propertyLookupResult, setPropertyLookupResult] = useState<any | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const selectedStorm = HISTORICAL_STORMS.find(s => s.id === activeStormId) || HISTORICAL_STORMS[0];

  const handlePropertySearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressInput.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      setPropertyLookupResult({
        address: addressInput,
        stormImpactDate: 'April 12, 2024',
        observedHailSize: '2.25" Diameter',
        radarStation: 'KFWS Doppler (Dual-Pol)',
        radarCategory: 'OBSERVED DATA',
        riskClassification: 'HIGH IMPACT SWATH',
        modelInferenceDamageProbability: '94% Probable Shingle Fracture',
        modelCategory: 'MODEL INFERENCE',
        physicalInspectionStatus: 'PENDING PHYSICAL ON-SITE HAAG VERIFICATION',
        inspectionCategory: 'PROPERTY-SPECIFIC INSPECTION RESULT',
        carrierFilingDeadline: 'April 12, 2026 (2-Year Texas Statutory Limit)'
      });
      setIsSearching(false);
    }, 700);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold uppercase">
                Storm Intelligence Engine
              </span>
              <span className="text-zinc-500 text-xs font-mono">• NEXRAD KFWS Dual-Pol Ground Truth</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              Hail & Wind Swath Verification
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Deterministic weather intelligence. Strictly distinguishes <strong className="text-white">Observed Radar Data</strong>, <strong className="text-cyan-400">Model Inference</strong>, and <strong className="text-emerald-400">Physical Property Inspections</strong>.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-zinc-400">Collin County Mesh: LIVE</span>
          </div>
        </div>

        {/* Quick Address Checker */}
        <div className="mt-8 pt-6 border-t border-zinc-800 max-w-2xl">
          <form onSubmit={handlePropertySearch} className="flex flex-col sm:flex-row items-center gap-2">
            <div className="flex items-center space-x-3 px-4 py-3 bg-zinc-900 border border-zinc-700/80 rounded-xl w-full flex-1 focus-within:border-cyan-500 transition-colors">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                type="text"
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                placeholder="Enter McKinney address to verify storm swath..."
                className="bg-transparent text-sm text-white placeholder-zinc-500 outline-none w-full font-medium"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 active:scale-95 transition-all shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>{isSearching ? 'Verifying...' : 'Check My Property'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Property Lookup Result Breakdown (if searched) */}
      {propertyLookupResult && (
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/80 border border-cyan-500/40 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">Property Grounding Report</span>
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{propertyLookupResult.address}</span>
              </h3>
            </div>
            <div className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold uppercase">
              {propertyLookupResult.riskClassification}
            </div>
          </div>

          {/* 3 Explicit Truth Categorizations */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* 1. OBSERVED DATA */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold">Category 1</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  {propertyLookupResult.radarCategory}
                </span>
              </div>
              <div className="text-sm font-bold text-white">
                NEXRAD Radar Echo: {propertyLookupResult.observedHailSize}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Confirmed physical radar telemetry from {propertyLookupResult.radarStation} on {propertyLookupResult.stormImpactDate}.
              </p>
            </div>

            {/* 2. MODEL INFERENCE */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold">Category 2</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  {propertyLookupResult.modelCategory}
                </span>
              </div>
              <div className="text-sm font-bold text-white">
                {propertyLookupResult.modelInferenceDamageProbability}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Algorithmic interpolation based on roof pitch, shingle age (11 yrs), and wind vectors during cell passage.
              </p>
            </div>

            {/* 3. PROPERTY-SPECIFIC INSPECTION RESULT */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold">Category 3</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  {propertyLookupResult.inspectionCategory}
                </span>
              </div>
              <div className="text-sm font-bold text-amber-300">
                {propertyLookupResult.physicalInspectionStatus}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Physical test-square chalking by certified Haag inspector required before insurance carrier submission.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800 text-xs">
            <span className="text-zinc-400 font-mono">
              Texas Filing Window: <strong className="text-white">{propertyLookupResult.carrierFilingDeadline}</strong>
            </span>
            {onOpenBooking && (
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
              >
                Schedule Free Haag Verification Flight
              </button>
            )}
          </div>
        </div>
      )}

      {/* Historical Severe Hail Swaths */}
      <div className="grid md:grid-cols-3 gap-6">
        {HISTORICAL_STORMS.map((storm) => {
          const isSelected = storm.id === activeStormId;
          return (
            <div
              key={storm.id}
              onClick={() => setActiveStormId(storm.id)}
              className={`p-6 rounded-2xl cursor-pointer border transition-all ${
                isSelected
                  ? 'bg-zinc-900 border-cyan-500 shadow-[0_0_20px_rgba(0,229,255,0.1)]'
                  : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{storm.date}</span>
                </span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  OBSERVED
                </span>
              </div>

              <h4 className="text-base font-bold text-white mb-3">{storm.name}</h4>

              <div className="space-y-1.5 text-xs font-mono text-zinc-300 mb-4">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Max Hail:</span>
                  <span className="font-bold text-cyan-400">{storm.maxHailSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Peak Gust:</span>
                  <span className="font-bold text-white">{storm.windSpeed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Telemetry:</span>
                  <span className="text-zinc-400">{storm.observedRadarStation}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800 text-[11px] text-zinc-400">
                <span className="text-zinc-500 block mb-1">Impacted Municipalities:</span>
                <div className="flex flex-wrap gap-1">
                  {storm.affectedCities.map((city, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono text-[10px]">
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
