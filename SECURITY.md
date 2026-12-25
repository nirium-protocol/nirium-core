# Security Policy

## Reporting a Vulnerability

We take the security of Nirium Protocol seriously. If you believe you have found a security vulnerability, please report it responsibly.

### How to Report

**Email:** niriumprotocol@gmail.com

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact assessment
- Any suggested remediation

### What to Expect

| Timeline | Action |
|----------|--------|
| **24 hours** | Acknowledgement of your report |
| **72 hours** | Initial assessment and triage |
| **7 days** | Detailed response with remediation plan |
| **30 days** | Target resolution for critical issues |

### Scope

The following components are in scope for security reports:

| Component | Status | Notes |
|-----------|--------|-------|
| **NiriumVault** (Soroban) | Internal self-review only; no outside audit | Treasury, flash loans, 2-of-3 multisig pause |
| **Protocol Reputation / ELO** (Soroban) | Internal self-review only; no outside audit | Agent ELO scoring (base 1200, K=32) |
| **Strategy Marketplace** (Soroban) | Internal self-review only; no outside audit | CID registry, token-spoofing fix applied |
| **Protocol Sentinel** (Soroban) | Internal self-review only; no outside audit | Agent performance reporting contract |
| **Settlement Hub** (Soroban) | Internal self-review only; no outside audit | MPP session escrow contract |
| **Skill Vault** (Soroban) | Internal self-review only; no outside audit | x402 per-request payment gate |
| **Frontend** (Next.js 15) | Internal self-review only; no outside audit | Dashboard at nirium.xyz - 25 routes |
| **API endpoints** (Express 5) | Internal self-review only; no outside audit | 55 endpoints at nirium-agent.fly.dev |
| **Agent scripts** | Internal self-review only; no outside audit | master.ts, swarm, indexer, buyer agents |

### Out of Scope

- Third-party services (Stellar network, Soroban runtime, Ollama, LLM providers)
- Social engineering attacks against team members
- Denial of service attacks against testnet infrastructure
- Issues in dependencies that are already publicly disclosed

## Audit Status

> **⚠️ IMPORTANT: Nirium smart contracts have NOT been formally audited by any third-party security firm.**

