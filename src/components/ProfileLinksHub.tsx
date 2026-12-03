import React from 'react';
import { SOCIAL_PROFILES, SocialProfile } from '../data/roofingData';
import { 
  Globe, Star, Facebook, Instagram, Twitter, Linkedin, 
  ShieldCheck, Award, CheckCircle2, ExternalLink, Share2, Sparkles
} from 'lucide-react';

export default function ProfileLinksHub() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-5 h-5 text-blue-400" />;
      case 'Star': return <Star className="w-5 h-5 text-amber-400 fill-amber-400" />;
      case 'Facebook': return <Facebook className="w-5 h-5 text-blue-400" />;
      case 'Instagram': return <Instagram className="w-5 h-5 text-pink-400" />;
      case 'Twitter': return <Twitter className="w-5 h-5 text-zinc-300" />;
      case 'Linkedin': return <Linkedin className="w-5 h-5 text-blue-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-rose-400" />;
      case 'Award': return <Award className="w-5 h-5 text-red-500" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      default: return <Globe className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="profiles" className="py-24 bg-zinc-950/80 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Share2 className="w-3.5 h-3.5" />
            <span>Digital Identity & Authority Hub</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
            Connect With Nimbus Roofing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Across All Official Profiles
            </span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Direct canonical links to our website, Google 5-Star Reviews, Meta, Facebook, X, Instagram, LinkedIn, BBB, Owens Corning, and GAF contractor networks.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_PROFILES.map((profile, idx) => (
            <a
              key={idx}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-5 shadow-xl group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    {getIcon(profile.icon)}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                    {profile.badgeText}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center space-x-1.5">
                    <span>{profile.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <div className="text-xs font-mono text-zinc-400">{profile.handle}</div>
                  <div className="text-[11px] font-mono text-emerald-400 font-semibold">{profile.followersCount}</div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-blue-300">
                <span>Visit {profile.platform}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
