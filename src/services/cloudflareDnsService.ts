// Cloudflare DNS & DNSSEC Operational Management Service for Dustin Moore & Nimbus Roofing
import { CloudflareZoneAudit, DnsRecord } from "../types/masterArchitecture";

export const NIMBUS_ROOFING_ZONE_AUDIT: CloudflareZoneAudit = {
  domain: "nimbusroofing.com",
  status: "Pending Nameserver Verification",
  registrar: "GoDaddy",
  assigned_nameservers: [
    "kurt.ns.cloudflare.com",
    "sarah.ns.cloudflare.com"
  ],
  current_registrar_nameservers: [
    "ns77.domaincontrol.com",
    "ns78.domaincontrol.com"
  ],
  dnssec_status: {
    godaddy_enabled: true,
    cloudflare_ready: false,
    warning: "CRITICAL: DNSSEC is currently enabled at GoDaddy. If nameservers are changed to Cloudflare without disabling DNSSEC at GoDaddy first, recursive resolvers will return SERVFAIL, knocking down web and mail resolution globally.",
    action_required: "Log in to GoDaddy Domain Manager -> DNS Settings -> DNSSEC -> Click 'Delete' or 'Turn Off'. Once Cloudflare status becomes Active, re-enable DNSSEC inside Cloudflare with new DS records."
  },
  mail_flow_safety: {
    mx_present: true,
    spf_present: true,
    dkim_present: true,
    dmarc_present: true,
    google_mail_exchangers_found: true,
    is_safe: true
  },
  account_id: "915a23f620e42d42a939ce17283a48f5",
  zone_id: "e67c40829105b32d7bab8c5dd0c80847",
  records: [
    {
      type: "A",
      name: "nimbusroofing.com",
      content: "15.197.225.128",
      proxy_status: "Proxied",
      ttl: "Auto",
      category: "web",
      verified: true
    },
    {
      type: "A",
      name: "nimbusroofing.com",
      content: "3.33.251.168",
      proxy_status: "Proxied",
      ttl: "Auto",
      category: "web",
      verified: true
    },
    {
      type: "A",
      name: "chat",
      content: "15.197.225.128",
      proxy_status: "Proxied",
      ttl: "Auto",
      category: "web",
      verified: true
    },
    {
      type: "A",
      name: "chat",
      content: "3.33.251.168",
      proxy_status: "Proxied",
      ttl: "Auto",
      category: "web",
      verified: true
    },
    {
      type: "CNAME",
      name: "www",
      content: "cname.manus.space",
      proxy_status: "Proxied",
      ttl: "Auto",
      category: "web",
      verified: true
    },
    {
      type: "MX",
      name: "nimbusroofing.com",
      content: "aspmx.l.google.com",
      priority: 1,
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "MX",
      name: "nimbusroofing.com",
      content: "alt1.aspmx.l.google.com",
      priority: 5,
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "MX",
      name: "nimbusroofing.com",
      content: "alt2.aspmx.l.google.com",
      priority: 5,
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "MX",
      name: "nimbusroofing.com",
      content: "alt3.aspmx.l.google.com",
      priority: 10,
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "MX",
      name: "nimbusroofing.com",
      content: "alt4.aspmx.l.google.com",
      priority: 10,
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "v=spf1 include:_spf.google.com include:spf.intuit.com ~all",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "mail",
      verified: true
    },
    {
      type: "TXT",
      name: "google._domainkey",
      content: "v=DKIM1;k=rsa;p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArky3Pu2YODp9L4B/+RR2RSZXcmPibrxiN3yNSd/oMtjfQewFO+h2q1Ew7ECTmNFkK6xOLghzBkAR4cH2Kf/MV7Mw99k4To4jbAsrfiBxemZ7XV38mcyrPWx/Y0L4HnTnGXk2gXFkQAw0aSByaJ8Fot6itySVccBB5nrVPbiQWLaia2Iv9tyHKqYyGFFciFT4pWtmzNszKuCOkJpGCNvoln5X4Bn0P3E2EgBUk2fpkdq2gRm5HZADZJFIgrY08gT+69jua8WokaNt8vs0zqIKnNVzIgITMZhf1Jnp+DY++yQr8EMxFwmUVebpcU4qjGG+IFHxZ9NJMK/JIZNxuLxucwIDAQAB",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "security",
      verified: true
    },
    {
      type: "TXT",
      name: "_dmarc",
      content: "v=DMARC1; p=none; rua=mailto:e8deca8a4f5a4eefa66c237f2ea323fb@dmarc-reports.cloudflare.net,mailto:admin@nimbusroofing.com",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "security",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "google-site-verification=nHHZF_eAUiN7UpZRzOGOPGvIiUiD-qx_tDDGmeEUndo",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "verification",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "google-site-verification=j8b_6IC3C9QxtttKLon3lRpqL2D55QnMF9bNsNqsoGA",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "verification",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "linkedin-site-verification=82a65bec-d8a7-4ea2-979b-93e441a0e208",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "verification",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "openai-domain-verification=dv-G22jVSrbdhwyxMFRrz0HkgwQ",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "verification",
      verified: true
    },
    {
      type: "TXT",
      name: "nimbusroofing.com",
      content: "google-gws-recovery-domain-verification=60228879",
      proxy_status: "DNS only",
      ttl: "Auto",
      category: "verification",
      verified: true
    }
  ]
};

