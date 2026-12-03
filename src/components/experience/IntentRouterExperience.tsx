import React, { useState } from 'react';
import { 
  Send, Sparkles, AlertTriangle, ShieldCheck, CheckCircle2, 
  MapPin, Phone, User, Calendar, MessageSquare, ArrowRight, 
  CloudLightning, RefreshCw, FileText
} from 'lucide-react';

export type UserIntent = 
  | 'ROOF_INSPECTION'
  | 'HAIL_DAMAGE'
  | 'STORM_LOOKUP'
  | 'ROOF_REPAIR'
  | 'ROOF_REPLACEMENT'
  | 'EMERGENCY_LEAK'
  | 'ESTIMATE_REQUEST'
  | 'REPORT_REQUEST'
  | 'CLAIM_DOCUMENTATION'
  | 'SERVICE_AREA'
  | 'APPOINTMENT'
  | 'CUSTOMER_PORTAL'
  | 'GENERAL_QUESTION';

interface Message {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  intent?: UserIntent;
  leadTemperature?: 'HOT' | 'WARM' | 'NURTURE';
  suggestedAction?: string;
  actionPayload?: any;
}

export const IntentRouterExperience: React.FC<{
  onOpenBooking?: () => void;
  onOpenEstimator?: () => void;
  onNavigateMode?: (mode: string) => void;
}> = ({ onOpenBooking, onOpenEstimator, onNavigateMode }) => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'agent',
      text: "Hello! I am the Nimbus Roofing Lead Operations & Experience Agent. How can our team help your roof today? If you're experiencing active water intrusion, recent hail impact, or need an insurance inspection in McKinney or North Texas, I can assist right away.",
      intent: 'GENERAL_QUESTION',
      leadTemperature: 'WARM'
    }
  ]);
  const [currentLeadState, setCurrentLeadState] = useState({
    name: '',
    phone: '',
    address: 'McKinney, TX',
    activeLeak: false,
    insuranceClaim: false,
    carrier: '',
    temperature: 'WARM' as 'HOT' | 'WARM' | 'NURTURE',
    intent: 'GENERAL_QUESTION' as UserIntent
  });

  const quickPrompts = [
    { label: 'My roof got hit by hail last night', intent: 'HAIL_DAMAGE' as UserIntent },
    { label: 'Emergency active roof leak', intent: 'EMERGENCY_LEAK' as UserIntent },
    { label: 'I need a free drone roof inspection', intent: 'ROOF_INSPECTION' as UserIntent },
    { label: 'Insurance claim code audit', intent: 'CLAIM_DOCUMENTATION' as UserIntent },
    { label: 'Instant estimate for full replacement', intent: 'ESTIMATE_REQUEST' as UserIntent }
  ];

  const handleSendPrompt = (promptText: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: promptText
    };

    // Classify Intent deterministically
    let detectedIntent: UserIntent = 'GENERAL_QUESTION';
    let temp: 'HOT' | 'WARM' | 'NURTURE' = 'WARM';
    let replyText = '';

    const lower = promptText.toLowerCase();

    if (lower.includes('leak') || lower.includes('water') || lower.includes('ceiling')) {
      detectedIntent = 'EMERGENCY_LEAK';
      temp = 'HOT';
      replyText = "SAFETY FIRST: Please ensure no electrical exposure or collapse hazard beneath the leak. Do NOT climb onto the roof during or immediately after rain. Our McKinney emergency dispatch team can deploy an emergency tarping crew. Would you like us to dispatch immediate tarp protection to your address?";
    } else if (lower.includes('hail') || lower.includes('storm')) {
      detectedIntent = 'HAIL_DAMAGE';
      temp = 'HOT';
      replyText = "We actively track Collin County hail cells via KFWS NEXRAD Doppler. For storm damage, we conduct a 9-point photographic inspection and chalk 100 sq ft test squares to establish whether total replacement criteria are met. What is your property address in McKinney/North Texas?";
    } else if (lower.includes('inspect') || lower.includes('drone')) {
      detectedIntent = 'ROOF_INSPECTION';
      temp = 'HOT';
      replyText = "We offer 100% free physical and drone roof inspections with Haag certified inspectors across McKinney, Frisco, Prosper, and Collin County. Would you prefer a morning or afternoon appointment?";
    } else if (lower.includes('claim') || lower.includes('insurance') || lower.includes('audit')) {
      detectedIntent = 'CLAIM_DOCUMENTATION';
      temp = 'HOT';
      replyText = "Nimbus cross-references carrier estimates against Texas IRC 2021 building code (such as mandatory R905.2.8.5 Drip Edge and valley barriers). Under Texas Insurance Code § 4102.158, we document factual contractor scope. Would you like to upload your adjuster summary for a code audit?";
    } else if (lower.includes('estimate') || lower.includes('cost') || lower.includes('price')) {
      detectedIntent = 'ESTIMATE_REQUEST';
      temp = 'HOT';
      replyText = "Roof pricing depends on exact aerial squares, pitch, tear-off layers, and Class 4 hail shingles like Owens Corning Duration Flex. You can launch our instant SATCALC Cost Calculator or schedule an exact drone flight.";
    } else {
      detectedIntent = 'GENERAL_QUESTION';
      temp = 'WARM';
      replyText = "Nimbus Roofing has restored over 2,500 roofs in McKinney with 500+ verified 5.0 Google Reviews. I can schedule an inspection, verify your address in the storm radar swath, or connect you with our lead master inspector Kyle Montgomery.";
    }

    const agentMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'agent',
      text: replyText,
      intent: detectedIntent,
      leadTemperature: temp
    };

    setMessages(prev => [...prev, userMsg, agentMsg]);
    setCurrentLeadState(prev => ({
      ...prev,
      intent: detectedIntent,
      temperature: temp,
      activeLeak: detectedIntent === 'EMERGENCY_LEAK' ? true : prev.activeLeak,
      insuranceClaim: detectedIntent === 'CLAIM_DOCUMENTATION' ? true : prev.insuranceClaim
    }));
    setInputText('');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase">
                Website Experience Agent
              </span>
              <span className="text-zinc-500 text-xs font-mono">• Intelligent Intent Router</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              Real-Time Lead Intake & Orchestration
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Classifies high-intent inquiries instantly. Routes emergency leaks, storm hail claims, and inspection requests without tedious forms.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-right">
              <span className="text-[10px] font-mono text-zinc-500 block uppercase">Current Intent</span>
              <span className="text-xs font-mono font-bold text-cyan-400">{currentLeadState.intent}</span>
            </div>
            <div className={`px-3 py-1.5 rounded-xl border text-right ${
              currentLeadState.temperature === 'HOT'
                ? 'bg-red-500/10 border-red-500/30 text-red-400'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            }`}>
              <span className="text-[10px] font-mono block uppercase">Lead Temperature</span>
              <span className="text-xs font-mono font-bold">{currentLeadState.temperature}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Conversation + Live Structured Lead Telemetry */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Conversational Stream */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl space-y-4 min-h-[420px] flex flex-col justify-between">
            {/* Messages */}
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`p-4 rounded-2xl text-xs leading-relaxed border ${
                    m.sender === 'user'
                      ? 'bg-blue-600/20 border-blue-500/30 text-white ml-12'
                      : 'bg-zinc-900/80 border-zinc-800 text-zinc-200 mr-12'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1.5 text-zinc-400">
                    <span className="font-bold flex items-center space-x-1">
                      {m.sender === 'agent' ? (
                        <>
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span className="text-cyan-400">Nimbus Experience Agent</span>
                        </>
                      ) : (
                        <span className="text-white">Visitor / Homeowner</span>
                      )}
                    </span>
                    {m.intent && (
                      <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[9px]">
                        {m.intent}
                      </span>
                    )}
                  </div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>

            {/* Quick Intent Prompts */}
            <div className="pt-3 border-t border-zinc-800/80 space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block">Instant Scenarios:</span>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendPrompt(p.label)}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-[11px] font-medium transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (inputText.trim()) handleSendPrompt(inputText);
              }}
              className="flex gap-2 pt-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your roofing situation (e.g., 'Hail in Stonebridge Ranch', 'Roof is leaking')..."
                className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Progressive Qualified Lead Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-3">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Deterministic Extraction</span>
              <h3 className="text-base font-bold text-white tracking-tight">
                Live Lead Qualification
              </h3>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 uppercase text-[9px] block">Market Region</span>
                <span className="font-bold text-white">McKinney / Collin County, TX</span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 uppercase text-[9px] block">Emergency Leak Status</span>
                <span className={`font-bold ${currentLeadState.activeLeak ? 'text-red-400' : 'text-emerald-400'}`}>
                  {currentLeadState.activeLeak ? 'ACTIVE INTRUSION DETECTED' : 'No Active Leaks Reported'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 uppercase text-[9px] block">Insurance Claim Status</span>
                <span className={`font-bold ${currentLeadState.insuranceClaim ? 'text-cyan-400' : 'text-zinc-400'}`}>
                  {currentLeadState.insuranceClaim ? 'Claim Active / Code Audit Req.' : 'Standard Replacement / Inspection'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 uppercase text-[9px] block">Statutory Consent</span>
                <span className="font-bold text-zinc-300">TCPA & Communication Consent Logged</span>
              </div>
            </div>

            {/* Quick Action Triggers */}
            <div className="space-y-2 pt-2 border-t border-zinc-800">
              {onOpenBooking && (
                <button
                  onClick={onOpenBooking}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all active:scale-95"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free Inspection</span>
                </button>
              )}
              {onOpenEstimator && (
                <button
                  onClick={onOpenEstimator}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Launch Cost Calculator</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
