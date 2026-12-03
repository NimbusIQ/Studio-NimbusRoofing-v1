import React, { useState, useEffect, useRef } from 'react';
import { 
  Workflow, Play, RotateCcw, ShieldCheck, CheckCircle2, 
  AlertTriangle, ArrowRight, Sparkles, Database, FileText, 
  DollarSign, MapPin, Hammer, Search, Eye, Layers, 
  Cpu, Activity, Check, Copy, ChevronRight, Lock, Code2, 
  Share2, Compass, Radio, Terminal, Sparkle, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SemanticNode, 
  SemanticEdge, 
  GuidanceLoopState, 
  GuidanceScenario,
  SemanticDomain 
} from '../types/semanticGraph';
import { 
  semanticGuidanceEngine 
} from '../services/semanticGuidanceService';
import { 
  GUIDANCE_SCENARIOS, 
  LOOP_STAGES_INFO 
} from '../data/semanticGraphData';

interface SemanticGuidanceGraphLoopProps {
  onOpenBooking?: () => void;
  onOpenEstimator?: () => void;
  className?: string;
}

export default function SemanticGuidanceGraphLoop({ 
  onOpenBooking, 
  onOpenEstimator, 
  className = '' 
}: SemanticGuidanceGraphLoopProps) {
  const [nodes, setNodes] = useState<SemanticNode[]>([]);
  const [edges, setEdges] = useState<SemanticEdge[]>([]);
  const [loopState, setLoopState] = useState<GuidanceLoopState>(semanticGuidanceEngine.getLoopState());
  const [selectedScenario, setSelectedScenario] = useState<GuidanceScenario>(semanticGuidanceEngine.getCurrentScenario());
  const [selectedNode, setSelectedNode] = useState<SemanticNode | null>(null);
  const [activeDomainFilter, setActiveDomainFilter] = useState<string>('all');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'graph' | 'guidance' | 'deterministic_json'>('graph');

  // Auto-play timer ref
  const playTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setNodes(semanticGuidanceEngine.getNodes());
    setEdges(semanticGuidanceEngine.getEdges());
    setLoopState(semanticGuidanceEngine.getLoopState());
    setSelectedScenario(semanticGuidanceEngine.getCurrentScenario());
    
    // Default selected node to activeNode
    const currentActive = semanticGuidanceEngine.getNodes().find(n => n.id === semanticGuidanceEngine.getLoopState().activeNodeId);
    if (currentActive) setSelectedNode(currentActive);
  }, []);

  // Handle auto-advancing loop
  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        const nextState = semanticGuidanceEngine.advanceLoop();
        setLoopState({ ...nextState });
        const active = semanticGuidanceEngine.getNodes().find(n => n.id === nextState.activeNodeId);
        if (active) setSelectedNode(active);
      }, 3500);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying]);

  const handleAdvance = () => {
    const nextState = semanticGuidanceEngine.advanceLoop();
    setLoopState({ ...nextState });
    const active = nodes.find(n => n.id === nextState.activeNodeId);
    if (active) setSelectedNode(active);
  };

  const handleStageSelect = (stageKey: any) => {
    const nextState = semanticGuidanceEngine.jumpToStage(stageKey);
    setLoopState({ ...nextState });
    const active = nodes.find(n => n.id === nextState.activeNodeId);
    if (active) setSelectedNode(active);
  };

  const handleScenarioChange = (scenId: string) => {
    const nextState = semanticGuidanceEngine.setScenario(scenId);
    setLoopState({ ...nextState });
    setSelectedScenario(semanticGuidanceEngine.getCurrentScenario());
    const active = nodes.find(n => n.id === nextState.activeNodeId);
    if (active) setSelectedNode(active);
  };

  const handleReset = () => {
    setIsPlaying(false);
    const nextState = semanticGuidanceEngine.jumpToStage('INGEST_GROUND');
    setLoopState({ ...nextState });
    const active = nodes.find(n => n.id === nextState.activeNodeId);
    if (active) setSelectedNode(active);
  };

  const copyDeterministicJson = () => {
    navigator.clipboard.writeText(JSON.stringify(loopState.deterministicPayload, null, 2));
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  const getDomainColor = (domain: SemanticDomain) => {
    switch (domain) {
      case 'strategy': return { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400', fill: '#a855f7' };
      case 'intelligence': return { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400', fill: '#3b82f6' };
      case 'regulatory_code': return { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400', fill: '#f59e0b' };
      case 'claim_forensics': return { bg: 'bg-rose-500/20', border: 'border-rose-500/50', text: 'text-rose-400', fill: '#f43f5e' };
      case 'verification_gate': return { bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-400', fill: '#10b981' };
      case 'operations': return { bg: 'bg-sky-500/20', border: 'border-sky-500/50', text: 'text-sky-400', fill: '#0ea5e9' };
      case 'agent_swarm': return { bg: 'bg-pink-500/20', border: 'border-pink-500/50', text: 'text-pink-400', fill: '#ec4899' };
      default: return { bg: 'bg-zinc-800', border: 'border-zinc-700', text: 'text-zinc-300', fill: '#71717a' };
    }
  };

  const filteredNodes = nodes.filter(n => {
    if (activeDomainFilter === 'all') return true;
    return n.domain === activeDomainFilter;
  });

  const currentStageInfo = LOOP_STAGES_INFO[loopState.stageIndex] || LOOP_STAGES_INFO[0];

  return (
    <div id="internal-guidance-loop" className={`space-y-8 ${className}`}>
      {/* Header & Scenario Selection Toolbar */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold uppercase tracking-widest">
              <Workflow className="w-3.5 h-3.5 animate-spin text-blue-400" />
              <span>Sovereign Internal Guidance Loop</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white flex items-center gap-3">
              <span>Semantic Guidance Graph</span>
              <span className="text-xs px-2.5 py-1 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-400 font-mono">
                Cycle #{loopState.cycleCount}
              </span>
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl">
              Continuous deterministic intelligence cycle: Weather radar ground truth ➔ Semantic Graph Traversal ➔ IRC 2021 building code cross-reference ➔ Texas TDI compliance boundary gate ➔ Automated procurement & field PM guidance.
            </p>
          </div>

          {/* Controls & Scenario Switcher */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Scenario Selector */}
            <div className="flex flex-col space-y-1 w-full sm:w-auto">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                Active Claim Scenario:
              </label>
              <select
                value={selectedScenario.id}
                onChange={(e) => handleScenarioChange(e.target.value)}
                className="bg-zinc-950 border border-zinc-700 text-zinc-200 text-xs rounded-xl px-3 py-2 outline-none focus:border-blue-500 font-medium"
              >
                {GUIDANCE_SCENARIOS.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.carrier})
                  </option>
                ))}
              </select>
            </div>

            {/* Stepper Buttons */}
            <div className="flex items-center space-x-2 pt-4 sm:pt-0">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 border transition-all ${
                  isPlaying 
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 animate-pulse'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700'
                }`}
                title={isPlaying ? 'Pause guidance cycle' : 'Run automated loop cycle'}
              >
                <Play className={`w-3.5 h-3.5 ${isPlaying ? 'fill-amber-400' : ''}`} />
                <span>{isPlaying ? 'Pause Loop' : 'Auto Cycle'}</span>
              </button>

              <button
                onClick={handleAdvance}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
              >
                <span>Advance Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleReset}
                className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-xl border border-zinc-700 transition-colors"
                title="Reset Loop to Step 1"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 6-Stage Pipeline Stepper Bar */}
        <div className="mt-8 pt-6 border-t border-zinc-800/80">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {LOOP_STAGES_INFO.map((st, idx) => {
              const isCurrent = loopState.stageIndex === idx;
              const isPast = loopState.stageIndex > idx;
              return (
                <button
                  key={st.stage}
                  onClick={() => handleStageSelect(st.stage)}
                  className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                    isCurrent 
                      ? `${st.bg} ${st.border} shadow-[0_0_15px_rgba(37,99,235,0.15)] ring-1 ring-blue-500/50` 
                      : isPast
                        ? 'bg-zinc-950/60 border-zinc-800/80 text-zinc-400 hover:border-zinc-700'
                        : 'bg-zinc-950/30 border-zinc-900 text-zinc-600 hover:border-zinc-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      Step {idx + 1}
                    </span>
                    {isCurrent ? (
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                    ) : isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-zinc-800" />
                    )}
                  </div>
                  <div className={`text-xs font-bold truncate ${isCurrent ? st.color : 'text-zinc-300'}`}>
                    {st.label.replace(/^\d+\.\s*/, '')}
                  </div>
                  <div className="text-[10px] text-zinc-500 truncate mt-0.5">
                    {st.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Telemetry & Revenue Recapture Bento Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Recaptured Revenue Value */}
        <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span>Verified Recapture Delta</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight font-mono">
            ${loopState.verifiedRecapture.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-zinc-400 flex items-center space-x-1">
            <span>of</span>
            <span className="font-bold text-zinc-200 font-mono">
              ${(selectedScenario.estimatedTrueScope - selectedScenario.startingScope).toLocaleString()}
            </span>
            <span className="text-zinc-500">scope variance</span>
          </div>
        </div>

        {/* Current Loop Phase */}
        <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span>Active Loop State</span>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight uppercase truncate">
            {currentStageInfo.label.replace(/^\d+\.\s*/, '')}
          </div>
          <div className="text-[11px] text-zinc-400 truncate">
            Step {loopState.stageIndex + 1} of 6 in cycle
          </div>
        </div>

        {/* TDI Compliance Boundary Gate */}
        <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span>TDI Chapter 4102</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-purple-400 tracking-tight">
            100% LEGAL
          </div>
          <div className="text-[11px] text-zinc-400 truncate">
            Contractor repair scope boundary verified
          </div>
        </div>

        {/* Active Semantic Nodes */}
        <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span>Semantic Ontology</span>
            <Database className="w-4 h-4 text-pink-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-zinc-100 tracking-tight font-mono">
            {nodes.length} <span className="text-sm font-normal text-zinc-500">nodes /</span> {edges.length} <span className="text-sm font-normal text-zinc-500">edges</span>
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            <span>Closed-loop feedback ready</span>
          </div>
        </div>
      </div>

      {/* Real-time Field PM Internal Guidance Box */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/40 via-zinc-900 to-purple-950/40 border border-blue-500/30 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 flex items-center space-x-2">
                <span>Internal Field Guidance Instruction</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-blue-500/20 border border-blue-500/30 text-blue-300">
                  PM ACTIVE
                </span>
              </div>
              <div className="text-sm font-bold text-zinc-200">
                {selectedScenario.propertyAddress}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-zinc-500" />
            <span>Last traversal: {new Date(loopState.lastUpdated).toLocaleTimeString()}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 pt-1">
          {/* Loop Guidance Observation */}
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-2">
            <div className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center space-x-1">
              <Compass className="w-3.5 h-3.5 text-blue-400" />
              <span>Sovereign OS Observation:</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-medium">
              {loopState.guidanceMessage}
            </p>
          </div>

          {/* Action Script for Field PM */}
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-2">
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center space-x-1">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Actionable Field Protocol:</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-300 leading-relaxed font-mono">
              {loopState.actionScript}
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Work Area: Tabs for Graph, Traversal Trail, Deterministic JSON */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950/60 gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('graph')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'graph' 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Interactive Semantic Graph</span>
            </button>

            <button
              onClick={() => setActiveTab('guidance')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'guidance' 
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Workflow className="w-3.5 h-3.5" />
              <span>Step-by-Step Traversal Protocol</span>
            </button>

            <button
              onClick={() => setActiveTab('deterministic_json')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'deterministic_json' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Deterministic JSON Payload</span>
            </button>
          </div>

          {/* Domain Category Filter */}
          {activeTab === 'graph' && (
            <div className="flex items-center space-x-1 text-xs">
              <span className="text-zinc-500 text-[10px] font-mono uppercase mr-1">Filter:</span>
              {[
                { id: 'all', label: 'All' },
                { id: 'strategy', label: 'Strategy' },
                { id: 'intelligence', label: 'Telemetry' },
                { id: 'regulatory_code', label: 'Codes' },
                { id: 'claim_forensics', label: 'Claims' },
                { id: 'operations', label: 'Ops' },
                { id: 'agent_swarm', label: 'Agents' }
              ].map(d => (
                <button
                  key={d.id}
                  onClick={() => setActiveDomainFilter(d.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                    activeDomainFilter === d.id
                      ? 'bg-zinc-800 text-white font-bold border border-zinc-700'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tab 1: Interactive SVG Semantic Graph Canvas */}
        {activeTab === 'graph' && (
          <div className="relative p-4 sm:p-8 bg-zinc-950/60 min-h-[560px] overflow-x-auto flex flex-col lg:flex-row gap-6">
            {/* SVG Graph Viewport */}
            <div className="flex-1 min-w-[700px] h-[520px] bg-zinc-950 border border-zinc-800/80 rounded-2xl relative overflow-hidden p-4 shadow-inner">
              {/* Background grid pattern */}
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
                  backgroundSize: '24px 24px'
                }}
              />

              <svg className="w-full h-full" viewBox="0 0 1060 560">
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="8"
                    markerHeight="6"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
                  </marker>
                  <marker
                    id="arrowhead-active"
                    markerWidth="8"
                    markerHeight="6"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                  </marker>
                  <marker
                    id="arrowhead-loopback"
                    markerWidth="8"
                    markerHeight="6"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 3, 0 6" fill="#ec4899" />
                  </marker>
                </defs>

                {/* Render Edges */}
                {edges.map((edge) => {
                  const sourceNode = nodes.find(n => n.id === edge.source);
                  const targetNode = nodes.find(n => n.id === edge.target);
                  if (!sourceNode || !targetNode) return null;

                  // Check if this edge is active in current path
                  const isEdgeActive = loopState.activePath.includes(sourceNode.id) && loopState.activePath.includes(targetNode.id);
                  const isLoopBack = edge.isLoopBack;

                  // Compute curved path for loopbacks or standard line
                  const dx = targetNode.x - sourceNode.x;
                  const dy = targetNode.y - sourceNode.y;
                  const pathData = isLoopBack
                    ? `M ${sourceNode.x + 40} ${sourceNode.y} C ${sourceNode.x - 60} ${sourceNode.y - 80}, ${targetNode.x + 60} ${targetNode.y - 80}, ${targetNode.x + 30} ${targetNode.y}`
                    : `M ${sourceNode.x + 40} ${sourceNode.y + 20} L ${targetNode.x + 40} ${targetNode.y + 20}`;

                  return (
                    <g key={edge.id} className="transition-all">
                      <path
                        d={pathData}
                        fill="none"
                        stroke={
                          isLoopBack 
                            ? '#ec4899' 
                            : isEdgeActive 
                              ? '#3b82f6' 
                              : '#334155'
                        }
                        strokeWidth={isEdgeActive ? 3 : isLoopBack ? 2 : 1.5}
                        strokeDasharray={isLoopBack ? '5,5' : isEdgeActive ? 'none' : 'none'}
                        markerEnd={
                          isLoopBack 
                            ? 'url(#arrowhead-loopback)' 
                            : isEdgeActive 
                              ? 'url(#arrowhead-active)' 
                              : 'url(#arrowhead)'
                        }
                        className={isEdgeActive ? 'animate-pulse' : ''}
                      />
                      {/* Relationship Label */}
                      <text
                        x={(sourceNode.x + targetNode.x) / 2 + 20}
                        y={(sourceNode.y + targetNode.y) / 2 + (isLoopBack ? -40 : 12)}
                        fill={isEdgeActive ? '#60a5fa' : '#64748b'}
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                        className="pointer-events-none select-none bg-zinc-950"
                      >
                        {edge.relation}
                      </text>
                    </g>
                  );
                })}

                {/* Render Nodes */}
                {filteredNodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  const isActive = loopState.activeNodeId === node.id;
                  const isInActivePath = loopState.activePath.includes(node.id);
                  const colors = getDomainColor(node.domain);

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer group"
                    >
                      {/* Halo when active or selected */}
                      {(isActive || isSelected) && (
                        <circle
                          cx="40"
                          cy="20"
                          r="42"
                          fill="none"
                          stroke={isActive ? '#3b82f6' : '#a855f7'}
                          strokeWidth="2"
                          strokeDasharray="4,4"
                          className="animate-spin"
                          style={{ transformOrigin: '40px 20px', animationDuration: '8s' }}
                        />
                      )}

                      {/* Main Node Box */}
                      <rect
                        x="0"
                        y="0"
                        width="80"
                        height="40"
                        rx="12"
                        fill="#09090b"
                        stroke={isActive ? '#60a5fa' : isSelected ? '#c084fc' : colors.fill}
                        strokeWidth={isActive || isSelected ? 2.5 : 1.5}
                        className="transition-all group-hover:scale-105"
                      />

                      {/* Status indicator dot */}
                      <circle
                        cx="70"
                        cy="10"
                        r="3.5"
                        fill={node.status === 'verified' ? '#10b981' : node.status === 'flagged' ? '#f43f5e' : '#3b82f6'}
                      />

                      {/* Node Text Label */}
                      <text
                        x="40"
                        y="18"
                        fill="#f4f4f5"
                        fontSize="9"
                        fontWeight="bold"
                        textAnchor="middle"
                        className="pointer-events-none select-none truncate"
                      >
                        {node.name.length > 12 ? `${node.name.slice(0, 11)}…` : node.name}
                      </text>

                      <text
                        x="40"
                        y="29"
                        fill={colors.fill}
                        fontSize="7.5"
                        fontFamily="monospace"
                        textAnchor="middle"
                        className="pointer-events-none select-none uppercase tracking-wider"
                      >
                        {node.type}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Graph Legend Overlay */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/80 backdrop-blur-md p-2.5 rounded-xl border border-zinc-800 text-[10px] space-y-1">
                <div className="font-mono text-zinc-500 uppercase font-bold tracking-widest text-[9px]">
                  Domain Taxonomy
                </div>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  <span className="text-purple-400">● Strategy</span>
                  <span className="text-blue-400">● Intelligence</span>
                  <span className="text-amber-400">● Codes (IRC)</span>
                  <span className="text-rose-400">● Scope Variance</span>
                  <span className="text-emerald-400">● Compliance</span>
                  <span className="text-sky-400">● Operations</span>
                  <span className="text-pink-400">● Agents</span>
                </div>
              </div>
            </div>

            {/* Node Inspector Drawer */}
            <div className="w-full lg:w-80 bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
              {selectedNode ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {selectedNode.domain.replace(/_/g, ' ')}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {selectedNode.name}
                      </h4>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                      selectedNode.status === 'verified'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : selectedNode.status === 'flagged'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {selectedNode.status}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {selectedNode.description}
                  </p>

                  {/* Code Citation if available */}
                  {selectedNode.codeCitation && (
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                      <div className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1">
                        <Code2 className="w-3 h-3" />
                        <span>Code Mandate:</span>
                      </div>
                      <div className="text-xs font-mono text-zinc-200">
                        {selectedNode.codeCitation}
                      </div>
                    </div>
                  )}

                  {/* Financial Delta if available */}
                  {selectedNode.financialDelta && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        Recapture Value:
                      </span>
                      <span className="text-sm font-bold text-emerald-400 font-mono">
                        +${selectedNode.financialDelta.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  {/* Guidance Notes */}
                  {selectedNode.guidanceNotes && (
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                      <div className="text-[10px] font-mono text-blue-400 uppercase font-bold tracking-wider">
                        Internal Guidance Notes:
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed italic">
                        "{selectedNode.guidanceNotes}"
                      </p>
                    </div>
                  )}

                  {/* Confidence Metric */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                      <span>Forensic Confidence:</span>
                      <span className="font-bold text-white">{(selectedNode.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-emerald-500" 
                        style={{ width: `${selectedNode.confidence * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-zinc-600 text-xs font-mono">
                  Click any node on the canvas to inspect semantic metadata & building code citations.
                </div>
              )}

              <div className="pt-3 border-t border-zinc-900">
                <button
                  onClick={handleAdvance}
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5"
                >
                  <span>Step Guidance Loop</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Step-by-Step Traversal Protocol */}
        {activeTab === 'guidance' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <h3 className="text-xl font-bold uppercase tracking-tight text-white flex items-center space-x-2">
                <Compass className="w-5 h-5 text-purple-400" />
                <span>Deterministic Field Traversal Sequence</span>
              </h3>
              <p className="text-xs text-zinc-400">
                The Sovereign OS enforces this 6-stage traversal sequence on every insurance restoration claim in North Texas to ensure full code recapture while complying strictly with Texas TDI statutes.
              </p>
            </div>

            <div className="space-y-4">
              {LOOP_STAGES_INFO.map((st, i) => {
                const isCurrent = loopState.stageIndex === i;
                return (
                  <div 
                    key={st.stage} 
                    className={`p-5 rounded-2xl border transition-all ${
                      isCurrent 
                        ? 'bg-zinc-900/90 border-blue-500/50 ring-1 ring-blue-500/20 shadow-lg' 
                        : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center space-x-3">
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-mono font-bold ${
                          isCurrent ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          0{i + 1}
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-white">
                            {st.label}
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">
                            {st.subtitle}
                          </span>
                        </div>
                      </div>

                      {isCurrent && (
                        <span className="px-2.5 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-mono font-bold uppercase self-start sm:self-auto">
                          ACTIVE STAGE
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-400 pl-10 leading-relaxed">
                      {st.description}
                    </p>

                    {isCurrent && (
                      <div className="mt-4 pl-10 pt-3 border-t border-zinc-800/80 space-y-2">
                        <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                          FIELD PM ACTION:
                        </div>
                        <p className="text-xs text-emerald-300 font-mono bg-zinc-950 p-3 rounded-xl border border-emerald-500/20">
                          {loopState.actionScript}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Deterministic JSON Payload */}
        {activeTab === 'deterministic_json' && (
          <div className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-tight flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>Deterministic JSON for Accounting & CRM Injection</span>
                </h3>
                <p className="text-xs text-zinc-500">
                  Strict schema constraints as mandated by Sovereign OS for QuickBooks/Stripe injection.
                </p>
              </div>

              <button
                onClick={copyDeterministicJson}
                className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPayload ? 'Copied JSON!' : 'Copy JSON'}</span>
              </button>
            </div>

            <pre className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed shadow-inner">
              {JSON.stringify(loopState.deterministicPayload, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Action Footer Callouts */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Hammer className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">
              Ready for Forensic Scope & IRC Code Verification?
            </div>
            <div className="text-xs text-zinc-400">
              Our Texas licensed adjuster team reviews scopes for 100% building code compliance.
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          {onOpenEstimator && (
            <button
              onClick={onOpenEstimator}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold transition-all border border-zinc-700"
            >
              Cost Calculator
            </button>
          )}
          {onOpenBooking && (
            <button
              onClick={onOpenBooking}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/20"
            >
              Schedule Free Inspection
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