**Update, 2026-10-23 (checked against this repo's own README that day):** this section previously said the protocol is deployed on Stellar Testnet only with no monetary value - that contradicted the README's own "Mainnet (real value)" section in this same repo. The corrected picture:

- **NiriumVault and NiriumProtocol** (the Soroban contracts this repo ships) remain **Stellar Testnet only**, audit-gated, no real funds ever reach them. They will not go to mainnet without an independent audit, and none is scheduled today. **Update, 2026-12-24:** this line said an audit was planned for "Month 3 of operations"; that plan is no longer current.
- **Only x402 payments move real value on mainnet**, signed by the client and settled by an independent facilitator, never with a Nirium-held key. **Update, 2026-12-24:** this item used to list two Treasury operations as well. Treasury was tested only with the team's own funds and discontinued on 30 Nov 2026.

**Internal security review (May 2026, revised 2026-10-12):** a self-review, not a third-party audit and not a certification. Method, findings, fixes and what was left out are in [INTERNAL_SECURITY_AUDIT.md](INTERNAL_SECURITY_AUDIT.md).

**Update, 2026-10-12 (checked against the report and the code that day):** this paragraph previously quoted a score of "83/83 vectors PASS, 0 critical, 0 high". The score was withdrawn; it did not support the claim.

### Security Measures Currently in Place

**Smart Contract Layer (Soroban):**
- `require_auth` on all state-modifying contract functions
- `checked_*` arithmetic throughout (no silent overflow)
- `max_execution_amount` cap per agent delegation - hard physical limit
- Emergency multisig pause: 2-of-3 pattern (admin + cosigner) via `pause()` / `unpause()`
- Agent kill switch: `revoke_agent()` callable even while contract is paused
- Persistent storage TTL extensions (~2 years) on every interaction (SC-TTL-001)
- Admin-signed `initialize()` to prevent front-running at deployment
- Strategy Marketplace: canonical USDC token address stored at init (token-spoofing fix)

**API Layer:**
- JWT: HS256, 1h expiry, RBAC tiers (public / sandbox / institutional / admin)
- API keys stored as SHA-256 hash only - irrecoverable after issuance
- `timingSafeEqual` for all key comparisons
- SQL injection guards on all query params
- Prompt injection sanitization on all LLM inputs
- Prototype pollution guard
- HMAC-SHA256 webhook signature validation
- Sliding-window rate limiting per API-key tier (free: 20 requests/min and 100/day; sandbox: 60/min; institutional: 300/min). **Update, 2026-12-24 (checked against the agent code):** this line previously read "60/30/300 rpm by tier"
- **Update, 2026-10-07 (checked against the code that day):** this list previously also named "AML screening + domain lock + response obfuscation middleware" as controls in place. The AML middleware was never imported or mounted on any route and has been removed. Domain lock and response obfuscation remain in the repository but are not mounted either. None of the three is a live control.

**Infrastructure:**
- Row Level Security (RLS) on all Supabase tables - **Update, 2026-10-23 (checked against the live project that day, read-only HEAD requests with no row content fetched):** this line was false for six tables (`auth_keys`, `payroll_runs`, `treasury_vaults`, `security_events`, `sandbox_accounts`, `sandbox_usage`), all readable in full by the public anon key the browser ships, because the agent's own backend used that same anon key for privileged access and their RLS policies were left permissive to compensate. The agent's database client has been switched to the service_role key (which does not depend on RLS at all); a migration to remove the permissive policies and restrict those six tables to `service_role` is prepared but not yet applied to the live project as of this update. Tables that stay intentionally open to anon (`logs`, `agent_logs`, `nirium_swarm_agents`, `strategies`, `nirium_protocol_records` - the public verifiable feed; `vault_delegations`'s anon insert/update/active-only-select, a documented design relying on on-chain signature verification, not RLS; `nirium_llm_config`, documented as holding no sensitive data) are not covered by this line and were not changed. **Update, 2026-10-23, later the same day (re-checked against the live project with the same read-only method):** a seventh table, `webhooks`, had the same exposure - its `secret` column is a raw HMAC signing key, stored in plaintext by necessity (it has to be the real key to sign outgoing payloads with), so this one was genuinely recoverable in cleartext, not just a hash. All seven tables' migrations have been applied to the live project and re-verified: the anon key now gets `Content-Range: */0` on all seven. The three `webhooks` rows that were exposed were already `active: false` test endpoints; their secrets were rotated before the fix landed. Closed.
- Non-custodial architecture - users retain sole key control
- Audit Trail receipts anchored to IPFS, tamper-evident (a changed record no longer matches its CID), optionally signed with ed25519 by the key that declares them. **Update, 2026-11-19 (checked against the code that day):** this line previously read "HMAC-SHA256 signed immutable audit trail per agent action". HMAC-SHA256 is used for webhook signatures (listed above), not for audit records, and a CID shows a change rather than preventing one.
- x402/MPP payment validation middleware on all premium routes
- `legalShield` middleware: TOS consent check via `x-stellar-account` header

## Responsible Disclosure

We kindly ask that you:
- **Do not** publicly disclose the vulnerability before we've had a chance to address it
- **Do not** exploit the vulnerability beyond what is necessary to demonstrate it
- **Do not** access or modify other users' data
- **Do** provide sufficient detail for us to reproduce and fix the issue

## Recognition

We appreciate the security research community's efforts. Reporters of valid security issues will be acknowledged (with permission) in our security advisories.

## Contact

- **Security issues:** niriumprotocol@gmail.com
- **General inquiries:** niriumprotocol@gmail.com
- **Twitter/X:** [@niriumprotocol](https://x.com/niriumprotocol)

---

*This security policy is effective as of May 12, 2026. Last updated December 24, 2026.*
