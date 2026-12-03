import React, { useState } from 'react';
import { 
  Home, CheckCircle2, Clock, Calendar, FileText, 
  Download, MessageSquare, Shield, DollarSign, Hammer, 
  MapPin, Phone, User, ExternalLink, AlertCircle
} from 'lucide-react';
import { NimbusLogo } from '../brand/LogoSystem';

export const CustomerDashboardView: React.FC<{
  onOpenBooking?: () => void;
  onOpenEstimator?: () => void;
}> = ({ onOpenBooking, onOpenEstimator }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'photos' | 'documents' | 'messages'>('overview');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'Kyle M. (Lead Project Manager)',
      role: 'Haag Certified Master Inspector',
      time: 'Today, 2:15 PM',
      text: 'Good afternoon Mr. & Mrs. Davis. The City of McKinney roofing permit (#ROOF-2026-0841) was approved this morning. ABC Supply will deliver the Owens Corning Duration Flex shingles tomorrow at 7:30 AM.'
    },
    {
      sender: 'You',
      role: 'Property Owner',
      time: 'Today, 2:40 PM',
      text: 'Thanks Kyle! Will the driveway need to be clear for the shingle conveyor truck?'
    },
    {
      sender: 'Kyle M. (Lead Project Manager)',
      role: 'Haag Certified Master Inspector',
      time: 'Today, 2:45 PM',
      text: 'Yes please, leaving the left side of the driveway open ensures the boom truck can stage bundles directly onto the ridge without touching your landscaping.'
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages(prev => [
      ...prev,
      {
        sender: 'You',
        role: 'Property Owner',
        time: 'Just now',
        text: newMessage
      }
    ]);
    setNewMessage('');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Top Banner / Customer Identity */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase">
                Customer Portal • Active Project
              </span>
              <span className="text-zinc-500 text-xs font-mono">Job #NMB-2026-TX75070</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight flex items-center space-x-3">
              <span>Stonebridge Ranch Project</span>
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
              <span className="flex items-center space-x-1 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>7421 Stonebridge Ranch Blvd, McKinney, TX 75070</span>
              </span>
              <span className="text-zinc-600">•</span>
              <span>Owner: Davis Family</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-right">
              <div className="text-[10px] font-mono text-zinc-400 uppercase">Dedicated Supervisor</div>
              <div className="text-sm font-bold text-white">Kyle Montgomery</div>
              <div className="text-xs text-cyan-400 font-mono">(214) 612-6696 (Ext 104)</div>
            </div>
          </div>
        </div>

        {/* Project Pipeline Stepper */}
        <div className="mt-8 pt-6 border-t border-zinc-800">
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs font-mono">
            {[
              { label: 'Drone Flight', status: 'Done', complete: true },
              { label: 'Haag Audit', status: 'Done', complete: true },
              { label: 'Permit Issued', status: 'Done', complete: true },
              { label: 'Materials Staged', status: 'Active', active: true },
              { label: 'Installation', status: 'Pending', pending: true },
              { label: 'Final Warranty', status: 'Pending', pending: true },
            ].map((st, i) => (
              <div 
                key={i} 
                className={`p-2.5 rounded-xl border ${
                  st.complete 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                    : st.active 
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 ring-1 ring-cyan-500/40' 
                    : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                }`}
              >
                <div className="text-[9px] uppercase tracking-wider mb-1">Step 0{i + 1}</div>
                <div className="font-bold text-white text-[11px] truncate">{st.label}</div>
                <div className="text-[9px] mt-0.5 font-bold">{st.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-3 border-b border-zinc-800 pb-3">
        {[
          { id: 'overview', label: 'Overview & Scope', icon: Home },
          { id: 'photos', label: 'Inspection Photos (9)', icon: FileText },
          { id: 'documents', label: 'Documents & Permits (4)', icon: Download },
          { id: 'messages', label: 'Direct Messages', icon: MessageSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                isActive 
                  ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400' 
                  : 'bg-zinc-900/40 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Scope Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <h3 className="text-base font-bold text-white uppercase tracking-tight">
                  Approved Scope of Restoration
                </h3>
                <span className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-mono font-bold">
                  Class 4 Hail Resistance
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px]">Specified Shingle</span>
                  <div className="font-bold text-white text-sm">Owens Corning Duration Flex</div>
                  <div className="text-cyan-400 text-[11px]">Color: Estate Gray • SBS Modified</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px]">Underlayment & Code</span>
                  <div className="font-bold text-white text-sm">Titanium PSU30 Ice & Water</div>
                  <div className="text-emerald-400 text-[11px]">IRC 2021 R905.1.2 Compliant</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px]">Perimeter Eave Trim</span>
                  <div className="font-bold text-white text-sm">F8 Aluminum Drip Edge</div>
                  <div className="text-emerald-400 text-[11px]">IRC R905.2.8.5 Mandate</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px]">Roof Total Area</span>
                  <div className="font-bold text-white text-sm">48.33 Squares (4,833 sq ft)</div>
                  <div className="text-zinc-400 text-[11px]">7 Facets • 8/12 Primary Pitch</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 space-y-2">
                <div className="text-white font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Production Schedule Confirmed</span>
                </div>
                <p>
                  Tear-off starts Thursday at 7:00 AM with full ground magnetic sweep and tarp protection over swimming pool and exterior AC units.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Financial Breakdown */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-6">
              <h3 className="text-base font-bold text-white uppercase tracking-tight border-b border-zinc-800 pb-4">
                Financial Breakdown
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Gross Claim Scope (RCV):</span>
                  <span className="font-bold text-white">$24,850.00</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Carrier Initial Check (ACV):</span>
                  <span className="font-bold text-white">$16,210.00</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Recoverable Depreciation:</span>
                  <span className="font-bold text-cyan-400">$7,140.00</span>
                </div>
                <div className="flex justify-between text-zinc-400 pt-2 border-t border-zinc-800">
                  <span>Statutory Deductible (HB 2102):</span>
                  <span className="font-bold text-amber-400">$1,500.00</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-800">
                  <span>Homeowner Out of Pocket:</span>
                  <span className="text-emerald-400">$1,500.00 (Deductible only)</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-900/40 text-[10px] font-mono text-blue-300">
                Texas House Bill 2102 requires insureds to pay their property insurance deductible. Nimbus provides certified proof of payment documentation for carrier release of depreciation.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'photos' && (
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: 'Front Facade & Drip Edge', img: '/src/assets/images/nimbus_completed_roof_1781030229901.png', tag: 'POINT 1/9' },
            { title: 'West Slope Test Square (12 hits)', img: '/src/assets/images/nimbus_drone_inspect_1788270869576.jpg', tag: 'POINT 5/9' },
            { title: 'Valley & Flashing Interface', img: '/src/assets/images/nimbus_standing_seam_1788270899661.jpg', tag: 'POINT 8/9' }
          ].map((item, i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-xl group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-zinc-950/80 backdrop-blur-md text-[10px] font-mono font-bold text-cyan-400 border border-zinc-800">
                  {item.tag}
                </div>
              </div>
              <div className="p-4 text-xs font-bold text-white">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
          <h3 className="text-base font-bold text-white uppercase tracking-tight border-b border-zinc-800 pb-4">
            Certified Job Documents
          </h3>
          <div className="space-y-3">
            {[
              { name: 'City of McKinney Roofing Permit (#ROOF-2026-0841)', date: 'Approved Sep 18, 2026', size: '1.2 MB' },
              { name: 'Forensic Scope Audit & IRC 2021 Code Supplement', date: 'Certified Haag Report', size: '4.8 MB' },
              { name: 'Owens Corning 50-Year Platinum Warranty Registration', date: 'Staged for Completion', size: '890 KB' },
              { name: 'EagleView Aerial Roof Measurement CAD Report', date: 'Verified 48.33 SQ', size: '3.4 MB' }
            ].map((doc, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between hover:border-zinc-700 transition-colors">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-xs font-bold text-white">{doc.name}</div>
                    <div className="text-[10px] font-mono text-zinc-500">{doc.date} • {doc.size}</div>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 flex items-center space-x-1.5">
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-6">
          <h3 className="text-base font-bold text-white uppercase tracking-tight border-b border-zinc-800 pb-4">
            Direct Messaging with Project Manager
          </h3>

          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {messages.map((m, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border ${
                m.sender === 'You' 
                  ? 'bg-blue-950/30 border-blue-800/40 ml-8' 
                  : 'bg-zinc-900 border-zinc-800 mr-8'
              }`}>
                <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                  <span className="font-bold text-cyan-400">{m.sender}</span>
                  <span className="text-zinc-500">{m.time}</span>
                </div>
                <p className="text-xs text-zinc-200 leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Ask Kyle a question regarding materials or scheduling..."
              className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
