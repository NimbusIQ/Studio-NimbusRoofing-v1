import React from 'react';
import { 
  Sparkles, Camera, CloudLightning, FileText, UserCheck, 
  MessageSquare, Compass, Shield, ArrowRight, LayoutGrid, Palette, Check,
  Globe, Cpu, HardHat, PhoneCall, DollarSign, Monitor
} from 'lucide-react';
import { LogoConcept } from '../brand/LogoSystem';

export type WebsiteMode = 
  | 'public' 
  | 'mockup'
  | 'claims_os'
  | 'superroofer'
  | 'nancy'
  | 'dns'
  | 'pipeline'
  | 'inspection' 
  | 'storm' 
  | 'customer' 
  | 'report' 
  | 'router' 
  | 'brand';

interface ExperienceControllerBarProps {
  currentMode: WebsiteMode;
  onSelectMode: (mode: WebsiteMode) => void;
  activeConcept: LogoConcept;
  onOpenBrandModal: () => void;
  onToggleCrmOs: () => void;
}

export const ExperienceControllerBar: React.FC<ExperienceControllerBarProps> = ({
  currentMode,
  onSelectMode,
  activeConcept,
  onOpenBrandModal,
  onToggleCrmOs
}) => {
  const modes: { id: WebsiteMode; label: string; icon: any; badge?: string }[] = [
    { id: 'public', label: 'Public Site', icon: LayoutGrid },
    { id: 'mockup', label: 'Dusk Hero Mockup', icon: Monitor, badge: 'New' },
    { id: 'claims_os', label: 'Commission & Claims OS', icon: DollarSign, badge: 'Worksheet' },
    { id: 'superroofer', label: 'Super Roofer OS', icon: HardHat, badge: 'Supplement' },
    { id: 'nancy', label: 'Nancy Echo-Win', icon: PhoneCall, badge: 'Voice AI' },
    { id: 'dns', label: 'Cloudflare & DNSSEC', icon: Globe, badge: 'GoDaddy' },
    { id: 'pipeline', label: 'Master Agent Engine', icon: Cpu, badge: '8-Gate' },
    { id: 'inspection', label: '9-Point Inspection', icon: Camera, badge: '9-Pt' },
    { id: 'storm', label: 'Storm Intel', icon: CloudLightning, badge: 'KFWS' },
    { id: 'customer', label: 'Customer Portal', icon: UserCheck },
    { id: 'report', label: 'Forensic Reports', icon: FileText, badge: 'Haag' },
    { id: 'router', label: 'Intent Router', icon: MessageSquare, badge: 'Agent' },
    { id: 'brand', label: 'Logo System', icon: Palette, badge: 'A/B/C/D' },
  ];

  return (
    <div className="bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/80 sticky top-[73px] z-40 px-4 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Mode Switcher Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-0.5">
          <div className="hidden lg:flex items-center space-x-2 mr-2 text-zinc-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="uppercase font-bold text-zinc-300">Website Agent:</span>
          </div>

          {modes.map((m) => {
            const Icon = m.icon;
            const isActive = currentMode === m.id;

            return (
              <button
                key={m.id}
                onClick={() => onSelectMode(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center space-x-1.5 shrink-0 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20'
                    : 'bg-zinc-900/60 text-zinc-400 border border-zinc-800/80 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                <span>{m.label}</span>
                {m.badge && (
                  <span className={`px-1 py-0.2 rounded text-[9px] ${
                    isActive ? 'bg-cyan-400 text-zinc-950' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {m.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Journey Stepper & CRM Switch */}
        <div className="flex items-center space-x-3">
          {/* Active Logo Indicator & Switcher Button */}
          <button
            onClick={onOpenBrandModal}
            className="px-2.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-xs font-mono text-zinc-300 hover:text-white flex items-center space-x-1.5 transition-colors"
          >
            <Palette className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline text-zinc-500">Logo:</span>
            <span className="capitalize font-bold text-cyan-400">{activeConcept}</span>
          </button>

          {/* CRM / Sovereign OS Switch */}
          <button
            onClick={onToggleCrmOs}
            className="px-3 py-1.5 rounded-xl bg-blue-600/10 border border-blue-500/30 hover:border-blue-400 text-xs font-mono font-bold text-blue-300 flex items-center space-x-1.5 transition-all"
          >
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Sovereign CRM OS</span>
          </button>
        </div>
      </div>
    </div>
  );
};
