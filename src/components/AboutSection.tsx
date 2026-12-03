import React from 'react';
import { 
  ShieldCheck, Award, CheckCircle2, Hammer, Users, 
  MapPin, HeartHandshake, FileCheck, ArrowRight, Star, Cpu
} from 'lucide-react';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export default function AboutSection({ onOpenBooking }: AboutSectionProps) {
  const corePillars = [
    {
      title: 'Forensic Code Compliance',
      desc: 'We cross-reference every roof replacement against the 2021 International Residential Code (IRC 2021) and Collin County municipal amendments. No missing drip edges, low-slope underlayment, or skipped starter courses.',
      icon: FileCheck,
      metric: '100% Code Pass Rate'
    },
    {
      title: 'Master Certified Installation',
      desc: 'Our installation technicians are factory certified by Owens Corning and GAF. Every valley receives heavy gauge metal and high-temp ice & water barriers with 6-nail high-wind fastening patterns.',
      icon: Award,
      metric: '50-Year Non-Prorated'
    },
    {
      title: 'Forensic Insurance Recovery',
      desc: 'We protect homeowners from insurance carrier omissions. Using EagleView satellite measurements and Medina code reports, we recover an average of $12,000+ in code-mandated supplements per claim.',
      icon: ShieldCheck,
      metric: '$4.8M+ Recaptured'
    },
    {
      title: 'Zero-Nail Yard Guarantee',
      desc: 'Our crew utilizes multi-pass high-gauss magnetic sweepers across your driveway, lawn, flower beds, and property perimeter. We leave your property cleaner than we found it.',
      icon: HeartHandshake,
      metric: '4-Pass Magnetic Sweep'
    }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <span>About Nimbus Roofing</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Built on Precision. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Grounded in McKinney.
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Founded by Dustin Moore in McKinney, Texas, Nimbus Roofing was engineered to eradicate sloppy contractor shortcuts and low-ball adjuster estimates across North Texas.
            </p>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-white uppercase">Headquarters</div>
              <div className="text-xs text-zinc-400 font-mono">McKinney, Collin County, TX</div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">Serving all DFW North Metroplex</div>
            </div>
          </div>
        </div>

        {/* Visual Story Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Visual Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden border border-zinc-800 aspect-[4/5] bg-zinc-900 relative group">
                <img
                  src="/src/assets/images/nimbus_roof_crew_1781030250059.png"
                  alt="Nimbus Roofing crew on active installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 bg-zinc-950/80 px-2.5 py-1 rounded-md border border-zinc-800">
                    Active Installation
                  </span>
                  <div className="text-sm font-bold text-white mt-1.5">Master Certified Crew</div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-zinc-900/70 border border-zinc-800 space-y-2">
                <div className="text-3xl font-black text-white font-mono">15+</div>
                <div className="text-xs font-semibold uppercase text-zinc-400 tracking-wider">Years Texas Storm Experience</div>
                <p className="text-xs text-zinc-500">Continuous operation in Collin County specializing in severe hail and high-wind events.</p>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-900/40 to-zinc-900 border border-blue-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-white uppercase">Dustin Moore</div>
                <div className="text-xs text-blue-400 font-mono">Founder & Lead Forensic Inspector</div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  "Our philosophy is simple: Treat every roof as if it were protecting our own family. Every line item is backed by building code."
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-zinc-800 aspect-[4/5] bg-zinc-900 relative group">
                <img
                  src="/src/assets/images/nimbus_standing_seam_1788270899661.jpg"
                  alt="Nimbus Standing Seam Metal craftsmanship"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-zinc-950/80 px-2.5 py-1 rounded-md border border-zinc-800">
                    Architectural Art
                  </span>
                  <div className="text-sm font-bold text-white mt-1.5">24-Ga Standing Seam</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Core Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                Why McKinney Homeowners Choose Nimbus
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Most roofers in North Texas subcontract their labor and push for rapid volume. At Nimbus Roofing, we operate on a deterministic, forensic model.
              </p>
            </div>

            <div className="space-y-4">
              {corePillars.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-blue-500/40 transition-all space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <pillar.icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-sm text-white">{pillar.title}</h4>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                      {pillar.metric}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed pl-11">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
              >
                <span>Schedule Forensic Roof Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-xs text-zinc-400 font-mono text-center sm:text-left">
                Direct Founder Review on Every Project
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
