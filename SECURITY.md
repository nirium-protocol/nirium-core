# Security Policy

## Report a vulnerability

Please don't open a public issue. Use either of these:

- A [private report on GitHub](https://github.com/nirium-protocol/nirium-core/security/advisories/new)
- Email: niriumprotocol@gmail.com

Tell us what is wrong, how to reproduce it and what it could lead to. If you have a fix in mind, include it.

| Within | What you get |
|---|---|
| 24 hours | Confirmation that we got your report |
| 72 hours | A first assessment |
| 7 days | A detailed answer with a plan |
| 30 days | A fix, if it is critical (our target) |

While we work on it, please don't publish it, don't use it further than you need to show it, and don't touch other people's data. We credit you when it is fixed, if you want.

## Scope

| Component | Where |
|---|---|
| NiriumVault and NiriumProtocol contracts | [`nirium-soroban-contracts/`](nirium-soroban-contracts) |
| Policy Account contract | [`packages/policy-account/`](packages/policy-account) |
| Website | nirium.xyz |
| Hosted API | nirium-agent.fly.dev (testnet) and nirium-agent-mainnet.fly.dev |

For the SDKs, the CLI, the MCP server and the `pq-receipt-check` contract, see the [security policy of `nirium`](https://github.com/nirium-protocol/nirium/blob/main/SECURITY.md).

**Out of scope:** third-party services (the Stellar network, facilitators, IPFS gateways, model providers), social engineering of the team, denial of service against testnet, and problems in dependencies that are already public.

## Audit status

**No outside firm has audited Nirium's code or contracts.** None is scheduled.

- The three contracts above are on testnet only. NiriumVault and NiriumProtocol won't go to mainnet without an independent audit.
- On mainnet, the payments are x402 payments. The payer signs them and an independent facilitator settles them, never with a key held by Nirium. The mainnet API has no signing key.
- In May 2026 we reviewed our own code. It is a self-review, not an audit or a certification: [method, findings and what it left out](INTERNAL_SECURITY_AUDIT.md).

## Controls in the contracts

- **A signature for every change.** Functions that move funds or change settings need the signature of the vault's owner, the delegated agent or the admin.
- **A budget per agent.** `max_execution_amount` is the total an agent can use until the owner delegates again, not a limit per call.
- **Revoke at any time.** `revoke_agent()` works while the contract is paused too.
- **Emergency pause.** It stops deposits, withdrawals and agent calls. Once cosigners are registered it needs the admin and one of them. On the deployed contract there are none, so the admin can pause alone (checked on 25 Dec 2026).
- **Overflow stops the call.** Release builds keep overflow checks on.
- **Storage is renewed** when a vault is used, for 1,000,000 ledgers, about 58 days. After that an entry is archived and has to be restored before the next use.

## Controls in the hosted API

- Tokens are HS256 only and last one hour. API keys are stored as a SHA-256 hash and compared in constant time. Creating, listing or revoking your keys needs a wallet signature.
- Request limits per minute. Without a key: 20 to anchor and 100 to read. With one: free 20, sandbox 60, institutional 300. Free keys also stop at 100 a day.
- Filters on every request: size limit, prototype pollution, SQL and prompt injection patterns, and the format of Stellar addresses and transactions.
- Webhooks are signed with HMAC-SHA256.
- An invalid receipt signature is refused, and nothing is anchored.
- Requests from the [jurisdictions we don't serve](https://nirium.xyz/legal/restricted-jurisdictions-v1.md) are blocked on every network.

A receipt is tamper-evident: a changed record no longer matches its CID. Nothing prevents the change itself.

## Past findings

| Date | What was wrong | What we did |
|---|---|---|
| 25 Dec 2026 | This page and the contracts' comments said that storage lasts about two years. The code renews it for about 58 days | Corrected the text. The contracts are the same |
| 25 Oct 2026 | NiriumVault accepted any token as its creation fee, and an agent's limit applied per call instead of in total. Reported privately | Only native XLM is accepted, and the limit is a total. The contract deployed on 9 Nov 2026 has both |
| 23 Oct 2026 | Seven database tables behind the hosted API could be read with the public key that the website ships to browsers. One of them held webhook signing secrets in plain text | Closed the same day and checked again with the same key. The three secrets belonged to inactive test endpoints and were changed |

## Corrections to this page

- Until 12 Oct 2026 it showed a pass count from our own checklist as if it were a rating, and until 7 Oct 2026 it listed three controls that were never connected: AML screening, domain lock and response obfuscation.
- Until 23 Oct 2026 it said that Nirium ran on testnet only, and that every database table had row-level security.
- Until 19 Nov 2026 it called receipts "immutable".
- Until 24 Dec 2026 it said that an outside audit was planned. None is scheduled.
- Until 25 Dec 2026 it listed a consent check (`legalShield`) as a control. It was only on two routes that are now closed.

The [previous version](https://github.com/nirium-protocol/nirium-core/blob/1ea18d89fa906a93f183645647f1d5e50e58a5cb/SECURITY.md) keeps the full dated notes.

## Contact

niriumprotocol@gmail.com, or [@niriumprotocol](https://x.com/niriumprotocol) on X for anything that is not a vulnerability.

---

*In effect since 12 May 2026. Last updated 25 December 2026.*
