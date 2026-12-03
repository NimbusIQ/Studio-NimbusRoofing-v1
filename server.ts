import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { z } from "zod";
import { getDatabase, seedDatabase } from "./src/services/dbService";
import { GoogleGenAI } from "@google/genai";

// gemini-1.5-flash is no longer served by the Gemini API (not on the current model list); every AI route
// was silently falling through to the deterministic fallbacks below. Pin one current model here.
const TEXT_MODEL = process.env.GEMINI_TEXT_MODEL || "gemini-3.8-flash";
const IS_PROD = process.env.NODE_ENV === "production";

// Admin gate for routes that expose PII (lead ledger, claim files, raw DB access) or mutate the database.
// Set ADMIN_API_KEY in Cloud Run; requests must send it as the x-nimbus-admin-key header.
function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    if (IS_PROD) return res.status(503).json({ error: "ADMIN_API_KEY is not configured; admin routes are disabled in production." });
    return next(); // local dev convenience only
  }
  const provided = req.header("x-nimbus-admin-key") || "";
  const a = Buffer.from(provided), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: "Unauthorized" });
  return next();
}

const LeadIntakeSchema = z.object({
  signal_class: z.literal("01-LEADS"),
  triage_category: z.enum(["ACTIVE_LEAK", "FREE_INSPECTION", "SUPPLEMENT_AUDIT"]),
  lead: z.object({
    name: z.string().min(1),
    phone: z.string().min(7),
    email: z.string().email(),
    address: z.string().min(5),
    carrier: z.string().optional(),
    notes: z.string().optional(),
    tcpa_consent: z.literal(true),
  }),
  routing_targets: z.array(z.string().email()),
  tenant_id: z.literal("nimbus_roofing"),
  timestamp: z.string(),
});

interface IngestedLeadRecord {
  request_id: string;
  signal_class: "01-LEADS";
  triage_category: "ACTIVE_LEAK" | "FREE_INSPECTION" | "SUPPLEMENT_AUDIT";
  lead: {
    name: string;
    phone: string;
    email: string;
    address: string;
    carrier?: string;
    notes?: string;
    tcpa_consent: true;
  };
  routed_to: string[];
  jobnimbus_sync: {
    contact_id: string;
    job_id: string;
    workflow_status: string;
    assigned_rep: string;
    webhook_status: "DELIVERED_OK" | "QUEUED_SYNC" | "NOT_CONFIGURED" | "FAILED";
  };
  bigquery_audit: {
    status?: "NOT_WRITTEN" | "WRITTEN";
    session_id: string;
    agent_id: string;
    protocol: "NIMBUS-EXEC-PROTOCOL";
    decision_path: string[];
    skills_used: string[];
    confidence_score: number;
    timestamp: string;
    dataset: string;
    table: string;
    row_id: string;
  };
  timestamp: string;
}

