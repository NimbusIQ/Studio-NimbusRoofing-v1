import React from 'react';

export type LogoConcept = 'enterprise' | 'intelligence' | 'authority' | 'cloud';
export type LogoVariant = 'horizontal' | 'stacked' | 'symbol';
export type LogoTheme = 'dark' | 'light' | 'mono-white' | 'mono-black';

interface NimbusLogoProps {
  concept?: LogoConcept;
  variant?: LogoVariant;
  theme?: LogoTheme;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
}

/**
 * Concept A — Nimbus Enterprise
 * Geometric N + roof plane + aerodynamic cloud contour.
 * Flat/vector-first, clean crisp lines, enterprise software feel.
 */
export const EnterpriseSymbol: React.FC<{ className?: string; monoColor?: string }> = ({ 
  className = "w-8 h-8", 
  monoColor 
}) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <defs>
      <linearGradient id="ent-roof-grad" x1="6" y1="42" x2="36" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#38BDF8" />
      </linearGradient>
      <linearGradient id="ent-cloud-grad" x1="18" y1="20" x2="44" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00E5FF" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
    </defs>
    {/* Left Vertical Pillar / Architectural Rafter */}
    <path 
      d="M8 40V14L16 6V32L8 40Z" 
      fill={monoColor || "url(#ent-roof-grad)"} 
    />
    {/* Main Diagonal Roof Plane forming the 'N' spine */}
    <path 
      d="M16 6L32 30V10L40 6V36L32 44L16 20V6Z" 
      fill={monoColor || "#2563EB"} 
    />
    {/* Aerodynamic Nimbus Cloud / Rafter Wedge Overlap */}
    <path 
      d="M24 16L38 6L40 10L28 22L24 16Z" 
      fill={monoColor || "url(#ent-cloud-grad)"} 
      opacity={monoColor ? "0.9" : "1"}
    />
    {/* Base Eave Grounding Line */}
    <path 
      d="M6 42H42V45H6V42Z" 
      fill={monoColor || "#38BDF8"} 
      opacity={monoColor ? "0.6" : "0.8"}
    />
  </svg>
);

/**
 * Concept B — Nimbus Intelligence
 * Abstract N constructed from two roof pitches (gable slopes), 
 * with negative space framing a data/AI node and floating cloud apex.
 */
export const IntelligenceSymbol: React.FC<{ className?: string; monoColor?: string }> = ({ 
  className = "w-8 h-8", 
  monoColor 
}) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <defs>
      <linearGradient id="intel-grad-1" x1="4" y1="38" x2="24" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E40AF" />
        <stop offset="100%" stopColor="#00E5FF" />
      </linearGradient>
      <linearGradient id="intel-grad-2" x1="24" y1="12" x2="44" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    {/* Left Gable Slope of the N */}
    <path 
      d="M6 38L22 10H27L11 38H6Z" 
      fill={monoColor || "url(#intel-grad-1)"} 
    />
    {/* Right Gable Slope of the N */}
    <path 
      d="M21 38L37 10H42L26 38H21Z" 
      fill={monoColor || "url(#intel-grad-2)"} 
    />
    {/* Central Connecting Data Node / Ridge Cap Matrix */}
    <circle 
      cx="24" 
      cy="24" 
      r="4" 
      fill={monoColor || "#00E5FF"} 
    />
    <path 
      d="M22 6L24 3L26 6L24 9L22 6Z" 
      fill={monoColor || "#38BDF8"} 
    />
    {/* Negative Space Precision Crossline */}
    <path 
      d="M14 24H34" 
      stroke={monoColor || "#93C5FD"} 
      strokeWidth="2" 
      strokeDasharray="2 2"
      opacity="0.5"
    />
  </svg>
);

/**
 * Concept C — Nimbus Authority
 * Modernized architectural N shield/crest with integrated roofline.
 * Dramatically simplified, preserving legacy strength while becoming modern corporate identity.
 */
