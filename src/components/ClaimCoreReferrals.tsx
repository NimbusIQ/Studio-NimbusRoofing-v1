import React, { useState } from 'react';
import { 
  FileText, Shield, Hammer, ArrowRight, CheckCircle2, 
  AlertCircle, Download, Send, User, MapPin, 
  Clock, DollarSign, Zap, Plus, X, FileSearch, Workflow,
  ShieldCheck, Cpu, Code, Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { performForensicAudit, ForensicAuditResult } from '../services/claimCoreService';

interface LineItem {
  description: string;
  quantity: string;
  unit: string;
  price: number;
  total: number;
}

interface Claim {
  id: string;
  customerName: string;
  address: string;
  claimNumber: string;
  policyNumber: string;
  insuranceCarrier: string;
  referralSource: string;
  projectManager: string;
  status: 'pending' | 'drafting' | 'review' | 'sent';
  carrierRCV: number;
  nimbusRCV: number;
  items: LineItem[];
  upgrades: string[];
}

export default function ClaimCoreReferrals() {
  const [activeClaim, setActiveClaim] = useState<Claim | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<ForensicAuditResult | null>(null);

  const mockClaims: Claim[] = [
    {
      id: 'CLAIM-7742',
      customerName: 'Deborah Harris',
      address: '227 Cheyenne Trl, Trenton, TX 75490',
      claimNumber: 'PR02114498',
      policyNumber: '65002540210201',
      insuranceCarrier: 'Horace Mann',
      referralSource: 'Tammy Kleis',
      projectManager: 'Dustin Moore',
      status: 'drafting',
      carrierRCV: 37715.30,
      nimbusRCV: 48920.45,
      upgrades: [
        'Owens Corning Duration IR Class 4',
        'Synthetic Felt Underlayment',
        'Starter Shingles',
        'Ice & Water Valley Liner',
        'High Profile Hip & Ridge',
        '6" K-Style Gutters',
        'AC Comb/Vent Covers'
      ],
      items: [
        { description: 'Roofing Shingles - Class 4 Impact Resistant', quantity: '32.00', unit: 'SQ', price: 425.00, total: 13600.00 },
        { description: 'Synthetic Underlayment - High Performance', quantity: '32.00', unit: 'SQ', price: 45.00, total: 1440.00 },
        { description: 'Starter Shingle - High Wind Rated', quantity: '185.00', unit: 'LF', price: 3.50, total: 647.50 },
        { description: 'Valleys - Self-Adhering Ice & Water Shield', quantity: '120.00', unit: 'LF', price: 4.80, total: 576.00 },
        { description: 'High Profile Ridge Cap', quantity: '140.00', unit: 'LF', price: 6.50, total: 910.00 },
      ]
    }
  ];

  const handleRunAudit = async () => {
    if (!activeClaim) return;
    setIsAuditing(true);
    try {
      const notes = `Carrier estimate for ${activeClaim.customerName}. RCV ${activeClaim.carrierRCV}. Adjuster omitted drip edge, ice/water shield, and high-wind starters. Local code: IRC 2021.`;
      const result = await performForensicAudit(notes);
      setAuditResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAuditing(false);
    }
  };

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(false);
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white">Orchestration Center</h2>
          <p className="text-zinc-500 font-medium">Deterministic Claim Processing & Supplement Generation</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleRunAudit}
            disabled={!activeClaim || isAuditing}
            className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center space-x-2 border-2 border-transparent hover:border-zinc-500 transition-all disabled:opacity-50"
          >
            {isAuditing ? <Cpu className="w-5 h-5 animate-spin" /> : <Code className="w-5 h-5" />}
            <span>{isAuditing ? 'Forensic Audit In Progress...' : 'Run Forensic Audit'}</span>
          </button>
          <button 
            onClick={() => setIsCreating(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold flex items-center space-x-2 shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>New Referral</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Claims List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em]">Active Pipeline</div>
            <div className="text-[10px] font-mono text-blue-500 font-bold">LIVE SYNC</div>
          </div>
          {mockClaims.map((claim) => (
            <motion.div 
              key={claim.id}
              onClick={() => {
                setActiveClaim(claim);
                setAuditResult(null);
              }}
              whileHover={{ x: 4 }}
              className={`p-6 rounded-[2rem] border transition-all cursor-pointer group ${activeClaim?.id === claim.id ? 'bg-blue-600 border-blue-500 shadow-2xl shadow-blue-500/20' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-widest ${activeClaim?.id === claim.id ? 'bg-white/20 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
                  {claim.status}
                </div>
                <div className={`text-[10px] font-mono ${activeClaim?.id === claim.id ? 'text-blue-100' : 'text-zinc-500'}`}>{claim.id}</div>
              </div>
              <h3 className={`text-xl font-bold italic mb-1 ${activeClaim?.id === claim.id ? 'text-white' : 'text-zinc-900 dark:text-zinc-100'}`}>{claim.customerName}</h3>
              <p className={`text-sm mb-4 line-clamp-1 ${activeClaim?.id === claim.id ? 'text-blue-100/70' : 'text-zinc-500'}`}>{claim.address}</p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-white dark:border-zinc-900 flex items-center justify-center text-[8px] font-black italic text-white">DM</div>
                </div>
                <div className={`text-xs font-black ${activeClaim?.id === claim.id ? 'text-white' : 'text-blue-600'}`}>
                  ${claim.nimbusRCV.toLocaleString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Claim Detail View */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {activeClaim ? (
              <motion.div 
                key={activeClaim.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-12 shadow-2xl space-y-12 h-fit"
              >
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                      <MapPin className="w-3 h-3" />
                      <span>{activeClaim.address}</span>
                    </div>
                    <h2 className="text-4xl font-black italic tracking-tighter text-zinc-900 dark:text-white uppercase">
                      {activeClaim.customerName} <span className="text-zinc-400 not-italic font-medium">/ Claim Intelligence</span>
                    </h2>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="px-6 py-4 bg-emerald-600/10 text-emerald-600 rounded-2xl font-bold flex items-center space-x-2 hover:bg-emerald-600/20 transition-all border border-emerald-600/20">
                      <ShieldCheck className="w-5 h-5" />
                      <span>View Contract</span>
                    </button>
                    <button className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                      <Download className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                    </button>
                    <button className="px-8 py-4 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white rounded-2xl font-bold flex items-center space-x-2 hover:scale-105 transition-all">
                      <Send className="w-5 h-5" />
                      <span>Send to Insurance</span>
                    </button>
                  </div>
                </div>

                {auditResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-8 opacity-20 rotate-12">
                      <Cpu className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white/20 rounded-lg">
                          <Zap className="w-5 h-5 text-yellow-300" />
                        </div>
                        <h4 className="text-xl font-bold uppercase italic tracking-tight underline decoration-yellow-400 decoration-4 underline-offset-4">ClaimCore Audit Result</h4>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div className="text-[10px] font-black uppercase tracking-widest text-blue-100">Forensic Code Citations</div>
                          <div className="space-y-2">
                            {auditResult.code_citations.map((code, i) => (
                              <div key={i} className="flex items-center space-x-2 text-sm font-bold">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                <span>{code}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="p-6 bg-white/10 rounded-[1.5rem] border border-white/20 backdrop-blur-sm space-y-2">
                          <div className="text-[10px] font-black uppercase tracking-widest text-blue-100">Revenue Recapture Delta</div>
                          <div className="text-4xl font-black italic tracking-tighter">+${auditResult.estimated_delta_value.toLocaleString()}</div>
                          <p className="text-xs text-blue-50 leading-relaxed font-medium">{auditResult.technical_summary}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Variance Meter */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-2">
                    <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Carrier RCV</div>
                    <div className="text-2xl font-black italic text-zinc-900 dark:text-zinc-100">${activeClaim.carrierRCV.toLocaleString()}</div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase">HORACE MANN PRIMARY ESTATE</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/20 space-y-2">
                    <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Nimbus Target</div>
                    <div className="text-2xl font-black italic text-blue-600">${(auditResult ? activeClaim.carrierRCV + auditResult.estimated_delta_value : activeClaim.nimbusRCV).toLocaleString()}</div>
                    <div className="text-[10px] font-bold text-blue-400/60 font-mono uppercase tracking-tighter">VARIANCE: +${(auditResult ? auditResult.estimated_delta_value : activeClaim.nimbusRCV - activeClaim.carrierRCV).toLocaleString()}</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-2">
                    <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Expected Margin</div>
                    <div className="text-2xl font-black italic text-emerald-600">{(auditResult ? 42.1 : 38.4)}%</div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase">POST-SUPPLEMENT OPTIMIZATION</div>
                  </div>
                </div>

                {/* Scope Comparison */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-bold uppercase italic tracking-tight flex items-center space-x-2">
                      <Workflow className="w-5 h-5 text-blue-500" />
                      <span>Supplement Architecture</span>
                    </h4>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">Xactimate Template v4.2</span>
                  </div>
                  
                  <div className="overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full text-left">
                      <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-[10px] font-black uppercase text-zinc-500">
                        <tr>
                          <th className="px-6 py-4">Description</th>
                          <th className="px-6 py-4">Qty</th>
                          <th className="px-6 py-4">Unit</th>
                          <th className="px-6 py-4">Price</th>
                          <th className="px-6 py-4 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                        {activeClaim.items.map((item, i) => (
                          <tr key={i} className="text-sm dark:bg-zinc-900/40">
                            <td className="px-6 py-4 font-bold text-zinc-900 dark:text-zinc-100">{item.description}</td>
                            <td className="px-6 py-4 font-mono text-zinc-500">{item.quantity}</td>
                            <td className="px-6 py-4 text-zinc-500">{item.unit}</td>
                            <td className="px-6 py-4 font-mono text-zinc-500">${item.price.toFixed(2)}</td>
                            <td className="px-6 py-4 font-bold text-zinc-900 dark:text-zinc-100 text-right">${item.total.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* System Upgrades */}
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest underline decoration-blue-500 decoration-2 underline-offset-4 mb-4 block">Sovereign Directives: Upgrade Stack</div>
                  <div className="flex flex-wrap gap-3">
                    {activeClaim.upgrades.map((u, i) => (
                      <div key={i} className="px-5 py-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-600 text-xs font-black uppercase tracking-tight flex items-center space-x-2">
                        <Zap className="w-3 h-3 text-emerald-500" />
                        <span>{u}</span>
                      </div>
                    ))}
                    {auditResult?.missing_items.map((item, i) => (
                      <div key={`audit-${i}`} className="px-5 py-3 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-amber-600 text-xs font-black uppercase tracking-tight flex items-center space-x-2">
                        <AlertCircle className="w-3 h-3 text-amber-500" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-24 bg-zinc-50 dark:bg-zinc-900/50 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[4rem] text-center space-y-8">
                <div className="w-24 h-24 bg-zinc-200 dark:bg-zinc-800 rounded-[2rem] flex items-center justify-center rotate-3 scale-110 shadow-xl">
                  <FileSearch className="w-12 h-12 text-zinc-400" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter text-zinc-900 dark:text-white">Deterministic Claim Processor</h3>
                  <p className="text-zinc-500 max-w-sm font-medium">Select a file to initiate the agentic supplement sequence. Our models will automatically cross-reference IRC codes with carrier scopes.</p>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                  <Layers className="w-3 h-3" />
                  <span>Powered by ClaimCore v2.0</span>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Intake Modal */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreating(false)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl p-12 space-y-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">Referral Intake</h3>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Internal Agentic Submission</p>
                  </div>
                </div>
                <button onClick={() => setIsCreating(false)} className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateReferral} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Customer Name</label>
                    <input required type="text" defaultValue="Deborah Harris" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Referral Source</label>
                    <input required type="text" defaultValue="Tammy Kleis" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Property Address</label>
                  <input required type="text" defaultValue="227 Cheyenne Trl, Trenton, TX 75490" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Carrier</label>
                    <input required type="text" defaultValue="Horace Mann" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Claim #</label>
                    <input required type="text" defaultValue="PR02114498" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Policy #</label>
                    <input required type="text" defaultValue="65002540210201" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all placeholder:text-zinc-600" />
                  </div>
                </div>

                <div className="p-8 rounded-[2rem] bg-blue-600/5 border border-blue-600/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest flex items-center space-x-2">
                      <Cpu className="w-3 h-3" />
                      <span>ClaimCore v2.0 Analysis</span>
                    </span>
                    <Zap className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed font-medium italic">Agent Dustin Moore will be assigned as PM. Supplement will automatically include Class 4 IR Storm upgrade package and full gutters scope. ClaimCore will cross-reference IRC 2021 code for audit compliance.</p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-6 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[2rem] font-black italic uppercase tracking-tight text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Initiate Claim Lifecycle
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
