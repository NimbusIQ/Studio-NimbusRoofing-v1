import React, { useState } from 'react';
import { PROJECTS_GALLERY, ProjectItem } from '../data/roofingData';
import { 
  FolderGit2, Sparkles, MapPin, Calendar, Clock, 
  CheckCircle2, ArrowRight, Layers, Maximize2, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectsShowcaseProps {
  onOpenBooking: () => void;
}

export default function ProjectsShowcase({ onOpenBooking }: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const [activeImageMode, setActiveImageMode] = useState<Record<string, 'after' | 'before'>>({});

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_GALLERY
    : PROJECTS_GALLERY.filter(p => p.category === selectedCategory);

  const toggleImageMode = (projectId: string, mode: 'after' | 'before') => {
    setActiveImageMode(prev => ({ ...prev, [projectId]: mode }));
  };

  return (
    <section id="projects" className="py-24 bg-zinc-950/80 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Forensic Project Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Projects Showcase. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Craftsmanship In Action.
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Explore completed residential restorations, commercial TPO installations, and custom standing seam metal builds across McKinney and Collin County.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'residential', label: 'Residential' },
              { id: 'storm', label: 'Storm Recovery' },
              { id: 'metal', label: 'Metal & Specialty' },
              { id: 'commercial', label: 'Commercial' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 border border-blue-400/40'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => {
            const currentMode = activeImageMode[proj.id] || 'after';
            const displayImage = currentMode === 'after' ? proj.afterImage : proj.beforeImage;

            return (
              <div
                key={proj.id}
                className="rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-blue-500/40 transition-all overflow-hidden flex flex-col justify-between shadow-2xl group"
              >
                {/* Image Stage with Before/After Toggle */}
                <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                  <img
                    src={displayImage}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-[10px] font-mono font-bold text-white uppercase">
                        {proj.neighborhood}
                      </span>
                    </div>

                    <button
                      onClick={() => setActiveProjectModal(proj)}
                      className="p-2 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-zinc-300 hover:text-white transition-colors"
                      title="Enlarge Image"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Bottom Toggle Pills for Before / After */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center p-1 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800">
                      <button
                        onClick={() => toggleImageMode(proj.id, 'after')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                          currentMode === 'after'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Completed ({proj.year})
                      </button>
                      <button
                        onClick={() => toggleImageMode(proj.id, 'before')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                          currentMode === 'before'
                            ? 'bg-amber-600 text-white shadow-md'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Work In Progress
                      </button>
                    </div>

                    <span className="text-[11px] font-mono font-bold text-blue-400 bg-zinc-950/90 px-2.5 py-1 rounded-lg border border-zinc-800">
                      {proj.squares} Squares ({proj.squares * 100} sq ft)
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {proj.title}
                    </h3>
                    <div className="text-xs font-mono text-zinc-400">
                      Materials: <span className="text-zinc-200 font-semibold">{proj.materials}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                      {proj.description}
                    </p>
                  </div>

                  {/* Highlight Badges */}
                  <div className="space-y-2 pt-3 border-t border-zinc-800/80">
                    <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                      Forensic Audit Highlights
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {proj.highlights.map((hl, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-300 flex items-center space-x-1.5"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-500">
                      Build Time: {proj.durationDays} Day{proj.durationDays > 1 ? 's' : ''}
                    </span>
                    <button
                      onClick={onOpenBooking}
                      className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                    >
                      <span>Request Similar Scope</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-white uppercase">{activeProjectModal.title}</h3>
                <p className="text-xs text-zinc-400 font-mono">{activeProjectModal.neighborhood}, {activeProjectModal.city} • {activeProjectModal.materials}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-zinc-400 uppercase">Completed Installation</div>
                  <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-[16/10]">
                    <img src={activeProjectModal.afterImage} alt="Completed" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-zinc-400 uppercase">Installation In Progress / Tear-off</div>
                  <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-[16/10]">
                    <img src={activeProjectModal.beforeImage} alt="Before" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-zinc-300">
                  Total Size: <span className="font-mono text-white font-bold">{activeProjectModal.squares} Squares</span> ({activeProjectModal.squares * 100} sq ft)
                </div>
                <button
                  onClick={() => {
                    setActiveProjectModal(null);
                    onOpenBooking();
                  }}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                >
                  Schedule Inspection for My Home
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