export const AuthoritySymbol: React.FC<{ className?: string; monoColor?: string }> = ({ 
  className = "w-8 h-8", 
  monoColor 
}) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <defs>
      <linearGradient id="auth-shield-grad" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="50%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>
    {/* Outer Shield Boundary - Clean Geometric Cut */}
    <path 
      d="M24 4L40 10V24C40 33.5 33 41.5 24 44C15 41.5 8 33.5 8 24V10L24 4Z" 
      fill={monoColor ? "none" : "url(#auth-shield-grad)"} 
      stroke={monoColor || "#38BDF8"}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Internal Bold Monogram 'N' + Roofline Pitch */}
    <path 
      d="M16 32V17L22 17L30 27V17L34 17V32L28 32L20 22V32H16Z" 
      fill={monoColor || "#FFFFFF"} 
    />
    {/* Roof Peak Chevron at Top Crest */}
    <path 
      d="M20 12L24 8L28 12" 
      stroke={monoColor || "#00E5FF"} 
      strokeWidth="2.5" 
      strokeLinecap="round" 
    />
  </svg>
);

/**
 * Concept D — Nimbus Sovereign Cloud
 * Stylized cloud outline in vibrant electric cyan & cobalt blue.
 * Aerodynamic cloud contour with precision vector arcs, subtle inner ambient glow,
 * and integrated architectural roof crest accents.
 */
export const CloudSymbol: React.FC<{ className?: string; monoColor?: string }> = ({ 
  className = "w-8 h-8", 
  monoColor 
}) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <defs>
      <linearGradient id="nimbus-cloud-grad" x1="4" y1="38" x2="44" y2="10" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00E5FF" />
        <stop offset="50%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
      <linearGradient id="nimbus-cloud-glow" x1="12" y1="36" x2="36" y2="14" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.04" />
      </linearGradient>
      <filter id="cyan-cloud-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1" stdDeviation="2.5" floodColor="#00E5FF" floodOpacity="0.45" />
      </filter>
    </defs>
    
    {/* Subtle Inner Ambient Glow Fill */}
    <path
      d="M13 36H35C39.4 36 43 32.4 43 28C43 23.9 39.8 20.6 35.8 20.1C35 14.1 29.8 9.5 23.5 9.5C18 9.5 13.3 12.9 11.6 17.8C7.2 18.7 3.8 22.6 3.8 27.3C3.8 32.1 7.4 36 12.2 36H13Z"
      fill={monoColor ? "none" : "url(#nimbus-cloud-glow)"}
    />

    {/* Primary Stylized Cloud Outline Path */}
    <path 
      d="M13 36H35.5C39.6 36 43 32.6 43 28.5C43 24.7 40.1 21.5 36.3 21C35.5 14.5 30.1 9.5 23.5 9.5C17.8 9.5 12.9 13.2 11.3 18.5C6.8 19.4 3.5 23.4 3.5 28.2C3.5 32.5 7 36 11.3 36H13Z" 
      stroke={monoColor || "url(#nimbus-cloud-grad)"} 
      strokeWidth="3.2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      filter={monoColor ? undefined : "url(#cyan-cloud-glow)"}
    />

    {/* Dynamic Aerodynamic Internal Contour / Horizon Line */}
    <path 
      d="M16 29C19 25 24 23 28.5 24.5C31.5 25.5 34 29 34 29" 
      stroke={monoColor || "#00E5FF"} 
      strokeWidth="2" 
      strokeLinecap="round"
      opacity={monoColor ? "0.85" : "0.95"}
    />

    {/* Architectural Roof Crest Peak Accent inside cloud apex */}
    <path 
      d="M21 16L23.5 13L26 16" 
      stroke={monoColor || "#38BDF8"} 
      strokeWidth="2.2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      opacity="0.9"
    />
  </svg>
);

/**
 * Universal Nimbus Roofing Logo Component
 * Enforces: Exact primary wording "NIMBUS ROOFING", with "NIMBUS" dominant and "ROOFING" secondary.
 * No taglines baked into the core logo.
 */
