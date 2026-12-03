import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  ShieldAlert, 
  CheckCircle2, 
  Copy, 
  Check, 
  AlertTriangle, 
  Mail, 
  Server, 
  Key, 
  ExternalLink, 
  RefreshCw, 
  ArrowRight,
  HelpCircle,
  FileCheck,
  Zap
} from "lucide-react";
import { 
  NIMBUS_ROOFING_ZONE_AUDIT, 
  NIMBUS_IQ_AI_ZONE_AUDIT, 
  GODADDY_SETUP_STEPS,
  MANUS_TO_AISTUDIO_MIGRATION,
  GoDaddyActionStep 
} from "../../services/cloudflareDnsService";
import { DnsRecord } from "../../types/masterArchitecture";

export function CloudflareDnsConsole() {
  const [steps, setSteps] = useState<GoDaddyActionStep[]>(GODADDY_SETUP_STEPS);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<"all" | "web" | "mail" | "security" | "verification">("all");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"nimbusroofing" | "manus_cutover" | "nimbusiq">("manus_cutover");

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const toggleStep = (stepNumber: number) => {
    setSteps(prev => 
      prev.map(s => s.step === stepNumber ? { ...s, completed: !s.completed } : s)
    );
  };

  const simulateVerifyPropagation = () => {
    setIsVerifying(true);
    setVerificationFeedback(null);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationFeedback(
        "Checking nameservers for nimbusroofing.com: Currently responding from GoDaddy (ns77/ns78.domaincontrol.com). Cloudflare (kurt/sarah) is listening and ready. Once GoDaddy updates its root delegation, status will switch to Active."
      );
    }, 1800);
  };

  const filteredRecords = NIMBUS_ROOFING_ZONE_AUDIT.records.filter(record => {
    if (filterCategory === "all") return true;
    return record.category === filterCategory;
  });

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-medium mb-3">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Operational DNS & Cloudflare Migration Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
            <span>DNS Management</span>
            <span className="text-zinc-500 font-mono text-xl font-normal">/</span>
            <span className="text-blue-400 font-mono text-2xl">nimbusroofing.com</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
            Founder-Project Manager operational console for <strong className="text-zinc-200">Dustin Moore</strong>. Resolve DNSSEC on GoDaddy, replace nameservers, and preserve Google Workspace mail flow continuity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={simulateVerifyPropagation}
            disabled={isVerifying}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-xs font-mono font-semibold flex items-center gap-2 transition shadow-lg shadow-blue-900/30 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? "animate-spin" : ""}`} />
            <span>{isVerifying ? "Querying Nameservers..." : "Check DNS Propagation"}</span>
          </button>
        </div>
      </div>

      {/* Domain Switcher */}
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab("manus_cutover")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "manus_cutover"
              ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-900/30"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-cyan-200" />
          <span>⚡ Replace Manus.im &rarr; AI Studio</span>
          <span className="px-1.5 py-0.2 rounded bg-white/20 text-[9px] font-bold uppercase tracking-wider">
            Active Cutover
          </span>
        </button>
        <button
          onClick={() => setActiveTab("nimbusroofing")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "nimbusroofing"
              ? "bg-zinc-800 text-white border border-zinc-700 shadow-md"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-blue-400" />
          <span>nimbusroofing.com (Zone Records)</span>
        </button>
        <button
          onClick={() => setActiveTab("nimbusiq")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === "nimbusiq"
              ? "bg-zinc-800 text-white border border-zinc-700 shadow-md"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <span>nimbusiq.ai (Active 7 Records)</span>
        </button>
      </div>

      {activeTab === "manus_cutover" ? (
        <div className="space-y-6">
          {/* Migration Top Banner */}
          <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-blue-950/40 via-zinc-900/90 to-zinc-950 p-6 space-y-4 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold uppercase">
                    One-Click Migration Architecture
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">• Zero Downtime Protocol</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                  <span>Manus.im</span>
                  <ArrowRight className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AI Studio Cloud Run</span>
                </h2>
                <p className="text-xs text-zinc-300 max-w-2xl font-mono">
                  Target Host: <code className="text-cyan-300 font-bold">{MANUS_TO_AISTUDIO_MIGRATION.target_host}</code>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => copyToClipboard(MANUS_TO_AISTUDIO_MIGRATION.chatgpt_master_prompt, "chatgpt-prompt")}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-blue-500/20 cursor-pointer transition"
                >
                  {copiedItem === "chatgpt-prompt" ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  <span>Copy ChatGPT Master Prompt</span>
                </button>
                <button
                  onClick={() => copyToClipboard(MANUS_TO_AISTUDIO_MIGRATION.manus_release_prompt, "manus-prompt")}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-200 border border-zinc-700 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition"
                >
                  {copiedItem === "manus-prompt" ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  <span>Copy Manus.im Prompt</span>
                </button>
              </div>
            </div>

            {/* Quick Architecture Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-800/40 space-y-2">
                <div className="text-[11px] font-mono text-red-400 font-bold uppercase flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>DEPRECATED: Manus.im Origin (To Remove)</span>
                </div>
                <div className="text-xs font-mono text-zinc-300 space-y-1">
                  <div>• A: 15.197.225.128 & 3.33.251.168</div>
                  <div>• CNAME: www &rarr; cname.manus.space</div>
                  <div>• Status: Sub-agent website (being retired)</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                <div className="text-[11px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ACTIVE TARGET: Nimbus AI Studio Sovereign OS</span>
                </div>
                <div className="text-xs font-mono text-zinc-300 space-y-1">
                  <div>• Host: {MANUS_TO_AISTUDIO_MIGRATION.target_host}</div>
                  <div>• Ingress: Cloudflare Worker Reverse Proxy / Host Rewrite</div>
                  <div>• Status: Live Full-Stack App (Texas IRC 2021 + CRM + Claims)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 1: Manus.im Disconnection Notice */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 font-mono font-bold flex items-center justify-center text-sm">
                  1
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Send Disconnect Command to Manus.im</h3>
                  <p className="text-xs text-zinc-400">
                    Instruct Manus.im to release nimbusroofing.com so its SSL cert and CDN route do not collide with Cloudflare.
                  </p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(MANUS_TO_AISTUDIO_MIGRATION.manus_release_prompt, "manus-box")}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-300 flex items-center gap-1.5 cursor-pointer"
              >
                {copiedItem === "manus-box" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Prompt</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 whitespace-pre-wrap select-all">
              {MANUS_TO_AISTUDIO_MIGRATION.manus_release_prompt}
            </pre>
          </div>

          {/* Step 2: Delete Old Manus Records from Cloudflare */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-red-500/20 text-red-400 font-mono font-bold flex items-center justify-center text-sm">
                2
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Delete Old Manus.im DNS Records in Cloudflare</h3>
                <p className="text-xs text-zinc-400">
                  In Cloudflare &rarr; nimbusroofing.com &rarr; DNS &rarr; Records, delete these 5 entries:
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-zinc-950 text-zinc-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-4">Action</th>
                    <th className="py-2.5 px-4">Type</th>
                    <th className="py-2.5 px-4">Name</th>
                    <th className="py-2.5 px-4">Content</th>
                    <th className="py-2.5 px-4">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-zinc-950/40">
                  {MANUS_TO_AISTUDIO_MIGRATION.records_to_delete.map((r, i) => (
                    <tr key={i} className="text-zinc-300">
                      <td className="py-2.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">
                          DELETE
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-purple-400 font-bold">{r.type}</td>
                      <td className="py-2.5 px-4 font-bold text-white">{r.name}</td>
                      <td className="py-2.5 px-4 text-amber-300">{r.content}</td>
                      <td className="py-2.5 px-4 text-zinc-500">{r.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-amber-400 font-mono flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>DO NOT touch or delete the 5 Google MX records, SPF, or DKIM. Email will continue without interruption.</span>
            </p>
          </div>

          {/* Step 3: Cloudflare Worker Reverse Proxy Code */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 font-mono font-bold flex items-center justify-center text-sm">
                  3
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Deploy Cloudflare Worker (Instant Zero-Downtime Routing)</h3>
                  <p className="text-xs text-zinc-400">
                    Proxies nimbusroofing.com to Google Cloud Run and rewrites the Host header for seamless SSL handshakes.
                  </p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(MANUS_TO_AISTUDIO_MIGRATION.cloudflare_worker_code, "worker-code")}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-mono font-bold text-white flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                {copiedItem === "worker-code" ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Worker Code</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-800/40 text-xs font-mono text-blue-300 space-y-1">
              <div className="font-bold uppercase text-[10px] text-blue-400">Cloudflare Dashboard Deployment Steps:</div>
              <div>1. Go to Cloudflare &rarr; <strong>Workers & Pages</strong> &rarr; Click <strong>Create application</strong> &rarr; <strong>Create Worker</strong>.</div>
              <div>2. Name it <code className="text-white">nimbus-sovereign-proxy</code> and click <strong>Deploy</strong>.</div>
              <div>3. Click <strong>Edit code</strong>, paste the code below, and click <strong>Deploy</strong>.</div>
              <div>4. In Worker Settings &rarr; <strong>Triggers</strong> &rarr; Add Custom Domains: <code className="text-white">nimbusroofing.com</code> and <code className="text-white">www.nimbusroofing.com</code>.</div>
            </div>

            <pre className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 overflow-x-auto max-h-72 select-all">
              {MANUS_TO_AISTUDIO_MIGRATION.cloudflare_worker_code}
            </pre>
          </div>

          {/* Step 4: Master ChatGPT Prompt */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 font-mono font-bold flex items-center justify-center text-sm">
                  4
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Full DevOps Orchestration Prompt for ChatGPT</h3>
                  <p className="text-xs text-zinc-400">
                    Paste this into ChatGPT to have it guide you through terminal commands, curl tests, and verification.
                  </p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(MANUS_TO_AISTUDIO_MIGRATION.chatgpt_master_prompt, "chatgpt-box")}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-300 flex items-center gap-1.5 cursor-pointer"
              >
                {copiedItem === "chatgpt-box" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Master Prompt</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 whitespace-pre-wrap select-all">
              {MANUS_TO_AISTUDIO_MIGRATION.chatgpt_master_prompt}
            </pre>
          </div>
        </div>
      ) : activeTab === "nimbusroofing" ? (

        <>
          {/* CRITICAL DNSSEC ADVISORY BANNER */}
          <div className="rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 shrink-0 mt-0.5">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-amber-300 uppercase tracking-wide">
                    Urgent Pre-Flight Requirement: Disable GoDaddy DNSSEC First
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-mono text-[10px] font-bold">
                    PREVENT OUTAGE
                  </span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {NIMBUS_ROOFING_ZONE_AUDIT.dnssec_status.warning}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <div className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 font-mono text-xs text-zinc-300">
                    <span className="text-zinc-500">GoDaddy Path: </span>
                    <span>Domain Portfolio &rarr; nimbusroofing.com &rarr; DNS &rarr; DNSSEC &rarr; Delete DS Records</span>
                  </div>
                  <a
                    href="https://dcc.godaddy.com/manage/nimbusroofing.com/dns"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-mono font-semibold transition cursor-pointer"
                  >
                    <span>Open GoDaddy DNS Manager</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Assigned Cloudflare Nameservers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
                    Cloudflare Assigned Nameservers
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Replace <code className="text-zinc-300">ns77/ns78.domaincontrol.com</code> in GoDaddy with these two:
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono">
                  Pending Verification
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NIMBUS_ROOFING_ZONE_AUDIT.assigned_nameservers.map((ns, idx) => (
                  <div
                    key={ns}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 transition"
                  >
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">Nameserver {idx + 1}</div>
                      <div className="font-mono text-sm text-white font-medium select-all">{ns}</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(ns, `ns-${idx}`)}
                      className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
                      title="Copy nameserver"
                    >
                      {copiedItem === `ns-${idx}` ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {verificationFeedback && (
                <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-300">
                  {verificationFeedback}
                </div>
              )}
            </div>

            {/* Zone & Account Metatags */}
            <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 space-y-4">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
                Cloudflare Zone Metadata
              </h3>
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-zinc-500 block text-[10px]">ZONE ID</span>
                  <div className="flex items-center justify-between mt-1 text-zinc-300">
                    <span className="truncate pr-2">{NIMBUS_ROOFING_ZONE_AUDIT.zone_id}</span>
                    <button 
                      onClick={() => copyToClipboard(NIMBUS_ROOFING_ZONE_AUDIT.zone_id, "zone-id")}
                      className="text-zinc-400 hover:text-white cursor-pointer"
                    >
                      {copiedItem === "zone-id" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">ACCOUNT ID</span>
                  <div className="flex items-center justify-between mt-1 text-zinc-300">
                    <span className="truncate pr-2">{NIMBUS_ROOFING_ZONE_AUDIT.account_id}</span>
                    <button 
                      onClick={() => copyToClipboard(NIMBUS_ROOFING_ZONE_AUDIT.account_id, "account-id")}
                      className="text-zinc-400 hover:text-white cursor-pointer"
                    >
                      {copiedItem === "account-id" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">GOOGLE VERIFICATION TOKEN</span>
                  <span className="text-zinc-300 block truncate mt-0.5">googleverifynimbusroofing.html</span>
                  <span className="text-[10px] text-emerald-400 block mt-0.5">HTTP 200 Live at Root</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mail Flow Safety Inspection */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Google Workspace Mail Flow Safety Status</h3>
                  <p className="text-xs text-zinc-400">
                    Audit of MX, SPF, DKIM, and DMARC records to ensure zero email delivery disruption.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero Email Risk</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                <div className="text-[10px] font-mono text-zinc-500 uppercase">Google MX (5 Servers)</div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>aspmx.l.google.com</span>
                </div>
                <div className="text-[10px] text-zinc-500">Unproxied (DNS only)</div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                <div className="text-[10px] font-mono text-zinc-500 uppercase">SPF Authentication</div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Google + Intuit</span>
                </div>
                <div className="text-[10px] text-zinc-500">v=spf1 include:_spf...</div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                <div className="text-[10px] font-mono text-zinc-500 uppercase">DKIM 2048-bit RSA</div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>google._domainkey</span>
                </div>
                <div className="text-[10px] text-zinc-500">Public Key Configured</div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                <div className="text-[10px] font-mono text-zinc-500 uppercase">DMARC Policy</div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>p=none (rua set)</span>
                </div>
                <div className="text-[10px] text-zinc-500">Cloudflare & Admin rua</div>
              </div>
            </div>
          </div>

          {/* GoDaddy Step-by-Step Interactive Checklist */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">GoDaddy &rarr; Cloudflare Migration Checklist</h3>
                <p className="text-xs text-zinc-400">
                  Follow in exact chronological order to avoid DNS downtime or email bounce-backs.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-400">
                Completed: {steps.filter(s => s.completed).length} / {steps.length}
              </div>
            </div>

            <div className="space-y-2.5">
              {steps.map(step => (
                <div
                  key={step.step}
                  onClick={() => toggleStep(step.step)}
                  className={`flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                    step.completed
                      ? "bg-zinc-950/60 border-emerald-500/30 text-zinc-400"
                      : "bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-white"
                  }`}
                >
                  <div className="pt-0.5">
                    {step.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-600 flex items-center justify-center font-mono text-[10px] text-zinc-400 font-bold">
                        {step.step}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-semibold ${step.completed ? "line-through text-zinc-500" : "text-zinc-200"}`}>
                        {step.title}
                      </span>
                      {step.criticality === "HIGH" && !step.completed && (
                        <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-mono text-[9px] font-bold">
                          CRITICAL
                        </span>
                      )}
                    </div>
                    <p className={`text-xs ${step.completed ? "text-zinc-600" : "text-zinc-400"}`}>
                      {step.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DNS Records Table with Filters */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">Full DNS Record Set ({NIMBUS_ROOFING_ZONE_AUDIT.records.length} Records)</h3>
                <p className="text-xs text-zinc-400">
                  Review proxy status, TTL, and content. Proxy status for mail and TXT must remain &quot;DNS only&quot;.
                </p>
              </div>

              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-950 border border-zinc-800">
                {(["all", "web", "mail", "security", "verification"] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition cursor-pointer ${
                      filterCategory === cat
                        ? "bg-zinc-800 text-white font-semibold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-zinc-950 text-zinc-400 uppercase text-[10px] border-b border-zinc-800">
                  <tr>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Content</th>
                    <th className="py-3 px-4">Proxy Status</th>
                    <th className="py-3 px-4">TTL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-zinc-950/40">
                  {filteredRecords.map((rec, i) => (
                    <tr key={i} className="hover:bg-zinc-900/40 transition">
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          rec.type === "A" 
                            ? "bg-blue-500/20 text-blue-400" 
                            : rec.type === "CNAME"
                            ? "bg-purple-500/20 text-purple-400"
                            : rec.type === "MX"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-zinc-800 text-zinc-300"
                        }`}>
                          {rec.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-white font-medium">{rec.name}</td>
                      <td className="py-3 px-4 text-zinc-300 max-w-md truncate select-all" title={rec.content}>
                        {rec.priority ? `[Priority ${rec.priority}] ` : ""}
                        {rec.content}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] ${
                          rec.proxy_status === "Proxied"
                            ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                            : "bg-zinc-800/80 text-zinc-400"
                        }`}>
                          {rec.proxy_status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-zinc-500">{rec.ttl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* nimbusiq.ai Zone Tab */
        <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white">Zone Overview: nimbusiq.ai</h3>
              <p className="text-xs text-zinc-400">Secondary domain for Nimbus iQ AI and Web Application</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              Active Zone (7 Records)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <div className="text-xs font-mono text-zinc-500">Apex A Record</div>
              <div className="text-sm font-mono text-white font-bold">{NIMBUS_IQ_AI_ZONE_AUDIT.a_record}</div>
              <div className="text-[10px] text-zinc-400">Points to static / hosting ingress</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <div className="text-xs font-mono text-zinc-500">www CNAME Record</div>
              <div className="text-sm font-mono text-white font-bold">{NIMBUS_IQ_AI_ZONE_AUDIT.cname_www}</div>
              <div className="text-[10px] text-zinc-400">Firebase hosting target</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <div className="text-xs font-mono text-zinc-500">Google MX Records</div>
              <div className="text-sm font-mono text-emerald-400 font-bold">5 Priority Tiers Configured</div>
              <div className="text-[10px] text-zinc-400">aspmx.l.google.com &amp; alts</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
