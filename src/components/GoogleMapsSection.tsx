import React, { useState } from 'react';
import { 
  MapPin, Navigation, Compass, Phone, Clock, Star, 
  ExternalLink, Layers, ZoomIn, ZoomOut, ShieldCheck, CheckCircle2
} from 'lucide-react';

export default function GoogleMapsSection() {
  const [activePin, setActivePin] = useState<number | null>(0);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const mapPins = [
    {
      id: 0,
      title: 'Nimbus Roofing Headquarters',
      type: 'Headquarters',
      address: 'McKinney, TX 75070',
      coords: '33.2799938, -96.6148886',
      status: 'Main Operations Hub & Dispatch',
      x: '52%',
      y: '48%',
      isHQ: true
    },
    {
      id: 1,
      title: 'Stonebridge Ranch Active Crew',
      type: 'Active Job Site',
      address: 'Stonebridge Dr, McKinney TX',
      status: 'Class 4 Shingle Installation (48 SQ)',
      x: '38%',
      y: '35%',
      isHQ: false
    },
    {
      id: 2,
      title: 'Craig Ranch Storm Assessment',
      type: 'Drone Survey',
      address: 'Craig Ranch Pkwy, McKinney TX',
      status: 'Haag Forensic Hail Inspection',
      x: '64%',
      y: '62%',
      isHQ: false
    },
    {
      id: 3,
      title: 'Windsong Ranch Estate',
      type: 'Completed Build',
      address: 'Fishtrap Rd, Prosper TX',
      status: '24-Ga Standing Seam Metal',
      x: '25%',
      y: '22%',
      isHQ: false
    },
    {
      id: 4,
      title: 'Starwood Luxury Roof',
      type: 'Completed Build',
      address: 'Starwood Dr, Frisco TX',
      status: 'Designer Shingle & Copper Flashing',
      x: '20%',
      y: '70%',
      isHQ: false
    }
  ];

  return (
    <section id="map" className="py-24 bg-zinc-950/90 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Location & Google Maps Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Google Maps Location. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                McKinney HQ & Dispatch
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Centrally situated in McKinney to provide under 60-minute emergency storm response across all Collin and North Denton County communities.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMapType(mapType === 'roadmap' ? 'satellite' : 'roadmap')}
              className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono font-bold text-zinc-300 flex items-center space-x-2 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>Mode: {mapType === 'roadmap' ? 'Standard Grid' : 'Satellite Imagery'}</span>
            </button>
            <a
              href="https://www.google.com/maps/search/nimbus+roofing+mckinney+tx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md shadow-blue-500/20 transition-all"
            >
              <span>Open in Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Map Visual Stage + Business Card */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Map Visual Stage */}
          <div className="lg:col-span-8 rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden relative min-h-[460px] shadow-2xl flex flex-col justify-between p-6">
            {/* Visual Background map simulation */}
            <div 
              className={`absolute inset-0 transition-all duration-700 ${
                mapType === 'satellite'
                  ? 'bg-zinc-950 opacity-90'
                  : 'bg-zinc-950 opacity-100'
              }`}
            >
              {/* Map grid lines & roads simulation */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
              
              {/* Highway Arteries */}
              <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-blue-500/20 transform -rotate-12" title="US-75 Central Expressway" />
              <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-cyan-500/20 transform rotate-3" title="US-380 / University Dr" />
              <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-amber-500/20 transform rotate-6" title="Sam Rayburn Tollway / SH-121" />
              
              {/* Radial Dispatch Zone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-blue-500/20 bg-blue-500/5 animate-pulse pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-cyan-500/10 pointer-events-none" />
            </div>

            {/* Top Map Controls Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="px-3.5 py-1.5 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="font-bold text-white">Live Service Dispatch GPS</span>
              </div>

              <div className="px-3 py-1 rounded-xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-400">
                Coords: 33.2799938, -96.6148886
              </div>
            </div>

            {/* Interactive Pins on Map */}
            <div className="absolute inset-0 z-10 pointer-events-auto">
              {mapPins.map((pin) => (
                <div
                  key={pin.id}
                  style={{ top: pin.y, left: pin.x }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  onClick={() => setActivePin(pin.id)}
                >
                  <div className="relative flex items-center justify-center">
                    {pin.isHQ ? (
                      <div className="w-10 h-10 rounded-2xl bg-blue-600 border-2 border-white flex items-center justify-center text-white shadow-[0_0_25px_rgba(37,99,235,0.8)] animate-bounce">
                        <MapPin className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-xl bg-zinc-900 border border-blue-400/60 flex items-center justify-center text-blue-400 shadow-md group-hover:scale-125 transition-transform">
                        <MapPin className="w-4 h-4" />
                      </div>
                    )}

                    {/* Tooltip on Hover / Active */}
                    {(activePin === pin.id || pin.isHQ) && (
                      <div className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-zinc-950/95 border border-zinc-800 text-center shadow-xl whitespace-nowrap pointer-events-none">
                        <div className="text-[11px] font-bold text-white">{pin.title}</div>
                        <div className="text-[9px] font-mono text-blue-400">{pin.status}</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Legend Overlay */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md -mx-6 -mb-6 p-4 rounded-b-3xl">
              <div className="flex items-center space-x-4 text-[11px] font-mono text-zinc-400">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-blue-500"></span>
                  <span>HQ Operations</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-zinc-700"></span>
                  <span>Active Crew Units</span>
                </span>
              </div>

              <div className="text-[11px] font-mono text-emerald-400 font-semibold">
                Average Dispatch Time: &lt;45 Minutes
              </div>
            </div>
          </div>

          {/* Right Google Business Profile Card */}
          <div className="lg:col-span-4 rounded-3xl bg-zinc-900/90 border border-zinc-800 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-2xl backdrop-blur-xl">
            <div className="space-y-4">
              {/* Card Header with Google 5-Star Badge */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                    Google Business Listing
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">Nimbus Roofing</h3>
                  <p className="text-xs text-zinc-400">Roofing Contractor • McKinney, TX</p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Star className="w-5 h-5 fill-amber-400" />
                </div>
              </div>

              {/* Rating row */}
              <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-black text-white font-mono">5.0</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-400">500+ Google Reviews</span>
              </div>

              {/* Contact and Operational Hours */}
              <div className="space-y-3 text-xs text-zinc-300">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">McKinney Headquarters</div>
                    <div className="text-zinc-400">McKinney, TX 75070 (Collin County)</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Phone & Emergency Hotline</div>
                    <a href="tel:2146126696" className="text-blue-400 font-mono hover:underline">
                      (214) 612-6696
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Operating Hours</div>
                    <div className="text-zinc-400 font-mono">Mon–Sat: 7:00 AM – 7:00 PM</div>
                    <div className="text-emerald-400 font-mono text-[11px]">24/7 Emergency Storm Tarping</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direction and Maps Links */}
            <div className="space-y-2 pt-4 border-t border-zinc-800">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Nimbus+Roofing+McKinney+TX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow-md shadow-blue-500/20"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Driving Directions</span>
              </a>

              <a
                href="https://www.google.com/maps/search/nimbus+roofing+mckinney+tx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <span>View Full Google Business Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
