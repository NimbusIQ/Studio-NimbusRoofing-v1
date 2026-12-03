import React from 'react';
import { SKILLS_CERTIFICATIONS, SkillCertification } from '../data/roofingData';
import { 
  Award, ShieldCheck, CheckCircle2, FileCheck2, ExternalLink, 
  Cpu, Sparkles, Scale, BookOpen
} from 'lucide-react';

export default function SkillsCertifications() {
  const codeRegulations = [
    {
      code: 'IRC 2021 R905.2.8.5',
      title: 'Drip Edge Mandate',
      desc: 'A drip edge shall be provided at eaves and gables of shingle roofs. Fastening shall be spaced not more than 12 inches on center.'
    },
    {
      code: 'IRC 2021 R905.1.2',
      title: 'Ice Barrier & Valley Protection',
      desc: 'Self-adhering modified bitumen ice and water barrier mandatory in all open valleys, roof-to-wall transitions, and low slope junctions.'
    },
    {
      code: 'IRC 2021 R905.2.7',
      title: 'High-Wind Synthetic Underlayment',
      desc: 'Enhanced synthetic underlayment fastened with corrosion-resistant cap nails to meet North Texas 115-130 MPH design wind velocity.'
    },
    {
      code: 'IRC 2021 R903.2.1',
      title: 'Flashing & Chimney Crickets',
      desc: 'Flashings required at wall and roof intersections, around roof openings, and crickets installed on chimneys wider than 30 inches.'
    }
  ];

  return (
    <section id="skills" className="py-24 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Technical Skills & Certifications</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Forensic Skills & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500">
                Building Code Mastery
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              We hold master-level factory credentials, Haag engineering inspector status, and strict compliance protocols with the 2021 International Residential Code (IRC 2021).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center space-x-3 shrink-0">
            <Scale className="w-6 h-6 text-emerald-400" />
            <div>
              <div className="text-xs font-bold text-white uppercase">Collin County Approved</div>
              <div className="text-[11px] font-mono text-zinc-400">100% Inspection Pass Guarantee</div>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_CERTIFICATIONS.map((skill, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                    {skill.badge}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">{skill.level}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {skill.title}
                </h3>

                <div className="text-xs font-mono text-zinc-400">
                  Issuer: <span className="text-zinc-300 font-semibold">{skill.issuer}</span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {skill.description}
                </p>

                {skill.codeReference && (
                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-emerald-400 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{skill.codeReference}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">Verified Credential</span>
                <a
                  href={skill.verifiedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* IRC 2021 Texas Code Matrix */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                Regulatory Reference Table
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase">
                IRC 2021 Building Code Standards Enforced
              </h3>
            </div>
            <div className="text-xs font-mono text-zinc-400 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800">
              Applies to McKinney, Frisco, Prosper, Celina
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {codeRegulations.map((reg, i) => (
              <div key={i} className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="text-xs font-mono font-bold text-blue-400">{reg.code}</div>
                <div className="text-sm font-bold text-white">{reg.title}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{reg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
