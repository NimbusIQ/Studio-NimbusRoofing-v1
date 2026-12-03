import React from 'react';
import { 
  Hammer, Phone, Mail, MapPin, Star, ShieldCheck, 
  ExternalLink, ArrowUp, Award, CheckCircle2, Heart
} from 'lucide-react';
import { SOCIAL_PROFILES } from '../data/roofingData';
import { NimbusLogo, LogoConcept } from './brand/LogoSystem';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  activeConcept?: LogoConcept;
}

export default function Footer({ onOpenBooking, onOpenEstimator, activeConcept = 'enterprise' }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 text-xs font-sans">
      {/* Top Banner with Quick Contact */}
      <div className="border-b border-zinc-900 bg-zinc-900/40 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-white uppercase tracking-tight">
                Storm Damage or Active Roof Leak in Collin County?
              </div>
              <div className="text-xs text-zinc-400">
                24/7 Rapid Emergency Response & Forensic Insurance Representation
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:2146126696"
              className="px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 text-emerald-400 font-mono font-bold flex items-center space-x-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>(214) 612-6696</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-md shadow-blue-500/20"
            >
              Book Free Inspection
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <NimbusLogo concept={activeConcept} variant="horizontal" theme="dark" size="sm" showBadge={false} />
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed pr-6">
              Nimbus Roofing is McKinney's premier forensic roofing contractor. Specializing in Class 4 hail resistance, storm damage claim audits, and 2021 International Residential Code (IRC 2021) compliance.
            </p>

            <div className="flex items-center space-x-2 text-amber-400">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-zinc-200 font-bold text-xs">5.0 (500+ Google Reviews)</span>
            </div>

            <div className="pt-2 text-[11px] font-mono text-zinc-500">
              Dustin Moore • Lead Forensic Inspector • McKinney, TX
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Roofing Services
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-white transition-colors">Residential Class 4 Shingles</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Storm Damage & Claims Audit</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Standing Seam Metal Roofing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Commercial TPO Membrane</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Precision Leak Diagnostics</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Seamless Gutters & Solar Fans</a></li>
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Areas Serviced
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#areas" className="hover:text-white transition-colors">Stonebridge Ranch, McKinney</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Craig Ranch, McKinney/Frisco</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Trinity Falls, McKinney</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Windsong Ranch, Prosper</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Light Farms, Celina</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Starwood, Frisco & Plano</a></li>
            </ul>
          </div>

          {/* Col 4: Profiles & Certifications */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Official Profiles
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.nimbusroofing.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 flex items-center space-x-1">
                  <span>nimbusroofing.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.google.com/maps/search/nimbus+roofing+mckinney+tx" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>Google 5-Star Reviews</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/nimbusroofing" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 flex items-center space-x-1">
                  <span>Facebook Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/nimbusroofing" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 flex items-center space-x-1">
                  <span>Instagram Feed</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://x.com/nimbusroofing" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200 flex items-center space-x-1">
                  <span>X (Twitter)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 flex items-center space-x-1">
                  <span>BBB A+ Directory</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Social Profile Strip */}
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_PROFILES.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors flex items-center space-x-1.5"
              >
                <span>{p.platform}</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors flex items-center space-x-1.5"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-xs font-mono">Back to Top</span>
          </button>
        </div>

        {/* Mandatory Nimbus iQ AI Parent Brand Footer */}
        <div className="mt-8 pt-6 border-t border-zinc-900/90 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-white">© 2025 Nimbus iQ AI, LLC</span>
            <span>|</span>
            <a href="#privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center space-x-2 text-zinc-400">
            <span>Address:</span>
            <a href="https://nimbusiq.ai" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline font-bold">nimbusiq.ai</a>
            <span>|</span>
            <a href="mailto:contact@nimbusiq.ai" className="text-zinc-300 hover:text-white">contact@nimbusiq.ai</a>
          </div>
        </div>

        {/* Local Contracting Authority & Copyright */}
        <div className="mt-4 pt-4 border-t border-zinc-900/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-mono">
          <div>
            Operating Entity: Nimbus General Contractors, LLC d/b/a Nimbus Roofing. McKinney, Collin County, TX.
          </div>
          <div className="flex items-center space-x-4">
            <span>IRC 2021 Compliant</span>
            <span>•</span>
            <span>Owens Corning Platinum</span>
            <span>•</span>
            <span>GAF Master Elite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