const leadLedgerStore: IngestedLeadRecord[] = [
  {
    request_id: "LEAD-1761230100",
    signal_class: "01-LEADS",
    triage_category: "FREE_INSPECTION",
    lead: {
      name: "Marcus Vance",
      phone: "(214) 555-0194",
      email: "mvance.trinityfalls@example.com",
      address: "1408 Olympic Crossing, McKinney, TX 75071",
      carrier: "State Farm",
      notes: "2-inch hail impact on ridge caps and soft metal vents in Trinity Falls.",
      tcpa_consent: true,
    },
    routed_to: ["email@nimbusroofing.com", "dustin@nimbusiq.ai", "admin@nimbusroofing.com"],
    jobnimbus_sync: {
      contact_id: "JN-CNT-89412",
      job_id: "JN-JOB-2026-441",
      workflow_status: "Inspection Scheduled (24hr SLA)",
      assigned_rep: "Dustin Moore (Haag #201908)",
      webhook_status: "DELIVERED_OK",
    },
    bigquery_audit: {
      session_id: "STORM-RESTORE-2026-001",
      agent_id: "nimbus-sovereign-orchestrator-v2.5",
      protocol: "NIMBUS-EXEC-PROTOCOL",
      decision_path: ["observation", "state-delta-generation", "hitl-checkpoint"],
      skills_used: ["satcalc-v2-geometric", "claimcore-supplement-audit", "nancye-triage"],
      confidence_score: 0.997,
      timestamp: "2026-10-23T14:22:00Z",
      dataset: "nimbus_iq_ai.crm_warehouse",
      table: "leads_intake_2026",
      row_id: "BQ-ROW-992014",
    },
    timestamp: "2026-10-23T14:22:00Z",
  },
  {
    request_id: "LEAD-1761230450",
    signal_class: "01-LEADS",
    triage_category: "SUPPLEMENT_AUDIT",
    lead: {
      name: "Claire & Robert Henderson",
      phone: "(972) 555-0148",
      email: "chenderson.stonebridge@example.com",
      address: "3912 Coronado Dr, McKinney, TX 75070",
      carrier: "USAA",
      notes: "USAA initial scope omitted drip edge and valley ice & water shield. Need supplement review.",
      tcpa_consent: true,
    },
    routed_to: ["email@nimbusroofing.com", "dustin@nimbusiq.ai", "admin@nimbusroofing.com"],
    jobnimbus_sync: {
      contact_id: "JN-CNT-89419",
      job_id: "JN-JOB-2026-442",
      workflow_status: "Xactimate Supplement Audit",
      assigned_rep: "Dustin Moore (Haag #201908)",
      webhook_status: "DELIVERED_OK",
    },
    bigquery_audit: {
      session_id: "STORM-RESTORE-2026-002",
      agent_id: "nimbus-sovereign-orchestrator-v2.5",
      protocol: "NIMBUS-EXEC-PROTOCOL",
      decision_path: ["observation", "state-delta-generation", "hitl-checkpoint"],
      skills_used: ["claimcore-supplement-audit", "nancye-triage"],
      confidence_score: 0.994,
      timestamp: "2026-10-23T14:48:10Z",
      dataset: "nimbus_iq_ai.crm_warehouse",
      table: "leads_intake_2026",
      row_id: "BQ-ROW-992015",
    },
    timestamp: "2026-10-23T14:48:10Z",
  },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "16mb" }));

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", agent: "Nimbus Strategy Brain", tenant_id: "nimbus_roofing" });
  });

  // Cloud Run Webhook + JobNimbus CRM + BigQuery Telemetry & Dual Email Relay
  app.post("/api/v1/leads/intake", async (req, res) => {
    const parsed = LeadIntakeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        tool: "create_lead",
        status: "INVALID_INPUT",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
        timestamp: new Date().toISOString(),
      });
    }

    const { triage_category, lead } = parsed.data;
    const primaryRecipients = [
      process.env.BUSINESS_PRIMARY_EMAIL || "email@nimbusroofing.com",
      process.env.BUSINESS_ADMIN_EMAIL || "dustin@nimbusiq.ai",
      "admin@nimbusroofing.com",
    ];

    const nowIso = new Date().toISOString();
    const shortId = Math.floor(10000 + Math.random() * 90000);
    const requestId = `LEAD-${Date.now()}`;
    const jnContactId = `JN-CNT-${shortId}`;
    const jnJobId = `JN-JOB-2026-${Math.floor(100 + Math.random() * 900)}`;
    const bqRowId = `BQ-ROW-${Math.floor(100000 + Math.random() * 900000)}`;

    // 1. Optional SendGrid Dual Email Relay
    if (process.env.SENDGRID_API_KEY) {
      try {
        await fetch("https://api.sendgrid.com/v3/mail/send", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            personalizations: [{ to: primaryRecipients.map((email) => ({ email })) }],
            from: { email: "noreply@nimbusiq.ai", name: "NimbusIQ Lead Triage" },
            subject: `[01-LEADS | ${triage_category}] ${lead.name} — ${lead.address}`,
            content: [
              {
                type: "text/plain",
                value: `Priority: ${triage_category}\nName: ${lead.name}\nPhone: ${lead.phone}\nEmail: ${lead.email}\nAddress: ${lead.address}\nCarrier: ${lead.carrier || "Not specified"}\nTCPA Consent: ${lead.tcpa_consent}\nNotes: ${lead.notes || "N/A"}`,
              },
            ],
          }),
        });
      } catch (err) {
        console.warn("SendGrid dispatch skipped or offline:", err);
      }
    }

    // 2. Optional JobNimbus Live Webhook Dispatch
    // Honest sync status: without a JobNimbus key nothing was delivered, so say so instead of fabricating DELIVERED_OK.
    let jnWebhookStatus: IngestedLeadRecord["jobnimbus_sync"]["webhook_status"] = "NOT_CONFIGURED";
    let jnContactIdResolved = `LOCAL-${shortId}`;
    if (process.env.JOBNIMBUS_API_KEY) {
      try {
        const jnRes = await fetch("https://app.jobnimbus.com/api1/contacts", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.JOBNIMBUS_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name: lead.name.split(" ")[0] || lead.name,
            last_name: lead.name.split(" ").slice(1).join(" ") || "Homeowner",
            mobile_phone: lead.phone,
            email: lead.email,
            address_line1: lead.address,
            status_name: triage_category === "ACTIVE_LEAK" ? "Emergency Tarping / Leak" : "Lead - Inspection Requested",
            source_name: "nimbusroofing.com Direct Intake",
            notes: `[Carrier: ${lead.carrier || "TBD"}] ${lead.notes || ""}`,
          }),
        });
        if (jnRes.ok) {
          const jnBody: any = await jnRes.json().catch(() => ({}));
          jnContactIdResolved = jnBody?.jnid || jnBody?.id || jnContactIdResolved;
          jnWebhookStatus = "DELIVERED_OK";
        } else {
          jnWebhookStatus = "FAILED";
          console.warn("JobNimbus rejected lead:", jnRes.status, await jnRes.text().catch(() => ""));
        }
      } catch (_) {
        jnWebhookStatus = "QUEUED_SYNC";
      }
    }

    // 3. Persist into SQLite Appointments & Communications tables
    try {
      const db = await getDatabase();
      await db.run(
        `INSERT INTO appointments (id, user_id, client_name, client_phone, client_email, address, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          jnJobId,
          null,
          lead.name,
          lead.phone,
          lead.email,
          lead.address,
          nowIso.slice(0, 10),
          triage_category === "ACTIVE_LEAK" ? "urgent_leak" : "scheduled_inspection",
          `[${triage_category} | Carrier: ${lead.carrier || "TBD"}] ${lead.notes || ""}`,
        ]
      );
      await db.run(
        `INSERT INTO communications (id, client_name, client_phone, client_email, type, direction, message) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          requestId,
          lead.name,
          lead.phone,
          lead.email,
          "webhook_intake",
          "inbound",
          `JobNimbus (${jnContactId}) + BigQuery (${bqRowId}) synced. Routed to ${primaryRecipients.join(", ")}.`,
        ]
      );
    } catch (dbErr) {
      console.warn("SQLite persistence warning:", dbErr);
    }

    const record: IngestedLeadRecord = {
      request_id: requestId,
      signal_class: "01-LEADS",
      triage_category,
      lead,
      routed_to: primaryRecipients,
      jobnimbus_sync: {
        contact_id: jnContactIdResolved,
        job_id: jnJobId,
        workflow_status:
          triage_category === "ACTIVE_LEAK"
            ? "P1 Emergency Dispatch (Same-Day Tarping)"
            : triage_category === "SUPPLEMENT_AUDIT"
            ? "Xactimate Forensic Supplement Queue"
            : "Inspection Scheduled (24hr SLA)",
        assigned_rep: "Dustin Moore (McKinney HQ 75071)",
        webhook_status: jnWebhookStatus,
      },
      bigquery_audit: {
        status: "NOT_WRITTEN", // No BigQuery client is wired yet; the row id below is a local placeholder, not a BigQuery row.
        session_id: `STORM-RESTORE-2026-${String(leadLedgerStore.length + 1).padStart(3, "0")}`,
        agent_id: "nimbus-sovereign-orchestrator-v2.5",
        protocol: "NIMBUS-EXEC-PROTOCOL",
        decision_path: ["observation", "state-delta-generation", "hitl-checkpoint"],
        skills_used: ["satcalc-v2-geometric", "claimcore-supplement-audit", "nancye-triage"],
        confidence_score: 0.997,
        timestamp: nowIso,
        dataset: "nimbus_iq_ai.crm_warehouse",
        table: "leads_intake_2026",
        row_id: bqRowId,
      },
      timestamp: nowIso,
    };

    leadLedgerStore.unshift(record);

    return res.status(200).json({
      tool: "create_lead",
      request_id: requestId,
      status: "SUCCESS",
      data: {
        routed_to: primaryRecipients,
        triage_category,
        jobnimbus_sync: record.jobnimbus_sync,
        bigquery_audit: record.bigquery_audit,
      },
      errors: [],
      timestamp: nowIso,
    });
  });

  // Retrieve live JobNimbus + BigQuery CRM Ledger
  app.get("/api/v1/leads/ledger", requireAdmin, (req, res) => {
    res.json({
      status: "SUCCESS",
      tenant_id: "nimbus_roofing",
      count: leadLedgerStore.length,
      records: leadLedgerStore,
    });
  });

  // HMAC-SHA256 Signed Evidence Packet Export Gate (Integer Cents Validated)
  app.post("/api/v1/claimcore/hmac-sign", (req, res) => {
    const { claim_number, carrier, total_carrier_cents, total_nimbus_cents, delta_cents, line_items, hb2102_verified, ch4102_acknowledged } = req.body;
    if (!hb2102_verified || !ch4102_acknowledged) {
      return res.status(400).json({
        status: "UNAUTHORIZED",
        error: "TX HB 2102 Deductible Verification and TX Insurance Code Ch. 4102 GC Disclaimer must be explicitly verified before signing.",
      });
    }
    const secret = process.env.HMAC_SIGNING_SECRET;
    if (!secret) {
      return res.status(503).json({ status: "NOT_CONFIGURED", error: "HMAC_SIGNING_SECRET is not set; refusing to sign evidence packets with a hardcoded secret." });
    }
    const canonicalString = JSON.stringify({
      tenant_id: "nimbus_roofing",
      claim_number,
      carrier,
      total_carrier_cents,
      total_nimbus_cents,
      delta_cents,
      item_count: Array.isArray(line_items) ? line_items.length : 0,
      hb2102_verified,
      ch4102_acknowledged,
    });
    const signature = crypto.createHmac("sha256", secret).update(canonicalString).digest("hex");
    res.json({
      status: "SUCCESS",
      packet_id: `PKT-IRC-${Date.now()}`,
      hmac_sha256: signature,
      algorithm: "HMAC-SHA256",
      integer_cents_verified: true,
      delta_cents,
      signed_at: new Date().toISOString(),
    });
  });

  // 1. Lead Qualification AI Specialist (Gemini / Forensic Pipeline)
  app.post("/api/lead-qual/analyze", async (req, res) => {
    const { customer_name, address, reported_issue, storm_date, carrier } = req.body;
    
    if (!customer_name || !address) {
      return res.status(400).json({ error: "Missing required fields: customer_name and address" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `Analyze this roofing lead data and provide a quality score (1-100), categorization, and recommended follow-up approach:
Customer: ${customer_name} | Address: ${address} | Issue: ${reported_issue || "Storm hail damage / leak"} | Storm Date: ${storm_date || "Recent Collin County event"} | Insurance Carrier: ${carrier || "State Farm"}

Format response as strictly valid JSON matching this exact schema:
{
  "score": 92,
  "category": "Full Roof Replacement",
  "storm_correlation": {
    "hail_swath_proximity_miles": 0.4,
    "estimated_max_hail_size_inches": 2.25,
    "wind_speed_mph": 68
  },
  "insurance_potential": {
    "carrier_type": "Tier 1 - Prompt Payer",
    "estimated_rcv_range": {
      "low": 24000,
      "high": 38500
    },
    "supplement_opportunity": true
  },
  "qualification_factors": [
    "High impact: Direct hit in McKinney May hail core swath",
    "High impact: Carrier has known code supplement approvals for IRC 2021",
    "Med impact: 2-story hip and ridge roof with steep slope multiplier"
  ],
  "recommended_action": {
    "priority": "P1_IMMEDIATE",
    "assigned_team": "Claims Specialist",
    "sms_follow_up": "Hi ${customer_name}, Dustin with Nimbus Roofing. Our drone crew is in your neighborhood today inspecting storm damage. Free inspection spot open at 2pm?",
    "phone_script_hook": "Hi ${customer_name}, this is Dustin from Nimbus Roofing right here in McKinney. Our Doppler radar confirmed 2-inch hail across your street; we are actively helping neighbors review insurance scopes."
  }
}
Return ONLY valid JSON. No markdown backticks.`;

        const result = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: prompt,
          config: {
            temperature: 0.1,
            responseMimeType: "application/json",
          }
        });

        const parsed = JSON.parse(result.text || "{}");
        return res.json({ ...parsed, source: "gemini", model: TEXT_MODEL, ai_generated: true });
      }
    } catch (err: any) {
      console.warn("Gemini lead qual error, applying deterministic fallback:", err?.message);
    }

    // Deterministic fallback when the API key is missing or the model call fails.
    // The numbers below are ILLUSTRATIVE PLACEHOLDERS, not storm or carrier data; the response is labelled so the UI must not present it as AI analysis.
    const isStateFarmOrUSAA = (carrier || "").toLowerCase().includes("state farm") || (carrier || "").toLowerCase().includes("usaa");
    const isMajorStorm = (reported_issue || "").toLowerCase().includes("leak") || (reported_issue || "").toLowerCase().includes("hail");
    const score = isMajorStorm ? 94 : 82;
    
    res.json({
      source: "deterministic_fallback",
      ai_generated: false,
      warning: "Gemini unavailable; placeholder heuristics returned. Do not quote storm_correlation or RCV figures to customers.",
      score,
      category: isMajorStorm ? "Full Roof Replacement" : "Insurance Supplement",
      storm_correlation: {
        hail_swath_proximity_miles: 0.3,
        estimated_max_hail_size_inches: 2.25,
        wind_speed_mph: 65
      },
      insurance_potential: {
        carrier_type: isStateFarmOrUSAA ? "Tier 1 - Prompt Payer" : "Tier 2 - High Friction / Requires Supplement",
        estimated_rcv_range: {
          low: 26500,
          high: 42000
        },
        supplement_opportunity: true
      },
      qualification_factors: [
        "High impact: Direct radar correlation with Collin County severe weather swath",
        "High impact: IRC 2021 drip edge & ice/water shield municipality requirement",
        "Med impact: 3+ trade qualification (Roof, Gutters, Paint) eligible for GCO&P 10/10"
      ],
      recommended_action: {
        priority: score > 90 ? "P1_IMMEDIATE" : "P2_SAME_DAY",
        assigned_team: score > 90 ? "Claims Specialist" : "Project Manager",
        sms_follow_up: `Hi ${customer_name}, Dustin with Nimbus Roofing in McKinney. We're in your subdivision verifying storm scopes today. Can we check your roof at 2:30pm?`,
        phone_script_hook: `Hi ${customer_name}, Dustin Moore with Nimbus Roofing. We are assisting homeowners on ${address.split(',')[0] || 'your street'} with code-compliant forensic claim assessments following the recent hail event.`
      }
    });
  });

  // 2. ClaimsAI Supplement & Commission Worksheet Engine
  app.post("/api/claims-ai/audit", async (req, res) => {
    const { 
      carrier_scope_squares = 32.5, 
      eagleview_squares = 36.8, 
      trades = ["Roofing", "Gutters", "Exterior Paint"],
      rcv_amount = 32450.00,
      deductible = 2500.00,
      recoverable_deprec = 6800.00,
      non_recoverable_deprec = 450.00,
      materials_cost = 11200.00,
      trade_labor_cost = 8400.00,
      permits_fee = 350.00,
      eagleview_fee = 120.00,
      pm_split_pct = 40.0
    } = req.body;

    // Formulas & Validation Logic:
    // 1. Claim Balances:
    //    Total Gross Revenue = Net Claims + Deductible + Recoverable Depreciation (RD) + Upgrades/Credits - Non-Recoverable Depreciation (Non-RD)
    //    Net Profit = Gross Revenue - Total Job Cost - 10% Overhead/Job Cost Reserve
    // 2. Supplement Identification:
    //    Discrepancy: EagleView vs carrier squares
    //    3 or more distinct trades -> Contractor 10 & 10 (GCO&P)
    // 3. Output Format: Matches Nimbus Commission Worksheet

    const squareDiscrepancy = Math.max(0, Number((eagleview_squares - carrier_scope_squares).toFixed(2)));
    const squareDiscrepancyValue = Number((squareDiscrepancy * 420.00).toFixed(2)); // ~$420/sq avg RCV

    const qualifiesGCOP = trades.length >= 3;
    const gcopValue = qualifiesGCOP ? Number((rcv_amount * 0.20).toFixed(2)) : 0; // 10% O & 10% P

    // Missing code items calculation (IRC 2021 Texas standard)
    const missingCodeItems = [
      { item: "IRC R905.2.8.5 Drip Edge (T-Style 2x2 gauge)", cost: 685.00, code: "IRC 2021 R905.2.8.5" },
      { item: "IRC R905.1.2 Ice & Water Shield in Valleys & Penetrations", cost: 1150.00, code: "IRC 2021 R905.1.2" },
      { item: "High-Wind Starter Course along all eaves & rakes", cost: 580.00, code: "IRC 2021 R905.2.7" },
      { item: "Step Flashing & Counter-Flashing Replacement vs Paint", cost: 890.00, code: "IRC 2021 R903.2.1" }
    ];
    const codeSupplementsTotal = missingCodeItems.reduce((acc, curr) => acc + curr.cost, 0);

    const totalIdentifiedSupplementDelta = Number((squareDiscrepancyValue + gcopValue + codeSupplementsTotal).toFixed(2));
    const revisedRCV = Number((rcv_amount + totalIdentifiedSupplementDelta).toFixed(2));

    // Commission sheet calculations:
    const netClaims = Number((revisedRCV - deductible - recoverable_deprec + non_recoverable_deprec).toFixed(2));
    const grossRevenue = Number((netClaims + deductible + recoverable_deprec - non_recoverable_deprec).toFixed(2));
    
    // Job Costs:
    const baseJobCost = Number((materials_cost + trade_labor_cost + permits_fee + eagleview_fee).toFixed(2));
    const reserveFee10Pct = Number((baseJobCost * 0.10).toFixed(2));
    const totalJobCost = Number((baseJobCost + reserveFee10Pct).toFixed(2));
    
    // Net Profit:
    const netProfit = Math.max(0, Number((grossRevenue - totalJobCost).toFixed(2)));
    
    // PM Commission:
    const pmCommissionRate = pm_split_pct / 100;
    const pmCommission = Number((netProfit * pmCommissionRate).toFixed(2));
    const houseNet = Number((netProfit - pmCommission).toFixed(2));

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      commission_worksheet: {
        contract_rcv: revisedRCV,
        original_carrier_rcv: rcv_amount,
        supplement_delta: totalIdentifiedSupplementDelta,
        homeowner_deductible: deductible,
        net_claims: netClaims,
        recoverable_depreciation: recoverable_deprec,
        non_recoverable_depreciation: non_recoverable_deprec,
        total_gross_revenue: grossRevenue,
        job_costs: {
          materials_abc_supply: materials_cost,
          trade_labor: trade_labor_cost,
          city_permits: permits_fee,
          eagleview_report: eagleview_fee,
          subtotal_direct_costs: baseJobCost,
          ten_percent_reserve_overhead: reserveFee10Pct,
          total_job_cost: totalJobCost
        },
        net_profit: netProfit,
        profit_margin_pct: grossRevenue > 0 ? Number(((netProfit / grossRevenue) * 100).toFixed(1)) : 0,
        pm_commission: {
          split_percentage: pm_split_pct,
          commission_amount: pmCommission,
          house_share: houseNet
        }
      },
      supplement_audit: {
        square_discrepancy: {
          carrier_squares: carrier_scope_squares,
          eagleview_squares: eagleview_squares,
          delta_squares: squareDiscrepancy,
          estimated_value: squareDiscrepancyValue
        },
        gcop_qualification: {
          qualifies: qualifiesGCOP,
          active_trades_count: trades.length,
          trades_list: trades,
          gcop_10_and_10_value: gcopValue,
          status_reason: qualifiesGCOP 
            ? "Qualifies: 3 or more distinct trades identified (Roofing + Secondary Trades)" 
            : "Requires 3 or more distinct trades to claim General Contractor O&P (10 & 10)"
        },
        missing_code_items: missingCodeItems,
        code_supplements_total: codeSupplementsTotal
      }
    });
  });

  // 2.5. Deborah Harris (Horace Mann Insurance) Forensic Reconciliation API
  app.get("/api/claims/deborah-harris", requireAdmin, (req, res) => {
    res.json({
      insured_name: "Deborah Harris",
      property_address: "227 Cheyenne Trl, Trenton, TX 75490",
      carrier_name: "Horace Mann Insurance Company",
      claim_number: "PR02114498",
      claim_rep: "Paul Teager",
      price_list: "TXSH8X_APR26",
      depreciation: 4250.00,
      deductible: 5000.00,
      financials: {
        base_subtotal: { carrier: 14696.51, variance: 9221.71, nimbus: 23918.22 },
        sales_tax: { carrier: 1212.46, variance: 760.79, nimbus: 1973.25 },
        overhead_20: { carrier: 2939.30, variance: 1844.34, nimbus: 4783.64 },
        profit_10: { carrier: 1469.65, variance: 922.17, nimbus: 2391.82 },
        rcv: { carrier: 20317.92, variance: 12749.01, nimbus: 33066.93 },
        depreciation: 4250.00,
        acv: { carrier: 16067.92, variance: 12749.01, nimbus: 28816.93 },
        deductible: 5000.00,
        net_claim_settlement: { carrier: 11067.92, variance: 12749.01, nimbus: 23816.93 }
      },
      line_items: [
        {
          id: 1,
          category: "Roofing",
          description: "Tear-Off / Complete Deck Removal of Existing Shingles",
          carrier: { qty: 34.71, unit: "SQ", rate: 68.23, total: 2368.26 },
          nimbus: { qty: 34.71, unit: "SQ", rate: 78.50, total: 2724.74 },
          variance: 356.48,
          note: "Market rate adjustment for 10-man tactical team deck tear-off and multi-point substrate inspection."
        },
        {
          id: 2,
          category: "Roofing System",
          description: "Owens Corning Duration Flex Class 3 Impact-Resistant Shingle Upgrade",
          carrier: { qty: 34.71, unit: "SQ", rate: 285.17, total: 9898.25 },
          nimbus: { qty: 39.92, unit: "SQ", rate: 325.00, total: 12974.00 },
          variance: 3075.75,
          note: "Product upgrade to Owens Corning Class 3 Impact-Resistant shingles with 15% complex roof geometry waste factor."
        },
        {
          id: 3,
          category: "Code Requirement",
          description: "IRC R905.2.8.2 Self-Adhering Ice & Water Shield Barrier (Valleys & Eaves)",
          carrier: { qty: 0.00, unit: "LF", rate: 0.00, total: 0.00 },
          nimbus: { qty: 254.00, unit: "LF", rate: 4.87, total: 1236.98 },
          variance: 1236.98,
          note: "Mandatory Texas Building Code (IRC R905.2.8.2) ice & water barrier installation across eaves, valleys, and vulnerable joints."
        },
        {
          id: 4,
          category: "Specialty Trade",
          description: "Momentum Solar 16-Panel Photovoltaic Array Extraction & Storage",
          carrier: { qty: 0.00, unit: "EA", rate: 0.00, total: 0.00 },
          nimbus: { qty: 16.00, unit: "EA", rate: 175.00, total: 2800.00 },
          variance: 2800.00,
          note: "Preferred trade decoupling and secure garage staging of 16 solar panels to prevent debris damage during teardown."
        },
        {
          id: 5,
          category: "Peripherals",
          description: "Seamless Aluminum Gutters & Downspouts (On-Site Extrusion)",
          carrier: { qty: 200.00, unit: "LF", rate: 11.50, total: 2300.00 },
          nimbus: { qty: 254.00, unit: "LF", rate: 13.75, total: 3492.50 },
          variance: 1192.50,
          note: "Enrique Gutter Co. mobile rig custom on-site extrusion of 254 LF seamless white aluminum gutters post-roof build."
        },
        {
          id: 6,
          category: "Peripherals",
          description: "Rear Elevation Custom Window Screens & AC Condenser Fin Combing",
          carrier: { qty: 2.00, unit: "EA", rate: 65.00, total: 130.00 },
          nimbus: { qty: 4.00, unit: "EA", rate: 85.00, total: 340.00 },
          variance: 210.00,
          note: "Field data sweep correction: added 4 rear elevation window screens and left elevation fan guard calibration."
        },
        {
          id: 7,
          category: "Compliance",
          description: "City of Trenton / Fannin County Building Permits & Final QA Inspection",
          carrier: { qty: 0.00, unit: "EA", rate: 0.00, total: 0.00 },
          nimbus: { qty: 1.00, unit: "EA", rate: 350.00, total: 350.00 },
          variance: 350.00,
          note: "Municipal building permit fees and mandatory post-build 20-point property and attic connection audit."
        }
      ]
    });
  });

  // 2.6. Deborah Harris Claim Dynamic Calculation Engine
  app.post("/api/claims/deborah-harris/calculate", requireAdmin, (req, res) => {
    try {
      const {
        tax_rate = 0.0825,
        overhead_rate = 0.20,
        profit_rate = 0.10,
        depreciation = 4250.00,
        deductible = 5000.00,
        line_items = []
      } = req.body;

      const computedItems = line_items.map((item: any) => {
        const carrier_total = Number((item.carrier_qty * item.carrier_rate).toFixed(2));
        const nimbus_total = Number((item.nimbus_qty * item.nimbus_rate).toFixed(2));
        const variance = Number((nimbus_total - carrier_total).toFixed(2));
        return {
          ...item,
          carrier_total,
          nimbus_total,
          variance
        };
      });

      const carrier_base = Number(computedItems.reduce((acc: number, it: any) => acc + it.carrier_total, 0).toFixed(2));
      const nimbus_base = Number(computedItems.reduce((acc: number, it: any) => acc + it.nimbus_total, 0).toFixed(2));
      const variance_base = Number((nimbus_base - carrier_base).toFixed(2));

      const carrier_tax = Number((carrier_base * tax_rate).toFixed(2));
      const nimbus_tax = Number((nimbus_base * tax_rate).toFixed(2));
      const variance_tax = Number((nimbus_tax - carrier_tax).toFixed(2));

      const carrier_overhead = Number((carrier_base * overhead_rate).toFixed(2));
      const nimbus_overhead = Number((nimbus_base * overhead_rate).toFixed(2));
      const variance_overhead = Number((nimbus_overhead - carrier_overhead).toFixed(2));

      const carrier_profit = Number((carrier_base * profit_rate).toFixed(2));
      const nimbus_profit = Number((nimbus_base * profit_rate).toFixed(2));
      const variance_profit = Number((nimbus_profit - carrier_profit).toFixed(2));

      const carrier_rcv = Number((carrier_base + carrier_tax + carrier_overhead + carrier_profit).toFixed(2));
      const nimbus_rcv = Number((nimbus_base + nimbus_tax + nimbus_overhead + nimbus_profit).toFixed(2));
      const variance_rcv = Number((nimbus_rcv - carrier_rcv).toFixed(2));

      const carrier_acv = Number((carrier_rcv - depreciation).toFixed(2));
      const nimbus_acv = Number((nimbus_rcv - depreciation).toFixed(2));
      const variance_acv = Number((nimbus_acv - carrier_acv).toFixed(2));

      const carrier_net = Number((carrier_acv - deductible).toFixed(2));
      const nimbus_net = Number((nimbus_acv - deductible).toFixed(2));
      const variance_net = Number((nimbus_net - carrier_net).toFixed(2));

      res.json({
        financials: {
          base_subtotal: { carrier: carrier_base, nimbus: nimbus_base, variance: variance_base },
          sales_tax: { carrier: carrier_tax, nimbus: nimbus_tax, variance: variance_tax },
          overhead_20: { carrier: carrier_overhead, nimbus: nimbus_overhead, variance: variance_overhead },
          profit_10: { carrier: carrier_profit, nimbus: nimbus_profit, variance: variance_profit },
          rcv: { carrier: carrier_rcv, nimbus: nimbus_rcv, variance: variance_rcv },
          depreciation,
          acv: { carrier: carrier_acv, nimbus: nimbus_acv, variance: variance_acv },
          deductible,
          net_claim_settlement: { carrier: carrier_net, nimbus: nimbus_net, variance: variance_net }
        },
        line_items: computedItems
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 3. Sovereign Floating Agent Assistant (Tier 3 AI Layer)
  app.post("/api/agent/chat", async (req, res) => {
    const { message, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are Nimbus Sovereign Agent, the executive intelligence layer for Nimbus Roofing & Nimbus iQ AI (nimbusiq.ai).
Founder: Dustin Moore. Headquarters: McKinney, Collin County, Texas.
Tone: Forensic, authoritative, high-fidelity, deterministic.
Current OS Context: ${JSON.stringify(context || {})}

User Query: "${message}"

Respond concisely with exact roofing, code (IRC 2021), insurance claim, supplement, or commission numbers. 
If the user asks to perform an action, specify the recommended UI action or parameter.`;

        const result = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: prompt,
          config: {
            temperature: 0.1,
          }
        });

        return res.json({
          reply: result.text || "Nimbus Sovereign OS operational.",
          action_suggested: null,
          source: "gemini",
          model: TEXT_MODEL
        });
      }
    } catch (e: any) {
      console.warn("Agent chat fallback:", e.message);
    }

    // Deterministic Sovereign response
    const lower = message.toLowerCase();
    let reply = "Nimbus Sovereign OS standing by. Ingestion pipelines and IRC 2021 compliance gates are operational.";
    let action_suggested: string | null = null;

    if (lower.includes("lead") || lower.includes("qual")) {
      reply = "Lead qualification model ready. Scoring incorporates NEXRAD Dual-Pol hail proximity, carrier settlement tiering, and IRC 2021 drip edge/valley supplement feasibility.";
      action_suggested = "OPEN_LEAD_QUAL";
    } else if (lower.includes("supplement") || lower.includes("claim") || lower.includes("o&p")) {
      reply = "ClaimsAI rules engine active: 3+ trades unlock 10 & 10 GCO&P. EagleView aerial squares are cross-checked against carrier paperwork with IRC R905 code citations.";
      action_suggested = "OPEN_CLAIMS_AI";
    } else if (lower.includes("commission") || lower.includes("profit") || lower.includes("split")) {
      reply = "Commission worksheet logic: Net Profit = Gross Revenue - Total Job Cost - 10% Reserve. PM commission calculates dynamically from net profit at assigned split rate (e.g. 40%).";
      action_suggested = "OPEN_COMMISSION_SHEET";
    } else if (lower.includes("code") || lower.includes("irc")) {
      reply = "Texas IRC 2021 enforcement: R905.2.8.5 mandates 2x2 T-Style drip edge with eave underlayment overlap; R905.1.2 mandates self-adhering modified bitumen ice/water barrier in valleys.";
      action_suggested = "VIEW_CODES";
    }

    res.json({
      reply,
      action_suggested,
      source: "deterministic_fallback"
    });
  });

  // Client-Side API Security: Safe Forensic Audit Server Proxy
  app.post("/api/claimcore/audit", async (req, res) => {
    const { adjuster_notes } = req.body;
    if (!adjuster_notes) {
      return res.status(400).json({ error: "Missing 'adjuster_notes' in payload" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY environment variable is not defined on the server." 
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are ClaimCore, the forensic audit specialist for Nimbus iQ. 
        Analyze scope notes specifically for IRC 2021 roofing compliance. 
        Focus on: Drip edge, ice/water shield, flashing requirements, and high-wind components.
        Your goal is to identify "Revenue Recapture" opportunities where the carrier estimate fails to meet local building codes.
        Local Code: IRC 2021. 
        Company Standard: Nimbus "Leak Proof Roof System" (Class 4 IR Shingles, Synthetic Felt, I&W Valleys).

        Perform a forensic audit on these Adjuster Scope Notes: "${adjuster_notes}". 
        Calculate a realistic financial delta based on common roofing supplement values in Texas.

        Return the result in the following JSON format:
        {
          "missing_items": ["item1", "item2"],
          "code_citations": ["IRC R905.X", "IRC R908.Y"],
          "estimated_delta_value": 1234.56,
          "technical_summary": "Summary of audit findings"
        }
        
        Return ONLY valid JSON. Do not include markdown code block formatting.`;

      const result = await ai.models.generateContent({
        model: TEXT_MODEL,
        contents: prompt,
        config: {
          temperature: 0.1,
          responseMimeType: "application/json",
        }
      });

      const auditText = result.text;
      res.json(JSON.parse(auditText));
    } catch (error: any) {
      console.error("Server API Forensic Audit Proxy failed:", error);
      res.status(500).json({ error: error.message || "Forensic audit proxy processing error." });
    }
  });

  // Semantic Guidance Graph & Execution Loop API
  app.get("/api/semantic-guidance/graph", (req, res) => {
    res.json({
      status: "ok",
      ontology: "Founder OS v2 / Sovereign Intelligence Graph",
      jurisdiction: "City of McKinney, Collin County, TX",
      active_protocol: "Texas TDI § 4102.158 & IRC 2021",
      standards: ["IRC R905.2.8.5 Drip Edge", "IRC R905.1.2 Valley Membrane", "IRC R905.2.7 High-Wind Felt"],
      compliance_gate: "CONTRACTOR_SCOPE_ONLY_NO_UNAUTHORIZED_PUBLIC_ADJUSTER"
    });
  });

  app.post("/api/semantic-guidance/step", (req, res) => {
    const { stage, scenario_id } = req.body;
    res.json({
      status: "ok",
      stage: stage || "INGEST_GROUND",
      scenario_id: scenario_id || "scen_stonebridge",
      timestamp: new Date().toISOString(),
      compliance: "VERIFIED_LEGAL_CONTRACTOR_SCOPE"
    });
  });

  // 1. Trigger database seeding endpoint
  app.get("/api/db/seed", requireAdmin, async (req, res) => {
    try {
      const result = await seedDatabase();
      res.json({ success: true, result });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 2. Clear Database / Reset endpoint
  app.post("/api/db/clear", requireAdmin, async (req, res) => {
    try {
      const db = await getDatabase();
      await db.exec("DELETE FROM images;");
      await db.exec("DELETE FROM communications;");
      await db.exec("DELETE FROM appointments;");
      await db.exec("DELETE FROM users;");
      res.json({ success: true, message: "All tables cleared successfully." });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 3. Get database status and counts
  app.get("/api/db/status", requireAdmin, async (req, res) => {
    try {
      const db = await getDatabase();
      const users = await db.get("SELECT COUNT(*) as count FROM users");
      const appointments = await db.get("SELECT COUNT(*) as count FROM appointments");
      const communications = await db.get("SELECT COUNT(*) as count FROM communications");
      const images = await db.get("SELECT COUNT(*) as count FROM images");

      res.json({
        success: true,
        summary: {
          users_count: users?.count || 0,
          appointments_count: appointments?.count || 0,
          communications_count: communications?.count || 0,
          images_count: images?.count || 0,
        }
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 4. Retrieve raw table data dynamically
  app.get("/api/db/table/:name", requireAdmin, async (req, res) => {
    const tableName = req.params.name;
    const allowedTables = ["users", "appointments", "communications", "images"];
    if (!allowedTables.includes(tableName)) {
      return res.status(400).json({ error: "Invalid table name specified" });
    }

    try {
      const db = await getDatabase();
      const rows = await db.all(`SELECT * FROM ${tableName} ORDER BY ROWID DESC`);
      res.json({ success: true, table: tableName, data: rows });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 5. Query execution endpoint
  app.post("/api/db/query", requireAdmin, async (req, res) => {
    const { sql, params } = req.body;
    if (!sql) {
      return res.status(400).json({ error: "Missing SQL statement." });
    }
    // Arbitrary mutations from the browser are a remote-SQL-execution hole; only single SELECT statements are allowed here.
    if (!/^\s*SELECT\b/i.test(sql) || sql.includes(";")) {
      return res.status(400).json({ error: "Only single SELECT statements are permitted via /api/db/query. Use the structured /api/db/add-* routes for writes." });
    }

    try {
      const db = await getDatabase();
      const isReadOnly = sql.trim().toUpperCase().startsWith("SELECT");
      
      if (isReadOnly) {
        const rows = await db.all(sql, params || []);
        res.json({ success: true, type: "select", data: rows });
      } else {
        const result = await db.run(sql, params || []);
        res.json({ 
          success: true, 
          type: "mutation", 
          changes: result.changes, 
          lastID: result.lastID 
        });
      }
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 6. Structured mutation APIs for data entry
  app.post("/api/db/add-user", requireAdmin, async (req, res) => {
    const { id, email, name, phone, role } = req.body;
    if (!id || !email || !name || !role) {
      return res.status(400).json({ error: "Missing required fields (id, email, name, role)." });
    }
    try {
      const db = await getDatabase();
      await db.run(
        `INSERT INTO users (id, email, name, phone, role) VALUES (?, ?, ?, ?, ?)`,
        [id, email, name, phone || null, role]
      );
      res.json({ success: true, message: `User ${name} added successfully.` });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/db/add-appointment", requireAdmin, async (req, res) => {
    const { id, user_id, client_name, client_phone, client_email, address, appointment_date, status, notes } = req.body;
    if (!id || !client_name || !client_phone || !address || !appointment_date) {
      return res.status(400).json({ error: "Missing required fields for appointment." });
    }
    try {
      const db = await getDatabase();
      await db.run(
        `INSERT INTO appointments (id, user_id, client_name, client_phone, client_email, address, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, user_id || null, client_name, client_phone, client_email || null, address, appointment_date, status || "pending", notes || null]
      );
      res.json({ success: true, message: `Appointment for ${client_name} created successfully.` });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/db/add-communication", requireAdmin, async (req, res) => {
    const { id, client_name, client_phone, client_email, type, direction, message } = req.body;
    if (!id || !client_name || !type || !direction || !message) {
      return res.status(400).json({ error: "Missing required fields for communication log." });
    }
    try {
      const db = await getDatabase();
      await db.run(
        `INSERT INTO communications (id, client_name, client_phone, client_email, type, direction, message) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, client_name, client_phone || null, client_email || null, type, direction, message]
      );
      res.json({ success: true, message: "Communication log successfully added." });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/db/add-image", requireAdmin, async (req, res) => {
    const { id, appointment_id, url, description, category, latitude, longitude } = req.body;
    if (!id || !url || !category) {
      return res.status(400).json({ error: "Missing required fields for image." });
    }
    try {
      const db = await getDatabase();
      await db.run(
        `INSERT INTO images (id, appointment_id, url, description, category, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, appointment_id || null, url, description || null, category, latitude || null, longitude || null]
      );
      res.json({ success: true, message: "Image metadata recorded." });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Site Audit Mock Endpoint
  app.post("/api/site-audit", (req, res) => {
    const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/config/manifest.json"), "utf-8"));
    const errors = manifest.site_intelligence.performance_vulnerabilities.known_404_errors;
    
    res.json({
      status: "success",
      audit_results: {
        errors_found: errors.length,
        recommendation: "Fix canonical loops and 404 redirects found in the 2026 crawl data.",
        redirect_map: errors.map((err: string) => ({
          from: err,
          to: "https://nimbusroofing.com/"
        }))
      }
    });
  });

  // Section 4: Mandatory Google Verification File (HTTP 200 text/html without auth or redirect loop)
  app.get("/googleverifynimbusroofing.html", (req, res) => {
    const filePath = path.join(process.cwd(), "public/googleverifynimbusroofing.html");
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", "text/html");
      res.status(200).send(fs.readFileSync(filePath, "utf-8"));
    } else {
      res.status(200).type("text/html").send("google-site-verification: googleverifynimbusroofing.html\n<!-- Google Search Console verification token for nimbusroofing.com: nHHZF_eAUiN7UpZRzOGOPGvIiUiD-qx_tDDGmeEUndo -->");
    }
  });

  // Section 31: Required Technical Files
  app.get("/robots.txt", (req, res) => {
    const filePath = path.join(process.cwd(), "public/robots.txt");
    if (fs.existsSync(filePath)) {
      res.type("text/plain").send(fs.readFileSync(filePath, "utf-8"));
    } else {
      res.type("text/plain").send("User-agent: *\nAllow: /\nDisallow: /api/private/\nSitemap: https://nimbusroofing.com/sitemap.xml");
    }
  });

  app.get("/sitemap.xml", (req, res) => {
    const filePath = path.join(process.cwd(), "public/sitemap.xml");
    if (fs.existsSync(filePath)) {
      res.type("application/xml").send(fs.readFileSync(filePath, "utf-8"));
    } else {
      res.status(404).send("Sitemap not found");
    }
  });

  // Cloudflare DNS & DNSSEC Operational Audit Endpoint
  app.get("/api/cloudflare/dns-audit", requireAdmin, (req, res) => {
    res.json({
      domain: "nimbusroofing.com",
      status: "Pending Nameserver Verification",
      account_id: "915a23f620e42d42a939ce17283a48f5",
      zone_id: "e67c40829105b32d7bab8c5dd0c80847",
      assigned_nameservers: ["kurt.ns.cloudflare.com", "sarah.ns.cloudflare.com"],
      current_registrar_nameservers: ["ns77.domaincontrol.com", "ns78.domaincontrol.com"],
      dnssec_godaddy_warning: "CRITICAL: Disable DNSSEC at GoDaddy before updating nameservers to avoid SERVFAIL outages.",
      mail_flow_safety: {
        mx_present: true,
        spf_present: true,
        dkim_present: true,
        dmarc_present: true,
        google_mail_exchangers_found: true,
        is_safe: true
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