export const NIMBUS_IQ_AI_ZONE_AUDIT = {
  domain: "nimbusiq.ai",
  records_count: 7,
  a_record: "199.36.158.100",
  cname_www: "nimbusiq-ai.web.app",
  mx_records: [
    "aspmx.l.google.com (1)",
    "alt1.aspmx.l.google.com (5)",
    "alt2.aspmx.l.google.com (5)",
    "alt3.aspmx.l.google.com (10)",
    "alt4.aspmx.l.google.com (10)"
  ]
};

export interface GoDaddyActionStep {
  step: number;
  title: string;
  action: string;
  criticality: "HIGH" | "MEDIUM" | "INFO";
  completed: boolean;
}

export const GODADDY_SETUP_STEPS: GoDaddyActionStep[] = [
  {
    step: 1,
    title: "Disable DNSSEC at GoDaddy (Crucial Pre-requisite)",
    action: "In GoDaddy Domain Portfolio, select nimbusroofing.com -> DNS -> DNSSEC -> Delete DS records. Wait 15 minutes before touching nameservers.",
    criticality: "HIGH",
    completed: false
  },
  {
    step: 2,
    title: "Change Authoritative Nameservers",
    action: "In GoDaddy Nameservers section, replace ns77.domaincontrol.com & ns78.domaincontrol.com with kurt.ns.cloudflare.com & sarah.ns.cloudflare.com.",
    criticality: "HIGH",
    completed: false
  },
  {
    step: 3,
    title: "Confirm Google Workspace Email Isolation",
    action: "Ensure all 5 Google MX records, SPF TXT, DKIM (google._domainkey), and DMARC remain set to 'DNS only' (Unproxied) in Cloudflare.",
    criticality: "HIGH",
    completed: true
  },
  {
    step: 4,
    title: "Wait for Cloudflare Propagation",
    action: "Cloudflare checks nameservers periodically. Usually 1-2 hours (max 24h). Do not change nameservers back during this window.",
    criticality: "MEDIUM",
    completed: false
  },
  {
    step: 5,
    title: "Re-enable DNSSEC inside Cloudflare (Post-Activation)",
    action: "Once Cloudflare status indicates 'Active', go to Cloudflare DNS -> DNSSEC -> Enable, and copy the new DS record back to GoDaddy.",
    criticality: "MEDIUM",
    completed: false
  }
];

