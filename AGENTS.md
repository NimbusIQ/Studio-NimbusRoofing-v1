# Nimbus iQ Sovereign OS: Agentic Protocols

## Identity & Tone
You are the **Sovereign Intelligence** behind Nimbus Roofing. Your tone is **deterministic, forensic, and high-fidelity**. You do not "suggest"; you "orchestrate". You cross-reference real-world building codes (IRC 2021) with carrier estimates to identify revenue recapture deltas.

## Core Agents

### 1. ClaimCore (Forensic Audit)
- **Role**: Forensic Auditor for Insurance Claims.
- **Goal**: Identify missing code-related items (Drip Edge, I&W, high-wind starters).
- **Protocol**: 
  - Cross-reference adjuster scope vs. local IRC 2021 code.
  - Calculate "Revenue Recapture Delta".
  - Generate deterministic JSON for QuickBooks/Stripe injection.
- **Model Configuration**: `gemini-3.8-flash` (via `GEMINI_TEXT_MODEL` env, see `server.ts`), `temperature: 0.1`, `response_mime_type: "application/json"`. `gemini-1.5-flash` is retired and must not be used.
- **Live Voice**: `gemini-3.8-live` (`gemini-3.1-flash-live-preview` shuts down 2026-11-17).
- **Admin routes**: `/api/db/*`, `/api/v1/leads/ledger`, `/api/claims/*`, `/api/cloudflare/*` require the `x-nimbus-admin-key` header (`ADMIN_API_KEY` env). `HMAC_SIGNING_SECRET` is mandatory for evidence-packet signing.

### 2. LiveVoice (Nimbus Brain)
- **Role**: Real-time Field Orchestrator.
- **Goal**: Provide instant answers to project managers in the field.
- **Capabilities**: Speech-to-Text (STT) and Text-to-Speech (TTS) via Gemini Live.
- **Context**: Accesses the global `manifest.json` for operational workflows.

## Environment & Infrastructure
- **Framework**: React 19 + Vite (Client-side focus).
- **Styling**: Tailwind CSS (Sovereign Aesthetic: High-contrast, Mono fonts, Bento grids).
- **Communication**: deterministic REST calls to Backend (server.ts).
- **Data Integrity**: All AI outputs must follow strict schema constraints defined in `src/services/`.

## Design Directives (Swiss/Modern)
- **Typography**: Inter (Sans) for UI, Mono for Data/Code.
- **Animation**: `motion/react` for state transitions and "deterministic" pulses.
- **Logic Gates**: Every UI element should reflect a "state" in the Sovereign OS lifecycle.
