# NIMBUS IQ SOVEREIGN OS: INTERNAL AGENT DEPLOYMENT SCRIPT & TECHNICAL UPGRADES
## Forensic Diagnostic & Deployment Runbook

This document details the recent system upgrades, diagnoses the root cause of the deployment failure, and defines the step-by-step deployment and runtime resolution script for the Nimbus iQ SaaS platform.

---

## 1. FORENSIC DIAGNOSTIC: THE STARTUP BLOCKER
### The Question: "What file did this have that stopped the loading? Cloud Secret?"
**Answer**: No, it was **not** a missing `.env` or "Cloud Secret" file that crashed the container startup. 

The deployment logs show that the core container process (`node dist/server.cjs`) crashed immediately with an `exit(1)` code due to a binary loader mismatch in the `sqlite3` node module:

```bash
Error: /lib/x86_64-linux-gnu/libm.so.6: version 'GLIBC_2.38' not found 
(required by /workspace/node_modules/sqlite3/build/Release/node_sqlite3.node)
at Object..node (node:internal/modules/cjs/loader:1939:18)
code: 'ERR_DLOPEN_FAILED'
```

#### Why did this happen?
1. **Native C++ Addons**: The standard `sqlite3` npm package uses native C++ code compiled into a binary (`node_sqlite3.node`).
2. **glibc Dependency**: During installation in the build environment, npm pulled or compiled a pre-built binary compiled against **GLIBC 2.38**.
3. **Execution Environment Mismatch**: The production Cloud Run host container runs on a Linux distribution with an older version of `glibc` (e.g., Debian 11/12 with GLIBC 2.36 or below).
4. **Linker Failure**: When Node attempted to dynamically link (`dlopen`) the `sqlite3` binary on startup, it failed because the required math library symbol `GLIBC_2.38` was absent on the host. This caused an unhandled crash before the web server could listen.

---

## 2. RECENT DATABASE ARCHITECTURE & SCHEMA UPGRADES
To support full SaaS capabilities, we successfully integrated a structured database architecture under `/src/services/dbService.ts`.

### Logical Schema Configuration:
*   **Users (`users`)**:
    *   Tracks organizational roles (`administrator`, `project_manager`, `crew_member`).
    *   Saves active corporate contact points for internal roofing teams.
*   **Service Appointments (`appointments`)**:
    *   Stores scheduled client audits with structural statuses (`pending`, `confirmed`, `completed`, `cancelled`).
    *   Integrates direct notes on waste factor correction and shingle details.
*   **Client Communication Logs (`communications`)**:
    *   Keeps structured historical logs of incoming and outgoing multi-channel communications (`email`, `call`, `sms`, `in_person`).
*   **Image Metadata (`images`)**:
    *   Chronicles job-site visual history divided into phases (`pre_install`, `active_build`, `post_install`).
    *   Saves geographic coordinates (`latitude`, `longitude`) for visual validation on-site.

---

## 3. COMPILING & BUILD SYSTEM UPDATES
To bypass ES Module path resolution restrictions during production, we migrated the backend build architecture:

1.  **Vite Client-Side Bundle**: Compiles standard web assets to `/dist`.
2.  **Esbuild Backend Bundle**: Bundles the TypeScript `server.ts` into a unified CommonJS single file (`dist/server.cjs`).
3.  **Command Configuration (`package.json`)**:
    *   **Build**: `vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs`
    *   **Start**: `node dist/server.cjs`

---

## 4. AGENT RESOLUTION SCRIPT: SECURE REMEDIATION
Below is the clean automation script that an internal agent can execute to remediate the native binary linker crash during deployment.

### Strategy A: Force Source Compilation (Recommended for native performance)
Ensure the package is recompiled inside the target container architecture during deployment:
```bash
# Force npm to rebuild sqlite3 from source in the current OS environment
npm rebuild sqlite3 --build-from-source
```

### Strategy B: Migrate to Pure-JS Driver (Zero Native Code dependencies)
If the host environment does not contain compilation tools (`make`, `g++`), replace the native binding with a WebAssembly-based pure JavaScript SQLite driver:
```bash
# 1. Uninstall native bindings
npm uninstall sqlite3

# 2. Install pure WASM SQLite driver or SQLite3-compatible JS client
npm install sql.js @types/sql.js
```

---
*Nimbus iQ Sovereign OS - Deterministic, Forensic, High-Fidelity Enterprise Operations.*
