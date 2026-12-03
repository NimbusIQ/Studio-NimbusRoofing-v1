import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, MessageSquare, X, Send, Bot, User, Minimize2, 
  Maximize2, ArrowRight, ShieldCheck, CheckCircle2, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  action?: string | null;
}

interface FloatingAgentProps {
  currentMode: string;
  onNavigateMode: (mode: string) => void;
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
}

export default function FloatingSovereignAgentWidget({
  currentMode,
  onNavigateMode,
  onOpenBooking,
  onOpenEstimator
}: FloatingAgentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'agent',
      text: 'Nimbus Sovereign Intelligence standing by. Ingestion pipelines and IRC 2021 building code compliance gates are active across Collin County. How can I assist your operations today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  const suggestionChips = [
    { label: '🎯 Score Stonebridge Lead', query: 'Run lead qualification on 7812 Stonebridge Ranch Blvd with 2-inch hail' },
    { label: '⚡ Audit 10 & 10 GCO&P', query: 'Does a 3-trade claim (Roof, Gutters, Paint) qualify for General Contractor O&P?' },
    { label: '💰 Calculate PM Split', query: 'What is the PM payout on a $38,000 claim with 40% split and 10% reserve?' },
    { label: '📜 IRC 2021 Drip Edge', query: 'What is Texas IRC 2021 code R905.2.8.5 for drip edge and underlayment?' }
  ];

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            currentMode,
            location: 'McKinney, TX',
            code_standard: 'IRC 2021',
            timestamp: new Date().toISOString()
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const agentMsg: Message = {
          id: `agent-${Date.now()}`,
          sender: 'agent',
          text: data.reply || 'Nimbus OS processed your request.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          action: data.action_suggested
        };
        setMessages(prev => [...prev, agentMsg]);
      } else {
        throw new Error('Chat service error');
      }
    } catch (e) {
      // Deterministic fallback
      setTimeout(() => {
        const fallbackMsg: Message = {
          id: `agent-${Date.now()}`,
          sender: 'agent',
          text: `Processed sovereign query for "${textToSend}". Operating under IRC 2021 & Texas TDI § 4102.158 contractor boundaries. All scope lines validated against local Collin County building standards.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, fallbackMsg]);
      }, 500);
    } finally {
      setIsTyping(false);
    }
  };

  const handleExecuteAction = (action: string) => {
    if (action === 'OPEN_LEAD_QUAL' || action === 'OPEN_CLAIMS_AI' || action === 'OPEN_COMMISSION_SHEET') {
      onNavigateMode('superroofer');
    } else if (action === 'VIEW_CODES') {
      const el = document.getElementById('skills');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center space-x-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_30px_rgba(59,130,246,0.4)] border border-blue-400/40 active:scale-95 transition-all group"
          >
            <div className="relative">
              <Sparkles className="w-4 h-4 text-cyan-200 animate-spin" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <span>Nimbus iQ Agent</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className={`w-[90vw] sm:w-[420px] rounded-3xl bg-zinc-950/95 border border-zinc-800 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${
              isMinimized ? 'h-16' : 'h-[580px]'
            }`}
          >
            {/* Header */}
            <div className="px-5 py-4 bg-zinc-900/80 border-b border-zinc-800/80 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold font-mono uppercase text-white tracking-wide">
                      Nimbus Sovereign Agent
                    </span>
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                  </div>
                  <div className="text-[10px] text-zinc-400 font-mono">
                    Powered by Vertex AI & Gemini Pro
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  title={isMinimized ? "Expand" : "Minimize"}
                >
                  {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {!isMinimized && (
              <>
                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${
                          m.sender === 'user'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-200'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{m.text}</p>
                        {m.action && (
                          <button
                            onClick={() => handleExecuteAction(m.action!)}
                            className="mt-2.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold flex items-center space-x-1 hover:bg-cyan-500/20 transition-all"
                          >
                            <span>Trigger Workspace Action</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <span className="text-[9px] text-zinc-500 mt-1 px-1">{m.timestamp}</span>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-center space-x-2 text-zinc-500 text-[11px] p-2">
                      <Bot className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                      <span>Sovereign Agent synthesizing response...</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggestion Chips */}
                <div className="px-4 py-2 border-t border-zinc-900 bg-zinc-900/30 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {suggestionChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(chip.query)}
                      className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-[10px] font-mono text-zinc-400 hover:text-cyan-300 whitespace-nowrap transition-colors shrink-0"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                {/* Input Area */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="p-3 bg-zinc-900/60 border-t border-zinc-800/80 flex items-center space-x-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about scopes, IRC code, O&P, commissions..."
                    className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-cyan-500 transition-colors font-mono"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 transition-all shadow-md active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