export const NimbusLogo: React.FC<NimbusLogoProps> = ({
  concept = 'enterprise',
  variant = 'horizontal',
  theme = 'dark',
  className = '',
  size = 'md',
  showBadge = false,
}) => {
  // Size presets for symbol and typography
  const sizeMap = {
    xs: { symbol: 'w-6 h-6', textPrimary: 'text-sm', textSecondary: 'text-[9px]', tracking: 'tracking-[0.18em]' },
    sm: { symbol: 'w-8 h-8', textPrimary: 'text-lg', textSecondary: 'text-[10px]', tracking: 'tracking-[0.2em]' },
    md: { symbol: 'w-10 h-10', textPrimary: 'text-xl', textSecondary: 'text-[11px]', tracking: 'tracking-[0.22em]' },
    lg: { symbol: 'w-14 h-14', textPrimary: 'text-3xl', textSecondary: 'text-[13px]', tracking: 'tracking-[0.24em]' },
    xl: { symbol: 'w-20 h-20', textPrimary: 'text-4xl', textSecondary: 'text-sm', tracking: 'tracking-[0.26em]' },
  };

  const currentSize = sizeMap[size];

  // Monochrome color mapping
  const monoColor = theme === 'mono-white' ? '#FFFFFF' : theme === 'mono-black' ? '#000000' : undefined;

  // Text color mapping
  const textColorClasses = {
    dark: {
      primary: 'text-white group-hover:text-cyan-400 transition-colors',
      secondary: 'text-cyan-400 font-semibold',
      accent: 'text-blue-500'
    },
    light: {
      primary: 'text-zinc-950 group-hover:text-blue-600 transition-colors',
      secondary: 'text-blue-600 font-semibold',
      accent: 'text-blue-600'
    },
    'mono-white': {
      primary: 'text-white',
      secondary: 'text-white/80',
      accent: 'text-white'
    },
    'mono-black': {
      primary: 'text-black',
      secondary: 'text-black/80',
      accent: 'text-black'
    }
  }[theme];

  const renderSymbol = () => {
    switch (concept) {
      case 'cloud':
        return <CloudSymbol className={currentSize.symbol} monoColor={monoColor} />;
      case 'intelligence':
        return <IntelligenceSymbol className={currentSize.symbol} monoColor={monoColor} />;
      case 'authority':
        return <AuthoritySymbol className={currentSize.symbol} monoColor={monoColor} />;
      case 'enterprise':
      default:
        return <EnterpriseSymbol className={currentSize.symbol} monoColor={monoColor} />;
    }
  };

  // Symbol only variant (e.g. App Icon, Favicon, Small Badges)
  if (variant === 'symbol') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderSymbol()}
      </div>
    );
  }

  // Stacked Lockup (Symbol on top, centered)
  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center group ${className}`}>
        <div className="mb-2 transition-transform duration-300 group-hover:scale-105">
          {renderSymbol()}
        </div>
        <div className="flex flex-col items-center">
          <span className={`font-black font-sans uppercase leading-none ${currentSize.textPrimary} ${textColorClasses.primary}`}>
            Nimbus
          </span>
          <span className={`font-mono uppercase font-bold mt-1 ${currentSize.textSecondary} ${currentSize.tracking} ${textColorClasses.secondary}`}>
            Roofing
          </span>
        </div>
      </div>
    );
  }

  // Horizontal Lockup (Default: Symbol on left, wordmark on right)
  return (
    <div className={`inline-flex items-center space-x-3 group ${className}`}>
      <div className="shrink-0 transition-transform duration-300 group-hover:scale-105">
        {renderSymbol()}
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center space-x-2">
          <span className={`font-black font-sans uppercase leading-none tracking-tight ${currentSize.textPrimary} ${textColorClasses.primary}`}>
            Nimbus
          </span>
          {showBadge && (
            <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              AI OS
            </span>
          )}
        </div>
        <span className={`font-mono uppercase font-bold ${currentSize.textSecondary} ${currentSize.tracking} ${textColorClasses.secondary}`}>
          Roofing
        </span>
      </div>
    </div>
  );
};
