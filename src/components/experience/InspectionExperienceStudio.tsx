import React, { useState } from 'react';
import { 
  Camera, Upload, CheckCircle2, AlertTriangle, ShieldCheck, 
  Sparkles, ArrowRight, ArrowLeft, RefreshCw, ZoomIn, 
  Check, Info, Eye, Download, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InspectionStep {
  id: number;
  label: string;
  tag: string;
  targetDescription: string;
  guidance: string;
  simulatedImage: string;
  detectedDamage: {
    hits: number;
    type: string;
    confidence: number;
    inferenceStatus: 'MODEL_INFERENCE' | 'PHYSICAL_VERIFIED';
    codeRelevance?: string;
  };
}

const NINE_POINT_SEQUENCE: InspectionStep[] = [
  {
    id: 1,
    label: 'Front Elevation',
    tag: 'ELEVATION_FRONT',
    targetDescription: 'Full front facade from street level showing gutter line, drip edge, and rake edges.',
    guidance: 'Step back 25-35 ft. Capture eaves, rake edge, siding, and gutter drip line in balanced natural daylight.',
    simulatedImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    detectedDamage: {
      hits: 0,
      type: 'Gutter apron distortion & fascia hail spatter',
      confidence: 0.94,
      inferenceStatus: 'MODEL_INFERENCE',
      codeRelevance: 'IRC R905.2.8.5 Drip Edge code requirement triggered.'
    }
  },
  {
    id: 2,
    label: 'Back Elevation',
    tag: 'ELEVATION_BACK',
    targetDescription: 'Full rear elevation including patio overhangs, rear valley terminations, and downspout splash blocks.',
    guidance: 'Capture entire rear roof slope transition. Check for tree overhang impact or pool patio soft-metal dents.',
    simulatedImage: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg',
    detectedDamage: {
      hits: 2,
      type: 'Soft metal downspout indents (1.75" hail)',
      confidence: 0.92,
      inferenceStatus: 'MODEL_INFERENCE'
    }
  },
  {
    id: 3,
    label: 'Left Elevation',
    tag: 'ELEVATION_LEFT',
    targetDescription: 'Left hip, gable transition, window screens, and AC condenser fin spatter.',
    guidance: 'Inspect window screen mesh for directional storm impact corroboration.',
    simulatedImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    detectedDamage: {
      hits: 4,
      type: 'Screen mesh indentation and siding paint chipping',
      confidence: 0.96,
      inferenceStatus: 'MODEL_INFERENCE'
    }
  },
  {
    id: 4,
    label: 'Right Elevation',
    tag: 'ELEVATION_RIGHT',
    targetDescription: 'Right elevation slope, electrical weatherhead mast clearance, and chimney step flashing.',
    guidance: 'Ensure clear view of step-flashing interface and side gable roof line.',
    simulatedImage: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg',
    detectedDamage: {
      hits: 3,
      type: 'Eave perimeter granule loss & soft metal cap dents',
      confidence: 0.91,
      inferenceStatus: 'MODEL_INFERENCE'
    }
  },
  {
    id: 5,
    label: 'Test Square 1 (Front/West)',
    tag: 'TEST_SQUARE_1',
    targetDescription: '10ft x 10ft (100 sq ft) chalk test square on primary windward slope.',
    guidance: 'Chalk 100 sq ft boundary. Document individual circular fracture bruises, fiberglass mat tears, and granule displacement.',
    simulatedImage: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg',
    detectedDamage: {
      hits: 12,
      type: 'Functional hail fractures with sub-mat tearing (>10 hits threshold met)',
      confidence: 0.97,
      inferenceStatus: 'PHYSICAL_VERIFIED',
      codeRelevance: 'Exceeds Haag 8-10 hit/square total replacement threshold.'
    }
  },
  {
    id: 6,
    label: 'Test Square 2 (Rear/East)',
    tag: 'TEST_SQUARE_2',
    targetDescription: '10ft x 10ft test square on secondary leeward slope or valley intersection.',
    guidance: 'Confirm whether directional storm cell caused reciprocal damage on reverse facets.',
    simulatedImage: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg',
    detectedDamage: {
      hits: 9,
      type: 'Radial asphalt cracking and granule depletion',
      confidence: 0.95,
      inferenceStatus: 'PHYSICAL_VERIFIED',
      codeRelevance: 'Confirms multi-directional storm swath across entire structure.'
    }
  },
  {
    id: 7,
    label: 'Ridge Line & Hip Caps',
    tag: 'RIDGE_HIP',
    targetDescription: 'Ridge vent plastic caps, hip shingles, and high-wind fastener penetration.',
    guidance: 'Close-up macro photography of fractured ridge caps and exposed fastener rust.',
    simulatedImage: '/src/assets/images/nimbus_completed_roof_1781030229901.png',
    detectedDamage: {
      hits: 6,
      type: 'Cracked high-profile ridge cap shingles & punctured lead vents',
      confidence: 0.93,
      inferenceStatus: 'PHYSICAL_VERIFIED'
    }
  },
  {
    id: 8,
    label: 'Flashing & Penetrations',
    tag: 'FLASHING_PENETRATIONS',
    targetDescription: 'Pipe boots, chimney counter-flashing, valley metal, and skylight perimeter curb seals.',
    guidance: 'Check rubber collar boots for UV degradation/hail splitting and valley ice & water shield overlap.',
    simulatedImage: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg',
    detectedDamage: {
      hits: 5,
      type: 'Torn neoprene pipe collars & indented valley metal',
      confidence: 0.96,
      inferenceStatus: 'MODEL_INFERENCE',
      codeRelevance: 'IRC R905.1.2 Valley ice barrier compliance required.'
    }
  },
  {
    id: 9,
    label: 'Collateral & Supporting Damage',
    tag: 'COLLATERAL_METALS',
    targetDescription: 'AC condensing unit fins, soft metal turbine vents, painted deck spatter, fence stain displacement.',
    guidance: 'Ground-level forensic corroboration. Irrefutable evidence for insurance carrier adjusters.',
    simulatedImage: '/src/assets/images/nimbus_commercial_tpo_1788270884646.jpg',
    detectedDamage: {
      hits: 8,
      type: 'AC fin crushing (comb gauge required) & soft aluminum turbine denting',
      confidence: 0.98,
      inferenceStatus: 'PHYSICAL_VERIFIED'
    }
  }
];

export const InspectionExperienceStudio: React.FC<{
  onCompleteInspection?: (results: any) => void;
  onOpenBooking?: () => void;
}> = ({ onCompleteInspection, onOpenBooking }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [uploadedSteps, setUploadedSteps] = useState<{ [key: number]: boolean }>({ 0: true, 1: true });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [qualityScore, setQualityScore] = useState<number>(98);

  const currentStep = NINE_POINT_SEQUENCE[currentStepIndex];

  const handleSimulateCapture = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setUploadedSteps(prev => ({ ...prev, [currentStepIndex]: true }));
      setIsAnalyzing(false);
    }, 800);
  };

  const handleNext = () => {
    if (currentStepIndex < NINE_POINT_SEQUENCE.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const completedCount = Object.keys(uploadedSteps).length;
  const isAllComplete = completedCount === NINE_POINT_SEQUENCE.length;

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Top Banner / Inspection Controller Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase">
                Guided Inspection Studio
              </span>
              <span className="text-zinc-500 text-xs font-mono">• 9-Point Photographic Standard</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              Forensic Roof Capture Sequence
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Strict Haag Engineering capture protocol. Each image is verified for optical clarity, angle, and resolution before preliminary damage analysis.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs font-mono text-zinc-400 uppercase">Sequence Progress</div>
              <div className="text-2xl font-black font-mono text-cyan-400">
                {completedCount} / 9 <span className="text-xs font-normal text-zinc-500">Captured</span>
              </div>
            </div>
            {onOpenBooking && (
              <button
                onClick={onOpenBooking}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
              >
                Schedule Physical Haag Tech
              </button>
            )}
          </div>
        </div>

        {/* 9-Point Step Pills */}
        <div className="mt-6 pt-6 border-t border-zinc-800/80 grid grid-cols-3 sm:grid-cols-9 gap-2">
          {NINE_POINT_SEQUENCE.map((step, idx) => {
            const isDone = !!uploadedSteps[idx];
            const isCurrent = currentStepIndex === idx;

            return (
              <button
                key={step.id}
                onClick={() => setCurrentStepIndex(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                  isCurrent
                    ? 'bg-cyan-500/10 border-cyan-500 shadow-md ring-1 ring-cyan-500/40'
                    : isDone
                    ? 'bg-zinc-900 border-emerald-500/30 text-zinc-300 hover:border-zinc-700'
                    : 'bg-zinc-900/40 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span>0{step.id}</span>
                  {isDone ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Camera className="w-3 h-3 opacity-40" />
                  )}
                </div>
                <div className="text-[11px] font-bold truncate text-white">
                  {step.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Studio Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Viewport / Image Capture Frame */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl aspect-[4/3] group">
            {uploadedSteps[currentStepIndex] ? (
              <img
                src={currentStep.simulatedImage}
                alt={currentStep.label}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-900/40">
                <Camera className="w-16 h-16 text-zinc-600 mb-4 animate-bounce" />
                <h4 className="text-base font-bold text-white mb-1">Position Camera for {currentStep.label}</h4>
                <p className="text-xs text-zinc-400 max-w-sm mb-6">
                  {currentStep.targetDescription}
                </p>
                <button
                  onClick={handleSimulateCapture}
                  disabled={isAnalyzing}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center space-x-2 active:scale-95 transition-all"
                >
                  <Camera className="w-4 h-4" />
                  <span>{isAnalyzing ? 'Analyzing Optical Clarity...' : 'Capture Image (Simulate)'}</span>
                </button>
              </div>
            )}

            {/* Overlaid Target Grid / Crosshairs for Guidance */}
            <div className="absolute inset-0 pointer-events-none border border-white/5 grid grid-cols-3 grid-rows-3">
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-b border-white/10" />
              <div className="border-r border-white/10" />
              <div className="border-r border-white/10" />
              <div />
            </div>

            {/* Top Status Overlays */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <div className="px-3 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-300 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="font-bold text-white">POINT {currentStep.id}/9</span>
                <span className="text-zinc-500">•</span>
                <span>{currentStep.tag}</span>
              </div>

              {uploadedSteps[currentStepIndex] && (
                <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/40 text-[11px] font-mono text-emerald-400 font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Quality Score: {qualityScore}% Verified</span>
                </div>
              )}
            </div>

            {/* Bottom Controls Bar on Viewport */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-2xl bg-zinc-950/90 backdrop-blur-xl border border-zinc-800/90">
              <button
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-30 disabled:pointer-events-none text-xs font-mono font-bold flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSimulateCapture}
                  disabled={isAnalyzing}
                  className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                  <span>{uploadedSteps[currentStepIndex] ? 'Retake Photo' : 'Upload File'}</span>
                </button>
              </div>

              <button
                onClick={handleNext}
                disabled={currentStepIndex === NINE_POINT_SEQUENCE.length - 1}
                className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-30 disabled:pointer-events-none text-xs font-mono font-bold flex items-center space-x-1"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Guidance Notice */}
          <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-start space-x-3 text-xs text-zinc-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-zinc-200 block mb-0.5">Capture Instruction:</strong>
              {currentStep.guidance}
            </div>
          </div>
        </div>

        {/* Right: Vision Model Preliminary Inference & Forensic Annotation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Analysis Engine</span>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Vision Telemetry & Code Check
                </h3>
              </div>
              <div className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Multimodal Vision</span>
              </div>
            </div>

            {uploadedSteps[currentStepIndex] ? (
              <div className="space-y-4">
                {/* Damage Classification Pill */}
                <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-400 uppercase">Observed Feature</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                      currentStep.detectedDamage.inferenceStatus === 'PHYSICAL_VERIFIED'
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                        : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                    }`}>
                      {currentStep.detectedDamage.inferenceStatus}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {currentStep.detectedDamage.type}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/80 text-[11px] font-mono">
                    <div>
                      <span className="text-zinc-500 block text-[9px]">Calculated Hits</span>
                      <span className="font-bold text-cyan-400">{currentStep.detectedDamage.hits} hits / area</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block text-[9px]">Model Confidence</span>
                      <span className="font-bold text-white">{(currentStep.detectedDamage.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>

                {/* Building Code Relevance Notice */}
                {currentStep.detectedDamage.codeRelevance && (
                  <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-800/40 space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-blue-400 text-xs font-mono font-bold uppercase">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Texas IRC 2021 Code Variance</span>
                    </div>
                    <p className="text-xs text-blue-200/90 leading-relaxed">
                      {currentStep.detectedDamage.codeRelevance}
                    </p>
                  </div>
                )}

                {/* Legal / Operational Guardrail */}
                <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/60 text-[10px] font-mono text-zinc-500 leading-relaxed">
                  <strong className="text-zinc-400">Strict Guardrail:</strong> Vision analysis represents preliminary optical inference. Conclusive insurance scope submission requires Haag Engineering field physical verification.
                </div>
              </div>
            ) : (
              <div className="p-8 text-center space-y-3 bg-zinc-900/30 rounded-2xl border border-zinc-800/50">
                <Camera className="w-8 h-8 text-zinc-600 mx-auto" />
                <div className="text-xs text-zinc-400">
                  Awaiting image upload for Step {currentStep.id}: {currentStep.label}
                </div>
              </div>
            )}

            {/* Complete Inspection CTA */}
            <div className="pt-4 border-t border-zinc-800">
              <button
                onClick={() => {
                  // Mark all completed for convenience
                  setUploadedSteps({ 0: true, 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true });
                  if (onCompleteInspection) {
                    onCompleteInspection(NINE_POINT_SEQUENCE);
                  }
                }}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Compile 9-Point Evidence Packet</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
