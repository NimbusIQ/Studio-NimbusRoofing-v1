# Nimbus iQ Sovereign OS: Technical Specification

## 1. Architectural Strategy
Nimbus iQ is a **Single Page Application (SPA)** with an integrated Node.js edge server for secure API orchestration. It is designed to be the central nervous system for Nimbus Roofing operations.

### Technology Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS, Motion/React.
- **Backend**: Express (Node.js), Gemini API (Google GenAI SDK).
- **Intelligence**: ClaimCore (Audit) & LiveVoice (Field Ops).
- **Deployment**: Cloud Run (Containerized).

## 2. API Design (RESTful)
- `POST /api/audit`: Deterministic JSON forensic audit of claim notes.
- `GET /api/manifest`: Live operational workflow sync.

## 3. Data Schema (Forensic JSON)
Every `ClaimCore` response must adhere to:
```json
{
  "missing_items": ["string"],
  "code_citations": ["string"],
  "estimated_delta_value": number,
  "technical_summary": "string"
}
```

## 4. Design Schema (Sovereign UI)
- **Base**: `bg-zinc-950` (Dark Mode by default).
- **Accents**: `blue-600` (Protocol), `emerald-500` (Success/RCV), `amber-500` (Alert/Delta).
- **Grid**: 12-column Bento-box architecture for high-density data visualizations.

## 5. Enterprise Scale (Roadmap)
- **Multi-Tenant Protocol**: Isolation of claim buckets per PM.
- **QuickBooks Sync**: Direct binary injection of supplement line items.
- **Stripe Connect**: Automated deposit requests triggered by "Supplement Delta" milestones.
