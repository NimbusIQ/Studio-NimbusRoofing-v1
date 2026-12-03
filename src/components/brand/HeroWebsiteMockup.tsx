import React, { useState } from 'react';
import { 
  ShieldCheck, Star, ArrowRight, Sparkles, CheckCircle2, 
  ExternalLink, Lock, RotateCw, Monitor, Tablet, Smartphone,
  Copy, Check, Phone, Eye, Maximize2, X
} from 'lucide-react';
import { NimbusLogo } from './LogoSystem';

interface HeroWebsiteMockupProps {
  onOpenBooking?: () => void;
  onSelectCloudConcept?: () => void;
  isApplied?: boolean;
}

export const HeroWebsiteMockup: React.FC<HeroWebsiteMockupProps> = ({
  onOpenBooking,
  onSelectCloudConcept,
  isApplied = false
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isFullscreenModal, setIsFullscreenModal] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');

  const duskHomeImg = "/src/assets/images/modern_home_dusk_1790296391660.jpg";

  const handleCopyTokens = () => {
    const tokens = `/* Nimbus Modern Dusk Website Mockup Specs */
Headline: "Protecting Your Home, Rain or Shine"
Gradient: from-cyan-300 via-cyan-400 to-sky-400
Subheadline: "Your Trusted Roofing Experts"
CTA: "Learn More" (Frosted Glass with 0 0 30px rgba(0,229,255,0.35) Glow)
Header Button: Frosted Glass "Contact" (bg-white/10 backdrop-blur-md border border-white/20)
Logo Mark: Nimbus Sovereign Cloud (Stylized Cyan/Blue Outline)
Background: Modern Luxury Architectural Home at Dusk/Night`;
    navigator.clipboard.writeText(tokens);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const renderMockupContent = (isModal = false) => (
    <div className="relative w-full rounded-2xl overflow-hidden border border-zinc-700/80 bg-zinc-950 shadow-2xl flex flex-col font-sans">
      {/* Desktop Window Controls Bar */}
      <div className="bg-zinc-900/95 backdrop-blur-md px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between gap-3 select-none">
        {/* Window control dots */}
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/90 border border-red-600/40"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/90 border border-amber-600/40"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/90 border border-emerald-600/40"></div>
        </div>

        {/* Browser URL Bar */}
        <div className="flex items-center space-x-2 px-4 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs font-mono text-zinc-300 max-w-sm w-full mx-auto justify-center shadow-inner">
          <Lock className="w-3 h-3 text-cyan-400" />
          <span className="text-zinc-500">https://</span>
          <span className="text-zinc-200 font-medium">nimbusroofing.com</span>
          <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1 rounded ml-1">200 OK</span>
        </div>

        {/* Right window actions */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => !isModal && setIsFullscreenModal(true)}
            title="Expand Preview"
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Website Viewport Canvas */}
      <div className={`relative w-full overflow-hidden transition-all duration-300 ${
        isModal 
          ? 'min-h-[640px]' 
          : deviceMode === 'mobile' 
            ? 'max-w-[420px] mx-auto min-h-[580px]' 
            : deviceMode === 'tablet' 
              ? 'max-w-[760px] mx-auto min-h-[540px]' 
              : 'min-h-[500px] lg:min-h-[560px]'
      }`}>
        {/* Background Image: Modern Architectural Home at Dusk/Night */}
        <img
          src={duskHomeImg}
          alt="Modern luxury home at dusk twilight with illuminated architectural roofline"
          className="absolute inset-0 w-full h-full object-cover object-center transform scale-100 filter brightness-[0.88] contrast-[1.08]"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Dusk Night Atmospheric Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-at-c from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

        {/* Website Header Bar */}
        <header className="relative z-20 px-4 sm:px-8 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-black/20">
          {/* Brand Logo with Stylized Cyan Cloud */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <NimbusLogo concept="cloud" variant="horizontal" theme="dark" size={deviceMode === 'mobile' ? 'xs' : 'sm'} />
          </div>

          {/* Desktop Navigation Links */}
          {deviceMode !== 'mobile' && (
            <nav className="hidden md:flex items-center space-x-6 text-xs font-medium text-zinc-200">
              {['Home', 'Services', 'About', 'Projects', 'Reviews'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveNav(item)}
                  className={`transition-colors relative py-1 ${
                    activeNav === item 
                      ? 'text-cyan-400 font-semibold' 
                      : 'hover:text-cyan-300 text-zinc-300'
                  }`}
                >
                  {item}
                  {activeNav === item && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#00E5FF]"></span>
                  )}
                </button>
              ))}
            </nav>
          )}

          {/* Frosted Glass "Contact" Button */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onOpenBooking && onOpenBooking()}
              className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 active:scale-95 border border-white/25 backdrop-blur-md shadow-lg transition-all duration-200 flex items-center space-x-1.5"
            >
              <span>Contact</span>
              <ArrowRight className="w-3 h-3 text-cyan-400" />
            </button>
          </div>
        </header>

        {/* Hero Section Content */}
        <div className="relative z-10 px-4 sm:px-10 py-12 sm:py-16 md:py-20 flex flex-col justify-center max-w-3xl space-y-6 text-left">
          {/* Verified Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-cyan-400/40 backdrop-blur-xl text-cyan-300 text-[11px] font-mono font-semibold tracking-wider uppercase w-fit shadow-[0_0_15px_rgba(0,229,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>North Texas Storm Restoration Master</span>
          </div>

          {/* Hero Headlines */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.05] drop-shadow-xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-400 drop-shadow-[0_0_30px_rgba(0,229,255,0.45)]">
                Protecting
              </span>{' '}
              Your Home, <br className="hidden sm:inline" />
              Rain or Shine
            </h1>
            <p className="text-lg sm:text-2xl font-semibold text-cyan-200/90 tracking-tight font-sans">
              Your Trusted Roofing Experts
            </p>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed pt-1 drop-shadow-md">
              Combining Haag-certified forensic drone inspections, Class 4 hail impact resilience, and IRC 2021 Texas code standards to safeguard North Texas properties.
            </p>
          </div>

          {/* Frosted Glass Call-to-Action Buttons with Cyan Glow */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {/* "Learn More" Frosted Glass Button with Ambient Glow */}
            <button
              onClick={() => onOpenBooking && onOpenBooking()}
              className="px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-cyan-500/25 hover:bg-cyan-500/40 active:scale-95 border border-cyan-400/60 backdrop-blur-xl shadow-[0_0_30px_rgba(0,229,255,0.35)] transition-all duration-300 flex items-center space-x-2 group cursor-pointer"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 text-cyan-300 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Secondary Frosted Glass CTA */}
            <a
              href="tel:2146126696"
              className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white/90 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 backdrop-blur-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>(214) 612-6696</span>
            </a>
          </div>

          {/* Trust Ticker / Feature Badges */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-white/15 max-w-lg">
            <div className="flex items-center space-x-2 text-[11px] text-zinc-200">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
              <span>5.0 Star Rated (500+ Reviews)</span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-zinc-200">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Class 4 Hail Certified</span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-zinc-200 col-span-2 sm:col-span-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>100% Free Haag Inspection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Interactive Controls Header Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-wider">
              Flagship Website Mockup
            </span>
            <span className="text-zinc-400 text-xs font-mono">• Dusk Modern Architecture</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center space-x-2">
            <span>Desktop Hero Mockup: "Protecting Your Home, Rain or Shine"</span>
          </h3>
          <p className="text-xs text-zinc-400 max-w-xl">
            Sleek desktop window chrome with standard controls, frosted glass contact button, glowing cyan gradient headline, and modern dusk home backdrop.
          </p>
        </div>

        {/* Viewport & Action Controls */}
        <div className="flex items-center space-x-2 flex-wrap gap-2">
          {/* Device switcher */}
          <div className="p-1 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center space-x-1">
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`p-1.5 rounded-lg text-xs transition-colors flex items-center space-x-1 ${
                deviceMode === 'desktop' ? 'bg-cyan-500/20 text-cyan-400 font-bold' : 'text-zinc-400 hover:text-white'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono">16:9</span>
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`p-1.5 rounded-lg text-xs transition-colors flex items-center space-x-1 ${
                deviceMode === 'tablet' ? 'bg-cyan-500/20 text-cyan-400 font-bold' : 'text-zinc-400 hover:text-white'
              }`}
              title="Tablet View"
            >
              <Tablet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono">Tablet</span>
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`p-1.5 rounded-lg text-xs transition-colors flex items-center space-x-1 ${
                deviceMode === 'mobile' ? 'bg-cyan-500/20 text-cyan-400 font-bold' : 'text-zinc-400 hover:text-white'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono">Mobile</span>
            </button>
          </div>

          {/* Copy Spec Tokens */}
          <button
            onClick={handleCopyTokens}
            className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 border border-zinc-700 flex items-center space-x-1.5 transition-colors"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{copiedCode ? 'Specs Copied!' : 'Copy Specs'}</span>
          </button>

          {/* Apply Concept Button */}
          {onSelectCloudConcept && (
            <button
              onClick={onSelectCloudConcept}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-lg active:scale-95 ${
                isApplied
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 shadow-cyan-500/20'
              }`}
            >
              {isApplied ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isApplied ? 'Cyan Cloud Applied' : 'Apply Cloud Logo'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Mockup Container */}
      <div className="p-4 sm:p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 shadow-2xl backdrop-blur-md">
        {renderMockupContent(false)}
      </div>

      {/* Fullscreen Interactive Modal */}
      {isFullscreenModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl p-4 sm:p-8 flex items-center justify-center overflow-y-auto">
          <div className="relative w-full max-w-6xl">
            <button
              onClick={() => setIsFullscreenModal(false)}
              className="absolute -top-12 right-0 p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-full border border-zinc-700 flex items-center space-x-1.5 px-3 text-xs font-mono"
            >
              <X className="w-4 h-4" />
              <span>Close Fullscreen</span>
            </button>
            {renderMockupContent(true)}
          </div>
        </div>
      )}
    </div>
  );
};
