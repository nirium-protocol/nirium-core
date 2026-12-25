# Contributing to Nirium Core

Thank you for your interest in contributing. This repository holds the Soroban contracts and the website's source.

**The SDKs, the CLI, the MCP server, the examples and most of the docs are in [`nirium`](https://github.com/nirium-protocol/nirium/blob/main/CONTRIBUTING.md).** The copies under `packages/` here are old, so please send changes to them there. The source of the hosted API is private.

> **Note:** Nirium follows the [Stellar Community Code of Conduct](CODE_OF_CONDUCT.md). Violations can be reported to [niriumprotocol@gmail.com](mailto:niriumprotocol@gmail.com) or [community@stellar.org](mailto:community@stellar.org).

---

## Setup

```bash
git clone https://github.com/nirium-protocol/nirium-core.git
cd nirium-core
```

**Contracts.** Rust stable:

```bash
cargo test --workspace
cargo clippy --workspace
```

`packages/policy-account` is a separate crate, with its own [README](packages/policy-account/README.md).

**Website.** Node.js 22.12 or newer and pnpm 9:

```bash
pnpm install
pnpm --filter nirium-web dev      # http://localhost:3000
pnpm --filter nirium-web build
```

`pnpm dev`, without a filter, also tries to start the hosted API, whose source is not here.

## What is where

```
nirium-core/
├── nirium-soroban-contracts/
│   ├── src/nirium_vault.rs    → NiriumVault
│   ├── protocol/src/lib.rs    → NiriumProtocol, with its tests
│   └── tests/vault_tests.rs   → NiriumVault's tests
├── packages/policy-account/   → Policy Account contract
├── fuzz/                      → Fuzz targets (cargo-fuzz, needs Rust nightly)
├── apps/web/                  → Website (Next.js 15), in English and Spanish
├── packages/sdk, sdk-python, cli, mcp → Old copies, see above
├── packages/agent/            → Placeholder for the hosted API
└── .github/workflows/         → CI, Security Gate, verified build of NiriumVault
```

`src/elo_reputation.rs` and `src/strategy_marketplace.rs` are earlier versions of what is now NiriumProtocol. They are not compiled.

## Pull requests

1. Fork the repository and create a branch.
2. Make your change, with a test if it changes behavior.
3. Run the commands above for the part you touched.
4. Open the pull request against `main`. Say what changed, why, and what you checked.

CI builds everything, and the Security Gate runs a secret scan, a dependency audit and a short fuzz run. Both have to pass. A maintainer then reviews it.

We use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

### Changes to a contract

- Update its tests.
- Write in the pull request what the change means for security.
- Merging does not change the deployed contract. NiriumVault has its own [release workflow](.github/workflows/release-nirium-vault.yml), so that anyone can check that the deployed file came from this source.

### Code style

- **TypeScript:** strict mode, explicit types in public APIs
- **Rust:** follow the file you are in. The code was not formatted with `cargo fmt`, so please don't reformat it in the same pull request
- **Comments:** only when the reason is not obvious

## Use of AI

**In commits.** A commit made with AI help carries a `Co-Authored-By:` line with the name of the model that produced it. We never remove that line, and we never add it where it doesn't apply. Please do the same in yours.

**In reviews.** The two maintainers (@Eras256 and @M0nsxx) often review each other's pull requests with help from Claude, which reads the diff and drafts the comment. Since 15 Nov 2026 those reviews say so in their first line, `AI-assisted review (Claude)`, and the maintainer who approves is responsible for the approval.

Many reviews from October and November 2026 were drafted the same way, often in the author's own Claude session, and were pasted without saying so. This note is the disclosure for those. An approval here means that a second maintainer took responsibility for the change. It is not an independent audit.

## Security

Please don't open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contributions are licensed under the [Apache License 2.0](LICENSE).

---

*Last updated 25 December 2026.*
