import React, { useState } from 'react';
import { BACKLINK_CITATIONS, BacklinkCitation } from '../data/roofingData';
import { 
  Link2, ShieldCheck, FileCode2, ExternalLink, Sparkles, 
  CheckCircle2, Copy, Check, Globe, Image as ImageIcon
} from 'lucide-react';

export default function ImageCanonicalBacklinks() {
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [activeTab, setActiveTab] = useState<'backlinks' | 'canonical' | 'jsonld'>('backlinks');

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "name": "Nimbus Roofing",
    "image": [
      "https://www.nimbusroofing.com/assets/images/nimbus_completed_roof.png",
      "https://www.nimbusroofing.com/assets/images/nimbus_drone_inspect.jpg",
      "https://www.nimbusroofing.com/assets/images/nimbus_standing_seam.jpg"
    ],
    "@id": "https://www.nimbusroofing.com/#contractor",
    "url": "https://www.nimbusroofing.com",
    "telephone": "+1-214-612-6696",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Stonebridge Ranch & Craig Ranch Corridor",
      "addressLocality": "McKinney",
      "addressRegion": "TX",
      "postalCode": "75070",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.2799938,
      "longitude": -96.6148886
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "07:00",
      "closes": "19:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "512"
    },
    "areaServed": [
      "McKinney, TX",
      "Frisco, TX",
      "Prosper, TX",
      "Celina, TX",
      "Plano, TX",
      "Allen, TX"
    ]
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonLdData, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <section id="backlinks" className="py-24 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Link2 className="w-3.5 h-3.5" />
              <span>SEO Integrity & Citations</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Image Canonical & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Verified Authority Backlinks
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Every project photograph, technical specification, and contractor credential maintains strict canonical indexing and verified directory backlinks.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center space-x-2 p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 shrink-0">
            <button
              onClick={() => setActiveTab('backlinks')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'backlinks'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Authoritative Backlinks
            </button>
            <button
              onClick={() => setActiveTab('canonical')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'canonical'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Image Canonicals
            </button>
            <button
              onClick={() => setActiveTab('jsonld')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'jsonld'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              JSON-LD Schema
            </button>
          </div>
        </div>

        {/* Tab 1: Authoritative Backlinks */}
        {activeTab === 'backlinks' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {BACKLINK_CITATIONS.map((cite, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
                      {cite.category}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">{cite.authority}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {cite.name}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {cite.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-500 truncate max-w-[180px]">
                    {cite.domain}
                  </span>
                  <a
                    href={cite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                  >
                    <span>Inspect Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Image Canonicals */}
        {activeTab === 'canonical' && (
          <div className="grid md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                <img
                  src="/src/assets/images/nimbus_completed_roof_1781030229901.png"
                  alt="Nimbus completed roof in Stonebridge Ranch"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-white uppercase">Canonical Asset: Primary Residential</div>
                <div className="font-mono text-zinc-400 text-[11px] break-all bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                  https://www.nimbusroofing.com/cdn/images/residential-stonebridge-class4.png
                </div>
                <div className="text-zinc-500 text-[11px]">Alt-text: "Owens Corning Duration Flex Onyx Black Class 4 Roof in McKinney TX"</div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                <img
                  src="/src/assets/images/nimbus_drone_inspect_1788270869576.jpg"
                  alt="Nimbus drone inspection in Prosper TX"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-white uppercase">Canonical Asset: Drone Photogrammetry</div>
                <div className="font-mono text-zinc-400 text-[11px] break-all bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                  https://www.nimbusroofing.com/cdn/images/drone-aerial-inspection-4k.jpg
                </div>
                <div className="text-zinc-500 text-[11px]">Alt-text: "4K Aerial drone roof storm damage inspection report in Collin County"</div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                <img
                  src="/src/assets/images/nimbus_standing_seam_1788270899661.jpg"
                  alt="Nimbus Standing Seam Metal Roof"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-white uppercase">Canonical Asset: Standing Seam Metal</div>
                <div className="font-mono text-zinc-400 text-[11px] break-all bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                  https://www.nimbusroofing.com/cdn/images/standing-seam-24ga-matte-charcoal.jpg
                </div>
                <div className="text-zinc-500 text-[11px]">Alt-text: "Architectural 24-gauge standing seam matte charcoal metal roof in Frisco TX"</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: JSON-LD Schema */}
        {activeTab === 'jsonld' && (
          <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-4 shadow-2xl animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileCode2 className="w-5 h-5 text-cyan-400" />
                <span className="font-mono text-xs font-bold text-white uppercase">
                  schema.org / RoofingContractor Structured JSON-LD
                </span>
              </div>
              <button
                onClick={handleCopySchema}
                className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs font-mono font-bold text-zinc-200 rounded-xl flex items-center space-x-1.5 transition-colors"
              >
                {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                <span>{copiedSchema ? 'Copied to Clipboard' : 'Copy JSON-LD'}</span>
              </button>
            </div>

            <pre className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-xs font-mono text-cyan-300 overflow-x-auto max-h-96 custom-scrollbar leading-relaxed">
              {JSON.stringify(jsonLdData, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