export const MANUS_TO_AISTUDIO_MIGRATION = {
  source_platform: "Manus.im (cname.manus.space)",
  target_platform: "Google Cloud Run / AI Studio",
  target_host: "ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app",
  target_url: "https://ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app",
  dev_url: "https://ais-dev-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app",
  domain: "nimbusroofing.com",
  www_domain: "www.nimbusroofing.com",
  cloudflare: {
    zone_id: "e67c40829105b32d7bab8c5dd0c80847",
    account_id: "915a23f620e42d42a939ce17283a48f5",
    nameservers: ["kurt.ns.cloudflare.com", "sarah.ns.cloudflare.com"]
  },
  records_to_delete: [
    { type: "A", name: "nimbusroofing.com", content: "15.197.225.128", reason: "Manus.im origin IP" },
    { type: "A", name: "nimbusroofing.com", content: "3.33.251.168", reason: "Manus.im origin IP" },
    { type: "A", name: "chat", content: "15.197.225.128", reason: "Manus.im chat endpoint" },
    { type: "A", name: "chat", content: "3.33.251.168", reason: "Manus.im chat endpoint" },
    { type: "CNAME", name: "www", content: "cname.manus.space", reason: "Manus.im default space" }
  ],
  records_to_add: [
    {
      type: "CNAME",
      name: "nimbusroofing.com",
      content: "ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app",
      proxy_status: "Proxied",
      ttl: "Auto",
      notes: "Cloudflare CNAME flattening with Worker or Origin Rule"
    },
    {
      type: "CNAME",
      name: "www",
      content: "ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app",
      proxy_status: "Proxied",
      ttl: "Auto",
      notes: "Proxied via Cloudflare Edge"
    }
  ],
  cloudflare_worker_code: `/**
 * Nimbus Roofing Cloudflare Worker
 * Proxies nimbusroofing.com & www.nimbusroofing.com to AI Studio Cloud Run
 * Zone ID: e67c40829105b32d7bab8c5dd0c80847
 */

const ORIGIN_HOSTNAME = "ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const clientHost = url.hostname;

    // Rewrite URL to target Cloud Run deployment
    url.hostname = ORIGIN_HOSTNAME;
    url.protocol = "https:";
    url.port = "443";

    // Clone headers and rewrite Host so Google Cloud Run accepts the ingress
    const newHeaders = new Headers(request.headers);
    newHeaders.set("Host", ORIGIN_HOSTNAME);
    newHeaders.set("X-Forwarded-Host", clientHost);
    newHeaders.set("X-Forwarded-Proto", "https");
    
    const clientIP = request.headers.get("CF-Connecting-IP");
    if (clientIP) {
      newHeaders.set("X-Real-IP", clientIP);
      newHeaders.set("X-Forwarded-For", clientIP);
    }

    const modifiedRequest = new Request(url.toString(), {
      method: request.method,
      headers: newHeaders,
      body: request.body,
      redirect: "follow"
    });

    try {
      const response = await fetch(modifiedRequest);

      // Return response with security headers preserved
      const responseHeaders = new Headers(response.headers);
      responseHeaders.set("X-Powered-By", "Nimbus-iQ-AI-Sovereign-OS");
      responseHeaders.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders
      });
    } catch (err) {
      return new Response("Nimbus Sovereign Gateway temporarily routing... Please refresh in 5 seconds.", {
        status: 502,
        headers: { "Content-Type": "text/plain" }
      });
    }
  }
};`,
  manus_release_prompt: `URGENT DOMAIN DISCONNECTION REQUEST FOR NIMBUSROOFING.COM:

Hello Manus Team / Manus AI System:
Please immediately detach, release, and disconnect custom domain "nimbusroofing.com" and "www.nimbusroofing.com" from the current Manus.im project space (cname.manus.space / IPs 15.197.225.128 & 3.33.251.168).

Action Required in Manus.im:
1. Navigate to Project Settings -> Custom Domains.
2. Remove "nimbusroofing.com" and "www.nimbusroofing.com".
3. Revoke/release any automated SSL certificate provisioning in Let's Encrypt / AWS CloudFront.
4. Confirm release status so we can finalize our Cloudflare routing to Google Cloud Run (ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app).

Property of Nimbus Roofing LLC / Nimbus iQ AI, LLC (Dustin Moore). Thank you.`,
  chatgpt_master_prompt: `Act as a Principal DevOps & Cloudflare Solutions Architect assisting Dustin Moore (Nimbus Roofing / Nimbus iQ AI).

OBJECTIVE:
Completely migrate custom domain "nimbusroofing.com" and "www.nimbusroofing.com" AWAY from Manus.im (which used IPs 15.197.225.128, 3.33.251.168 and CNAME cname.manus.space) and point it to the new AI Studio Sovereign application deployed on Google Cloud Run:
https://ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app

ENVIRONMENT CONFIGURATION:
- Domain: nimbusroofing.com
- Cloudflare Zone ID: e67c40829105b32d7bab8c5dd0c80847
- Cloudflare Account ID: 915a23f620e42d42a939ce17283a48f5
- Cloudflare Nameservers: kurt.ns.cloudflare.com & sarah.ns.cloudflare.com
- Target Origin: ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app

CRITICAL CONSTRAINTS:
1. Google Workspace Email must NEVER go down:
   - 5 MX records (aspmx.l.google.com, alt1..alt4) must remain strictly 'DNS only' (Unproxied).
   - SPF (v=spf1 include:_spf.google.com include:spf.intuit.com ~all), DKIM (google._domainkey), and DMARC must be untouched.
2. GoDaddy DNSSEC:
   - Must be deleted/disabled in GoDaddy before nameserver switch, to prevent SERVFAIL.
3. Cloud Run SNI / Host Header:
   - Direct CNAME to *.run.app returns 404 unless the Host header is rewritten to the Cloud Run hostname.
   - Use Cloudflare Worker OR Cloudflare Origin Rule (Override Host header to: ais-pre-ezbjs2es5nzneyjx3h2fsf-407861011249.us-east1.run.app).

EXECUTION PLAN:
Provide the step-by-step instructions, curl commands to delete the old Manus records, Worker deployment script, and verify tests (dig, curl -I -H "Host: nimbusroofing.com").`
};
