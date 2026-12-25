# Policy Account

A contract account that lets a key call **one** contract and nothing else.

An ordinary Stellar key has no scope: whoever has it can call any contract in the account's name. This account closes that gap for a key held by an agent or a server.

## How it works

At creation it registers a single context rule, `CallContract(vault)`, and no `Default` rule. The missing rule is what limits it: a call to any other contract matches no rule, so it isn't authorized.

It never holds funds. It holds a permission. What the key can do inside the allowed contract depends on that contract, so check it before you name it here.

The code that handles signatures and rules is OpenZeppelin's [`stellar-accounts`](https://github.com/OpenZeppelin/stellar-contracts). Ours only sets the scope. No outside firm has audited this contract.

It can't be upgraded, on purpose: an account whose rules can be rewritten limits nothing. To change the rules, deploy another one.

## Build and deploy

With Rust stable, the `wasm32v1-none` target and [`stellar-cli`](https://developers.stellar.org/docs/tools/cli) 25.2.0 or newer:

```bash
cd packages/policy-account
stellar contract build
stellar contract deploy \
  --wasm target/wasm32v1-none/release/nirium_policy_account.wasm \
  --source-account <your key's name in stellar-cli> --network testnet -- \
  --vault <C... the only contract it may call> \
  --signers '[{"Delegated":"<G... the key to limit>"}]' --policies '{}'
```

Plain `cargo build` for wasm fails with this SDK. `cargo check` works, and CI runs it.

## Check its scope

Anyone can read the rules, with any funded testnet address and without signing:

```bash
stellar contract invoke --id <C... account> --source-account <G... any address> \
  --network testnet --send=no -- context_rules
```

It should return exactly one rule, a `CallContract` that points to the contract you expect. If there is a `Default` rule, or more than one rule, the account is no longer limited.

## On testnet

Deployed on 3 Aug 2026 to limit a Treasury key, a use we discontinued on 30 Nov 2026. It still answers with its single rule (checked on 25 Dec 2026).

- Account: [`CCZW2WIFAD7OQX35U5AILTNF32TCHQUYVPNB32GGKEKKPII2HF7B5LML`](https://stellar.expert/explorer/testnet/contract/CCZW2WIFAD7OQX35U5AILTNF32TCHQUYVPNB32GGKEKKPII2HF7B5LML)
- Contract it may call: `CASX5ZAQWACXPVCFCK6EUVA35V3PA2FYR52V5Q5SKPZ5UJ2ECZ57Y3CX`
- Wasm hash: `7fd2e3c2c369b6f7e990bd6ec37a77f966030b7d2ea39bc97d6dfe8c227da320`

There is no verified build for it, so a build on your machine can give a different hash.
