# Nirium Core

[![CI](https://github.com/nirium-protocol/nirium-core/actions/workflows/ci.yml/badge.svg)](https://github.com/nirium-protocol/nirium-core/actions/workflows/ci.yml)
[![Security Gate](https://github.com/nirium-protocol/nirium-core/actions/workflows/security-gate.yml/badge.svg)](https://github.com/nirium-protocol/nirium-core/actions/workflows/security-gate.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE)

The Soroban contracts and the website source of [Nirium](https://nirium.xyz): signed receipts for what the ledger can't show, and x402 payments in USDC on Stellar.

> **Building with Nirium?** The packages, examples and docs are in [`nirium-protocol/nirium`](https://github.com/nirium-protocol/nirium). You don't need this repository to use them.

| You want to | Go to |
|---|---|
| Sign a receipt, or pay and charge with x402 | [`nirium`](https://github.com/nirium-protocol/nirium#readme) |
| Review the project in ten minutes | [For reviewers](https://github.com/nirium-protocol/nirium/blob/main/docs/FOR-REVIEWERS.md) |
| Check every transaction and receipt we cite | [Evidence](https://github.com/nirium-protocol/nirium/blob/main/EVIDENCE.md) |
| Check a receipt, with no account | [nirium.xyz/verify](https://nirium.xyz/verify) |
| Read or test the contracts | [Contracts](#contracts), below |

## What is here

| Folder | What it is |
|---|---|
| [`nirium-soroban-contracts/`](nirium-soroban-contracts) | The NiriumVault and NiriumProtocol contracts, in Rust |
| [`packages/policy-account/`](packages/policy-account) | A contract account that limits a key to one contract |
| [`fuzz/`](fuzz) | Fuzz targets for the contracts |
| [`apps/web/`](apps/web) | The website's source, as of 2 Dec 2026. The live site was redesigned later that month |
| `packages/sdk`, `sdk-python`, `cli`, `mcp` | Old copies. The current code is in [`nirium`](https://github.com/nirium-protocol/nirium/tree/main/packages), and npm and PyPI are published from there |
| [`packages/agent/`](packages/agent) | A placeholder. The source of the hosted API is private |

## Contracts

All three are on **Stellar testnet only**. No outside firm has audited them, and they hold no customer funds.

| Contract | What it does | On testnet |
|---|---|---|
| **NiriumVault** | A vault with limits for a delegated agent, flash loans and an emergency pause | [`CDMFURE6…QOI2S2`](https://stellar.expert/explorer/testnet/contract/CDMFURE6MYROTA2A6DLD4TN2S4QTN64L2FZ2I2RY2AREONX6DUQOI2S2) |
| **NiriumProtocol** | A registry of agents and strategies. Empty when we checked on 25 Dec 2026 | [`CBKCTMTC…CNSXX`](https://stellar.expert/explorer/testnet/contract/CBKCTMTCCZQIPEESLHHEZKXYSPWNO24NEG33T2XSAAAHPISBND5CNSXX) |
| **Policy Account** | Lets a key call one contract and nothing else | [`CCZW2WIF…B5LML`](https://stellar.expert/explorer/testnet/contract/CCZW2WIFAD7OQX35U5AILTNF32TCHQUYVPNB32GGKEKKPII2HF7B5LML) |

NiriumVault's source is verified on Stellar Expert: GitHub built the deployed file from [this release](https://github.com/nirium-protocol/nirium-core/releases/tag/nirium-vault-v0.1.0_nirium-contracts_pkg0.1.0_cli28.1.0). No cosigners are registered on it, so its admin can pause it alone (checked on 25 Dec 2026).

Our one contract on mainnet, `pq-receipt-check`, is in [`nirium`](https://github.com/nirium-protocol/nirium/tree/main/contracts/pq-receipt-check).

## Run it

**Contracts.** With Rust stable:

```bash
git clone https://github.com/nirium-protocol/nirium-core.git
cd nirium-core
cargo test --workspace
```

**Website.** With Node.js 22.12 or newer and pnpm 9:

```bash
pnpm install
pnpm --filter nirium-web dev    # http://localhost:3000
```

It reads from the hosted testnet API, so there is nothing else to start.

## The hosted API

| | Testnet | Mainnet |
|---|---|---|
| Is it up? | [`/health`](https://nirium-agent.fly.dev/health) | [`/health`](https://nirium-agent-mainnet.fly.dev/health) |
| What it runs | [`/api/nodes`](https://nirium-agent.fly.dev/api/nodes) | [`/api/nodes`](https://nirium-agent-mainnet.fly.dev/api/nodes) |

The mainnet API has no signing key: it can receive a payment, never make one. The routes you can call are in [`API_DOCUMENTATION_OPENAPI.yaml`](API_DOCUMENTATION_OPENAPI.yaml).

```mermaid
flowchart LR
    APP["Your app or agent<br/>signs with your key"]
    FAC["x402 facilitator<br/>independent"]
    API["Nirium API<br/>no customer funds"]
    STELLAR[("Stellar<br/>USDC")]
    IPFS[("IPFS<br/>receipts")]
    CHECK["Anyone<br/>nirium.xyz/verify"]
    APP -- "signed payment" --> FAC --> STELLAR
    APP -- "signed receipt" --> API --> IPFS
    CHECK -- "recomputes and checks" --> IPFS
```

## Status and limits

Nirium is experimental software, not a financial service or financial advice.

- **On mainnet:** x402 payments, Audit Trail and Reporting. The payments so far are our own and our integrators' tests, and none comes from an external customer yet: [nirium.xyz/proof](https://nirium.xyz/proof) lists who paid.
- **Not on mainnet:** the contracts above. They won't go there without an independent audit, and none is scheduled. MPP Charge has settled payments only on testnet.
- **Discontinued on 30 Nov 2026:** Treasury and Payouts, tested only with the team's own funds.
- **Pending:** a written legal opinion.

How to report a vulnerability, and what our self-review found: [SECURITY.md](SECURITY.md).

## Funding

Two Stellar Community Fund Instawards, through the Stellar Ambassador Program: [11 May 2026](https://stellar.expert/explorer/public/tx/fd0f7469ae78b76ca5c4186cd7e1b24c081c407758a92cff3a56f376d01e91d1) and [31 Jul 2026](https://stellar.expert/explorer/public/tx/7784ad6eb2b27ace75ce2fe4b7290fb1b8241da425331bfbda2e939b47759b7e).

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Apache License 2.0; what it covers is in [LICENSING.md](LICENSING.md).

Questions: niriumprotocol@gmail.com, [Telegram](https://t.me/niriumprotocol) or [Discord](https://discord.gg/gAAznKrSQZ).

---

*On 25 Dec 2026 this page was cut down to what this repository holds. The [previous version](https://github.com/nirium-protocol/nirium-core/blob/1ea18d89fa906a93f183645647f1d5e50e58a5cb/README.md) keeps its dated corrections.*
