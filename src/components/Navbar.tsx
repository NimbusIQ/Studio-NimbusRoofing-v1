import React, { useState } from 'react';
import { 
  Hammer, Phone, Calendar, Menu, X, Shield, Star, 
  MapPin, Award, ChevronDown, Sparkles, LayoutDashboard,
  ExternalLink, ArrowRight, Workflow, Palette
} from 'lucide-react';
import { NimbusLogo, LogoConcept } from './brand/LogoSystem';

interface NavbarProps {
  currentView: 'client' | 'admin';
  onSwitchView: (view: 'client' | 'admin') => void;
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  activeConcept?: LogoConcept;
  onOpenBrandModal?: () => void;
}

export default function Navbar({ 
  currentView, 
  onSwitchView, 
  onOpenBooking, 
  onOpenEstimator,
  activeConcept = 'enterprise',
  onOpenBrandModal
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Guidance Graph', href: '#internal-guidance-loop' },
    { label: 'Areas Serviced', href: '#areas' },
    { label: '5★ Reviews', href: '#reviews' },
    { label: 'Projects', href: '#projects' },
    { label: 'Social Feed', href: '#social' },
    { label: 'Map & Location', href: '#map' },
    { label: 'Canonical & Backlinks', href: '#backlinks' },
    { label: 'Skills & Codes', href: '#skills' },
    { label: 'Profiles', href: '#profiles' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 transition-all">
      {/* Top Notification Bar for Storm Emergency / Rating */}
      <div className="bg-gradient-to-r from-blue-950 via-zinc-900 to-blue-950 border-b border-blue-900/30 py-1.5 px-4 text-xs font-mono text-zinc-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-semibold uppercase tracking-wider">Texas Storm Dispatch Active:</span>
            <span className="hidden sm:inline text-zinc-400">McKinney & Collin County 24/7 Rapid Response</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-amber-400 font-bold">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-zinc-100 text-[11px] ml-1">5.0 (500+ Google Reviews)</span>
            </div>
            <a 
              href="tel:2146126696" 
              className="text-blue-400 hover:text-blue-300 font-bold tracking-tight transition-colors hidden md:inline-flex items-center space-x-1"
            >
              <Phone className="w-3 h-3" />
              <span>(214) 612-6696</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo - Nimbus iQ AI + Sub-Brand Nimbus Roofing */}
        <div className="flex items-center space-x-3">
          <a href="#" className="flex items-center space-x-3 group">
            <NimbusLogo concept={activeConcept} variant="horizontal" theme="dark" size="sm" showBadge={false} />
          </a>

          {/* Nimbus iQ AI Parent Brand Pill */}
          <div className="hidden lg:flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
                Nimbus iQ AI
              </span>
              <span className="px-1.5 py-0.2 rounded bg-blue-500/10 border border-blue-500/30 text-[9px] font-mono text-cyan-300">
                Vertex AI
              </span>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono">Sovereign Roofing OS</span>
          </div>

          {onOpenBrandModal && (
            <button
              onClick={onOpenBrandModal}
              title="Switch Brand Mark Concept (A: Enterprise, B: Intelligence, C: Authority, D: Sovereign Cloud)"
              className="hidden 2xl:flex items-center space-x-1 px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-[10px] font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <Palette className="w-3 h-3 text-cyan-400" />
              <span>Mark: {activeConcept}</span>
            </button>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1 text-[13px] font-medium text-zinc-300">
          {navLinks.slice(0, 6).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-zinc-900 transition-all"
            >
              {link.label}
            </a>
          ))}
          
          <div className="relative group/dropdown">
            <button className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:text-white hover:bg-zinc-900 transition-all">
              <span>More</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover/dropdown:rotate-180 transition-transform" />
            </button>
            <div className="absolute right-0 mt-1 w-56 p-2 rounded-2xl bg-zinc-900/95 backdrop-blur-xl border border-zinc-800 shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover/dropdown:opacity-100 group-hover/dropdown:translate-y-0 group-hover/dropdown:pointer-events-auto transition-all">
              {navLinks.slice(6).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/70 transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3 h-3 text-zinc-500" />
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Launch App / Dashboard Button (Required for TCM compliance) */}
          <button
            onClick={() => onSwitchView(currentView === 'client' ? 'admin' : 'client')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentView === 'admin' ? 'Public Site' : 'Launch App'}</span>
          </button>

          {/* Calculator Launcher */}
          <button
            onClick={onOpenEstimator}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 text-xs font-bold text-zinc-200 hover:text-white transition-all shadow-sm active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Estimator</span>
          </button>

          {/* Inspection CTA Button */}
          <button
            onClick={onOpenBooking}
            className="hidden md:flex items-center space-x-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-white rounded-xl text-xs font-bold tracking-tight transition-all active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>Free Inspection</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-zinc-950/95 border-b border-zinc-800 px-6 py-6 space-y-4 backdrop-blur-xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs font-semibold text-zinc-300 hover:text-white hover:border-blue-500/40 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="w-full py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 text-zinc-200"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Launch Roofing Cost Estimator</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchView(currentView === 'client' ? 'admin' : 'client');
              }}
              className="w-full py-3 bg-purple-950/40 border border-purple-800/40 text-purple-300 rounded-xl text-sm font-bold flex items-center justify-center space-x-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{currentView === 'admin' ? 'Switch to Client Website' : 'Open Nimbus CRM 2026'}</span>
            </button>
            <a
              href="tel:2146126696"
              className="w-full py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 text-emerald-400"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hotline: (214) 612-6696</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
