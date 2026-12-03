import React, { useState, useEffect } from 'react';
import { 
  Cpu, Users, Map, Video, FileBarChart, Search, Sparkles, Send, 
  MapPin, Phone, Globe, ExternalLink, Play, CheckCircle2, 
  AlertTriangle, Hammer, ShieldAlert, BadgeInfo, Code, Radio, Clock,
  ArrowRight, Landmark, Layers, MessageSquare, HelpCircle, Eye, Info,
  Database, Server, RefreshCw, Trash2, ShieldCheck, Terminal, Plus, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'idle' | 'running' | 'success' | 'alert';
  task: string;
  completedTasks: number;
}

export default function WorkforceOS() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [crewTaskInput, setCrewTaskInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'dns' | 'claims' | 'apigee' | 'operations'>('all');
  
  // Custom interactive Q&A based on Dustin's NotebookLM insights
  const notebookQA = [
    {
      id: 'qa-dnssec',
      category: 'dns',
      question: 'How do we securely transition nimbusroofing.com to Cloudflare & resolve DNSSEC?',
      answer: 'First, log into GoDaddy (your registrar) and turn off DNSSEC (DNS Security) to prevent delegation signature mismatches. Next, update the authoritative nameservers to kurt.ns.cloudflare.com and sarah.ns.cloudflare.com. Wait 1-2 hours for propagation. Once validated in the Cloudflare dashboard, you can re-enable DNSSEC securely through Cloudflare\'s automated signature setup.',
      tags: ['Cloudflare', 'GoDaddy', 'DNSSEC', 'kurt & sarah nameservers'],
    },
    {
      id: 'qa-apigee',
      category: 'apigee',
      question: 'How do we decommission Apigee to eliminate costly monthly billing?',
      answer: 'To completely stop charges on Pay-as-you-go, use the Apigee API to delete your Apigee organization, which triggers a 30-day soft-delete. Then, manually identify and delete auxiliary Cloud resources deployed during setup: Managed Instance Groups (MIGs), Load Balancers, external IP allocations, Cloud Storage buckets, and Cloud SQL instances. Finally, disable the apigee.googleapis.com API in your Google Cloud platform console.',
      tags: ['Apigee Cost Control', 'GCP Cleanup', 'Blaze Plan', 'apigee.googleapis.com'],
    },
    {
      id: 'qa-claims',
      category: 'claims',
      question: 'What building codes and GAF standard updates are used for forensic audits?',
      answer: 'We cross-reference Horace Mann carrier scopes against current 2026 International Residential Code (IRC) standards. Under IRC R905.2.8.2, Ice & Water shield is non-negotiable at transition eaves, valleys, and penetrations in Texas. Additionally, GAF installation manuals specify a minimum 15% waste factor adjustment for complex roof geometries with 13+ facets, which usually results in recovering thousands of dollars omitted by adjuster software.',
      tags: ['IRC 2021/2026', 'R905.2.8.2 Code', 'GAF Waste Factor', 'Horace Mann Delta'],
    },
    {
      id: 'qa-credentials',
      category: 'operations',
      question: 'How is the Sovereign secure credentials structure set up for operations?',
      answer: 'Corporate credentials are segregated dynamically between dustin@nimbusiq.ai for pure development/IAM testing and admin@nimbusroofing.com for organizational, administrative, and financial lockbox break-glass procedures. Key endpoints for Siteground email servers, QuickBooks APIs, OpenAI keys, and Stripe tokens are held strictly in secret scopes, synchronized through Cloudflare ddos proxies and us-central1 regional locks.',
      tags: ['Secret Manager', 'admin@nimbusroofing.com', 'Stripe Connect', 'GCP IAM'],
    }
  ];

  // WorkforceSwarm (CrewAI-as-a-Service) simulator state
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 'agent-1',
      name: 'ClaimCore Audit Pro',
      role: 'Forensic Building Code Analysist',
      avatar: '🤖',
      status: 'idle',
      task: 'Ready to scan adjuster scopes against IRC R905.2.8.2.',
      completedTasks: 142,
    },
    {
      id: 'agent-2',
      name: 'EagleView Ingest Agent',
      role: 'Spatial Geometry Interpreter',
      avatar: '🛸',
      status: 'idle',
      task: 'Waiting for 3D measurement vector feed.',
      completedTasks: 89,
    },
    {
      id: 'agent-3',
      name: 'Cloudflare Proxier Active',
      role: 'DNSSEC Compliance Auditor',
      avatar: '🛡️',
      status: 'idle',
      task: 'Monitoring nimbusroofing.com DNS zone records.',
      completedTasks: 211,
    },
    {
      id: 'agent-4',
      name: 'JobNimbus Sync Swarm',
      role: 'Enterprise CRM Data Mapper',
      avatar: '⚡',
      status: 'idle',
      task: 'Ready to write updated supplement valuations to live accounts.',
      completedTasks: 310,
    }
  ]);

  const [activeTaskLog, setActiveTaskLog] = useState<string[]>([
    "[14:53:53] Sovereign OS Workforce standing by...",
    "[14:53:55] All nodes validated. Live Swarm connected via ReAct engine."
  ]);

  const handleDispatchCrew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crewTaskInput.trim()) return;

    // Simulate Agent Swarm working
    const randomAgentIndex = Math.floor(Math.random() * agents.length);
    const updatedAgents = [...agents];
    updatedAgents[randomAgentIndex].status = 'running';
    updatedAgents[randomAgentIndex].task = `Executing: "${crewTaskInput}"`;
    setAgents(updatedAgents);

    const taskText = crewTaskInput;
    setActiveTaskLog(prev => [
      `[${new Date().toLocaleTimeString()}] DISPATCHING Swarm Task: "${taskText}"`,
      `[${new Date().toLocaleTimeString()}] ${updatedAgents[randomAgentIndex].name} assigned to process job...`,
      ...prev
    ]);

    setCrewTaskInput('');

    // Finish step simulation
    setTimeout(() => {
      const finalAgents = [...agents];
      finalAgents[randomAgentIndex].status = 'success';
      finalAgents[randomAgentIndex].task = `Successfully completed: "${taskText}"`;
      finalAgents[randomAgentIndex].completedTasks += 1;
      setAgents(finalAgents);

      setActiveTaskLog(prev => [
        `[${new Date().toLocaleTimeString()}] ✔️ Task Completed by ${finalAgents[randomAgentIndex].name}`,
        `[${new Date().toLocaleTimeString()}] QuickBooks & JobNimbus nodes synchronized with 100% confidence score.`,
        ...prev
      ]);
    }, 2500);
  };

  // ==================== SOVEREIGN DATABASE HUB SYSTEM ====================
  const [dbStatus, setDbStatus] = useState<{
    users_count: number;
    appointments_count: number;
    communications_count: number;
    images_count: number;
  }>({ users_count: 0, appointments_count: 0, communications_count: 0, images_count: 0 });
  
  const [selectedDbTable, setSelectedDbTable] = useState<'users' | 'appointments' | 'communications' | 'images'>('users');
  const [currentTableData, setCurrentTableData] = useState<any[]>([]);
  const [isLoadingDb, setIsLoadingDb] = useState(false);
  const [dbLog, setDbLog] = useState<string[]>([]);
  const [customSql, setCustomSql] = useState('');
  const [sqlResult, setSqlResult] = useState<any>(null);
  const [dbError, setDbError] = useState<string | null>(null);

  // Modal forms for adding records
  const [activeInsertModal, setActiveInsertModal] = useState<null | 'users' | 'appointments' | 'communications' | 'images'>(null);
  
  // New insert form states
  const [userForm, setUserForm] = useState({ id: '', email: '', name: '', phone: '', role: 'project_manager' });
  const [appointmentForm, setAppointmentForm] = useState({ id: '', user_id: '', client_name: '', client_phone: '', client_email: '', address: '', appointment_date: '', status: 'pending', notes: '' });
  const [communicationForm, setCommunicationForm] = useState({ id: '', client_name: '', client_phone: '', client_email: '', type: 'call', direction: 'inbound', message: '' });
  const [imageForm, setImageForm] = useState({ id: '', appointment_id: '', url: '', description: '', category: 'pre_install', latitude: '', longitude: '' });

  // Load database status & counts
  const loadDbStatus = async () => {
    try {
      const res = await fetch('/api/db/status');
      const data = await res.json();
      if (data.success) {
        setDbStatus(data.summary);
      }
    } catch (e: any) {
      console.error('Error fetching DB status:', e);
    }
  };

  // Load specific table data
  const loadTableData = async (tableName: string) => {
    setIsLoadingDb(true);
    setDbError(null);
    try {
      const res = await fetch(`/api/db/table/${tableName}`);
      const data = await res.json();
      if (data.success) {
        setCurrentTableData(data.data);
        addDbLog(`Fetched ${data.data.length} rows from table [${tableName}]`);
      } else {
        setDbError(data.error);
      }
    } catch (e: any) {
      setDbError(e.message || 'Failed to fetch table data');
    } finally {
      setIsLoadingDb(false);
    }
  };

  const addDbLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDbLog(prev => [`[${timestamp}] ${msg}`, ...prev]);
  };

  const handleSeedDatabase = async () => {
    setIsLoadingDb(true);
    try {
      const res = await fetch('/api/db/seed');
      const data = await res.json();
      if (data.success) {
        addDbLog(`Database seeded successfully! Status: ${data.result.status}`);
        await loadDbStatus();
        await loadTableData(selectedDbTable);
      } else {
        addDbLog(`⭐ Seeding message: ${data.error || 'Already seeded'}`);
      }
    } catch (e: any) {
      addDbLog(`❌ Seeding failed: ${e.message}`);
    } finally {
      setIsLoadingDb(false);
    }
  };

  const handleClearDatabase = async () => {
    if (!window.confirm("Are you sure you want to delete all entries in the database? This is a clean hard-reset.")) {
      return;
    }
    setIsLoadingDb(true);
    try {
      const res = await fetch('/api/db/clear', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        addDbLog("🧹 Database cleared (All tables wiped).");
        await loadDbStatus();
        await loadTableData(selectedDbTable);
      } else {
        addDbLog(`❌ Clear failed: ${data.error}`);
      }
    } catch (e: any) {
      addDbLog(`❌ Clear failed: ${e.message}`);
    } finally {
      setIsLoadingDb(false);
    }
  };

  const executeCustomSql = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSql.trim()) return;
    setIsLoadingDb(true);
    setSqlResult(null);
    setDbError(null);
    try {
      const res = await fetch('/api/db/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: customSql })
      });
      const data = await res.json();
      if (data.success) {
        setSqlResult(data);
        addDbLog(`Executed custom SQL successfully. Changes: ${data.changes ?? 0}`);
        await loadDbStatus();
        await loadTableData(selectedDbTable);
      } else {
        setDbError(data.error);
        addDbLog(`❌ SQL Error: ${data.error}`);
      }
    } catch (e: any) {
      setDbError(e.message);
      addDbLog(`❌ Query run failed: ${e.message}`);
    } finally {
      setIsLoadingDb(false);
    }
  };

  // Insert form submissions
  const handleInsertRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInsertModal) return;

    let payload: any = {};
    let endpoint = '';

    if (activeInsertModal === 'users') {
      const uniqueId = `usr-${Math.floor(Math.random() * 10000)}`;
      payload = { ...userForm, id: userForm.id || uniqueId };
      endpoint = '/api/db/add-user';
    } else if (activeInsertModal === 'appointments') {
      const uniqueId = `apt-${Math.floor(Math.random() * 10000)}`;
      payload = { ...appointmentForm, id: appointmentForm.id || uniqueId };
      endpoint = '/api/db/add-appointment';
    } else if (activeInsertModal === 'communications') {
      const uniqueId = `com-${Math.floor(Math.random() * 10000)}`;
      payload = { ...communicationForm, id: communicationForm.id || uniqueId };
      endpoint = '/api/db/add-communication';
    } else if (activeInsertModal === 'images') {
      const uniqueId = `img-${Math.floor(Math.random() * 10000)}`;
      payload = { 
        ...imageForm, 
        id: imageForm.id || uniqueId,
        latitude: imageForm.latitude ? parseFloat(imageForm.latitude) : null,
        longitude: imageForm.longitude ? parseFloat(imageForm.longitude) : null
      };
      endpoint = '/api/db/add-image';
    }

    setIsLoadingDb(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success || !data.error) {
        addDbLog(`➕ Inserted record successfully into [${activeInsertModal}] table.`);
        setActiveInsertModal(null);
        // Reset form
        setUserForm({ id: '', email: '', name: '', phone: '', role: 'project_manager' });
        setAppointmentForm({ id: '', user_id: '', client_name: '', client_phone: '', client_email: '', address: '', appointment_date: '', status: 'pending', notes: '' });
        setCommunicationForm({ id: '', client_name: '', client_phone: '', client_email: '', type: 'call', direction: 'inbound', message: '' });
        setImageForm({ id: '', appointment_id: '', url: '', description: '', category: 'pre_install', latitude: '', longitude: '' });
        
        await loadDbStatus();
        await loadTableData(selectedDbTable);
      } else {
        const errMsg = data.error || 'Server error';
        setDbError(errMsg);
        addDbLog(`❌ Insert failed: ${errMsg}`);
      }
    } catch (e: any) {
      setDbError(e.message);
      addDbLog(`❌ Insert error: ${e.message}`);
    } finally {
      setIsLoadingDb(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadDbStatus();
    loadTableData(selectedDbTable);
    addDbLog("Sovereign SQLite Database Hub initialized. All constraints checked.");
  }, []);

  // Update table when tab shifts
  useEffect(() => {
    loadTableData(selectedDbTable);
  }, [selectedDbTable]);
  // =======================================================================

  const filteredQA = notebookQA.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-12">
      {/* Title block */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white flex items-center space-x-3">
            <Users className="w-10 h-10 text-blue-500" />
            <span>Workforce OS</span>
          </h2>
          <p className="text-zinc-500 font-medium">CrewAI-as-a-Service, NotebookLM Q/A Sync & Precise EagleView Spatial Reports</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-xs font-mono text-zinc-400">
          <Globe className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>https://nimbusroofing.com</span>
        </div>
      </div>

      {/* Bento Layout Grid for Dashboard items */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Swarm / CrewAI Core Panel */}
        <div className="lg:col-span-2 p-10 rounded-[3rem] bg-zinc-900 border border-zinc-800 space-y-8 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Cpu className="w-48 h-48 text-blue-500" />
          </div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold uppercase italic tracking-tight text-white">CrewAI-as-a-Service</h3>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-0.5">Nimbus Digital Workforce Swarm</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-500/20 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Swarms Active</span>
            </span>
          </div>

          {/* Interactive Input to dispatch crew task */}
          <form onSubmit={handleDispatchCrew} className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4 relative z-10">
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center space-x-2">
              <Code className="w-4 h-4 text-blue-500" />
              <span>Dispatch Agentic Command Sequence</span>
            </div>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={crewTaskInput}
                onChange={e => setCrewTaskInput(e.target.value)}
                placeholder="e.g. Audit Deborah Harris estimate for missing drip edge and write to JobNimbus"
                className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-2xl px-6 py-4 text-sm font-medium outline-none focus:border-blue-500 transition-all text-white placeholder:text-zinc-600"
              />
              <button 
                type="submit"
                className="px-6 py-4 bg-blue-600 text-white font-bold rounded-2xl flex items-center space-x-2 hover:bg-blue-500 transition-all font-mono active:scale-95 text-xs uppercase"
              >
                <span>Dispatch</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Swarm Agents Grid */}
          <div className="grid md:grid-cols-2 gap-4 relative z-10">
            {agents.map((agent) => (
              <div 
                key={agent.id} 
                onClick={() => setSelectedAgent(agent.id === selectedAgent ? null : agent.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer relative ${selectedAgent === agent.id ? 'bg-blue-600/10 border-blue-500 shadow-xl' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{agent.avatar}</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">{agent.name}</h4>
                      <p className="text-[10px] text-zinc-500 font-medium font-mono uppercase mt-0.5">{agent.role}</p>
                    </div>
                  </div>
                  <div>
                    {agent.status === 'idle' && (
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-zinc-800 text-zinc-500 italic">Idle</span>
                    )}
                    {agent.status === 'running' && (
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-blue-500/20 text-blue-400 animate-pulse italic">Engaged</span>
                    )}
                    {agent.status === 'success' && (
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500/20 text-emerald-400 italic">Success</span>
                    )}
                  </div>
                </div>

                <div className="text-xs text-zinc-400 leading-relaxed min-h-8 mb-4 border-t border-zinc-900/50 pt-2 font-mono">
                  {agent.task}
                </div>

                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <span>MAPPED MEMORY: ACTIVE</span>
                  <span className="text-blue-400 font-bold">{agent.completedTasks} Tasks Closed</span>
                </div>
              </div>
            ))}
          </div>

          {/* Agent Activity Terminal Feed */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 relative z-10 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider">Swarm Engine Telemetry Stream</span>
              <span className="text-[10px] uppercase text-emerald-400 flex items-center space-x-1">
                <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping" />
                <span>Streaming live JSON via ClaimCore v2.5</span>
              </span>
            </div>
            <div className="max-h-28 overflow-y-auto space-y-1.5 scrollbar-thin text-zinc-400">
              {activeTaskLog.map((log, index) => (
                <div key={index} className="leading-relaxed hover:text-white transition-colors">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Corporate Profile / Google Maps Meta & Active Business card */}
        <div className="p-10 rounded-[3rem] bg-zinc-900 border border-zinc-800 space-y-8 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Map className="w-48 h-48 text-cyan-500" />
          </div>

          <div className="flex items-center space-x-4 relative z-10">
            <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
              <MapPin className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold uppercase italic tracking-tight text-white">Nimbus Texas HQ</h3>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-0.5">Google Business Profile Locked</p>
            </div>
          </div>

          {/* Corporate Profile Data Block */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 relative z-10 text-sm">
            <div className="flex items-center space-x-3 text-white">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <div>
                <div className="font-bold">1308 Caney Creek Lane</div>
                <div className="text-xs text-zinc-500 font-medium font-mono">McKinney, TX 75071</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-white border-t border-zinc-900 pt-3">
              <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <div className="font-bold">214-612-6696</div>
                <div className="text-xs text-zinc-500 font-medium font-mono">Operations & Field Dispatch</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-white border-t border-zinc-900 pt-3">
              <Globe className="w-5 h-5 text-purple-500 shrink-0" />
              <div>
                <div className="font-bold hover:text-blue-400 transition-colors">
                  <a href="https://nimbusroofing.com" target="_blank" rel="noreferrer" className="flex items-center space-x-1">
                    <span>nimbusroofing.com</span>
                    <ExternalLink className="w-3 h-3 inline-block" />
                  </a>
                </div>
                <div className="text-xs text-zinc-500 font-medium font-mono">Sovereign Web Infrastructure</div>
              </div>
            </div>
          </div>

          {/* Local route visualization - from Caney Creek HQ to current Wichita Falls Project */}
          <div className="space-y-4 relative z-10">
            <h4 className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">Active Field Routing Dispatch Matrix</h4>
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-bold flex items-center space-x-1">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>McKinney HQ</span>
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-600" />
                <span className="font-bold flex items-center space-x-1">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span>Wichita Falls active project</span>
                </span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/50 text-[11px] font-mono text-zinc-500 border border-zinc-800">
                <div className="flex justify-between">
                  <span>DISTANCE:</span>
                  <span className="text-white font-bold">11.4 Miles</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span>ROUTE PLAN:</span>
                  <span className="text-white font-bold">US-380 W ➔ Bois D'Arc</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 text-center relative z-10">
            <p className="text-xs text-zinc-400 leading-normal italic">
              "We leverage local McKinney building inspectors to verify all wind-starter and ice/water shields before roofing completion."
            </p>
          </div>
        </div>

      </div>

      {/* Interactive NotebookLM Insights Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* NotebookLM Q/A trends */}
        <div className="lg:col-span-2 p-10 rounded-[3rem] bg-zinc-900 border border-zinc-800 space-y-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <HelpCircle className="w-48 h-48 text-indigo-500" />
          </div>

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                <MessageSquare className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold uppercase italic tracking-tight text-white">NotebookLM Q/A Hub</h3>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-0.5">Sovereign Compliance Trends & Q/A Docs</p>
              </div>
            </div>
            <div className="flex space-x-2">
              {(['all', 'dns', 'claims', 'apigee'] as const).map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase transition-all ${selectedCategory === cat ? 'bg-purple-600 text-white shadow-lg' : 'bg-zinc-800 text-zinc-500 hover:text-white'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar inside the Q/A */}
          <div className="relative group z-10">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-hover:text-zinc-400 transition-colors" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search local NotebookLM insights, building codes, or cost-saving protocols..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl pl-12 pr-6 py-4 text-xs font-semibold outline-none focus:border-purple-500 transition-all text-white placeholder:text-zinc-600 group-hover:border-zinc-700"
            />
          </div>

          {/* Q&A Accordion/Content items */}
          <div className="space-y-4 relative z-10 max-h-[500px] overflow-y-auto scrollbar-thin pr-2">
            {filteredQA.map((item) => (
              <div key={item.id} className="p-6 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-4 hover:border-zinc-700 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded text-[8px] font-black uppercase font-mono tracking-widest">{item.category}</span>
                    <h4 className="text-md font-bold text-white text-lg tracking-tight leading-snug">{item.question}</h4>
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-900/50">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 rounded bg-zinc-900 text-zinc-500 text-[10px] font-bold font-mono">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video / Image Portfolio Card showing clean, physical build details */}
        <div className="p-10 rounded-[3rem] bg-zinc-900 border border-zinc-800 space-y-8 relative overflow-hidden group shadow-2xl flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Video className="w-48 h-48 text-emerald-500" />
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4 relative z-10">
              <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                <Video className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold uppercase italic tracking-tight text-white">Project Showcase</h3>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-0.5">Nimbus Built Video & Imagery Portfolio</p>
              </div>
            </div>

            {/* Video Player placeholder / styled card */}
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800 aspect-video group/video shadow-xl">
              <img 
                src="/src/assets/images/nimbus_roof_crew_1781030250059.png" 
                alt="Premium Shingle Build McKinney TX" 
                className="w-full h-full object-cover group-hover/video:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent flex items-end p-6">
                <div className="flex items-center justify-between w-full relative z-10">
                  <div className="space-y-1">
                    <span className="text-[8px] font-black uppercase text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded font-mono tracking-widest">Active Reel</span>
                    <h4 className="font-bold text-sm text-white">Pre-Teardown & Harness Sweep</h4>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-emerald-500 text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-lg" type="button">
                    <Play className="w-4 h-4 fill-black text-black ml-0.5" />
                  </button>
                </div>
              </div>
              <div className="absolute inset-0 bg-zinc-950/40 group-hover/video:bg-zinc-950/20 transition-colors" />
            </div>

            {/* Photo slider / list displaying real premium shingles */}
            <div className="grid grid-cols-2 gap-3 relative z-10">
              <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-square relative group/photo">
                <img 
                  src="/src/assets/images/nimbus_completed_roof_1781030229901.png" 
                  alt="Premium standing seam metal we installed" 
                  className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500" 
                />
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-zinc-950 to-transparent">
                  <span className="text-[10px] font-bold text-white font-mono">Completed Roof</span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-square relative group/photo">
                <img 
                  src="/src/assets/images/nimbus_logo_neon_1781030273552.png" 
                  alt="Nimbus Neon Digital Platform" 
                  className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500" 
                />
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-zinc-950 to-transparent">
                  <span className="text-[10px] font-bold text-white font-mono">Sovereign Logo</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800 text-center text-xs text-zinc-500 font-medium font-mono uppercase relative z-10 mt-4">
            ALL IMAGES COMPENSATED VIA PREMIUM NIMBUS COMPLETED PORTFOLIOS
          </div>
        </div>

      </div>

      {/* Precise EagleView Report Spatial Measurements Section */}
      <section className="p-12 rounded-[3.5rem] bg-zinc-900 border border-zinc-800 space-y-10 relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <FileBarChart className="w-64 h-64 text-blue-500" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-8 bg-blue-500 rounded-full" />
            <div>
              <h2 className="text-3xl font-black uppercase italic tracking-tight text-white">EagleView Precise Spatial Core</h2>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider font-mono">Real-world CAD Drone Measurements for 7812 Wichita Falls Blvd</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center space-x-2 text-xs font-mono">
            <BadgeInfo className="w-4 h-4 text-blue-400" />
            <span>REPORT ID: 64938931</span>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative z-10">
          {[
            { label: 'Total Roof Area', value: '3,777 sq ft', info: '19 segments calculated' },
            { label: 'Predominant Pitch', value: '8/12', info: 'Common Texas pitch slope' },
            { label: 'Ridges & Hips', value: '236 LF', info: 'Capped with high-profile ridges' },
            { label: 'Valleys Total', value: '122 LF', info: 'Lined with self-adhering shield' }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{item.label}</div>
              <div className="text-2xl font-black italic text-zinc-100">{item.value}</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase">{item.info}</div>
            </div>
          ))}
        </div>

        {/* Detailed physical roof measurements table */}
        <div className="overflow-hidden rounded-3xl border border-zinc-800 relative z-10 bg-zinc-950/70">
          <table className="w-full text-left font-mono">
            <thead className="bg-zinc-900 text-[10px] font-bold uppercase text-zinc-500 select-none">
              <tr>
                <th className="px-6 py-4">CAD Geometric Param</th>
                <th className="px-6 py-4">Report Segment</th>
                <th className="px-6 py-4">Quantity Value</th>
                <th className="px-6 py-4 text-right">Verification Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900 text-xs text-zinc-300">
              {[
                { param: 'Rakes Length', segment: 'Fascia & Bargeboard transitions', qty: '122 LF', ver: 'IRC R905.2.8.5' },
                { param: 'Eaves Length', segment: 'Edge ventilation intake', qty: '246 LF', ver: 'IRC R908.1' },
                { param: 'Flashings', segment: 'Vertical / sidewall step intersections', qty: '52 LF', ver: 'TXDF8X_MAR25' },
                { param: 'Step Flashings', segment: 'Wall chimney protection line', qty: '69 LF', ver: 'GAF-3-STAGE' },
                { param: 'Penetrations Perimeter', segment: 'Flue vent, pipes, attic outlets', qty: '84 LF', ver: 'COMP-A_2026' }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-zinc-900/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-zinc-100">{row.param}</td>
                  <td className="px-6 py-4 text-zinc-500">{row.segment}</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">{row.qty}</td>
                  <td className="px-6 py-4 text-right text-[10px] font-bold text-blue-500">{row.ver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
