/** Nirium - Chains: what works on Stellar, Solana, Avalanche, Base and Arbitrum, feature by feature. One page, so a
 *  visitor does not have to visit three sites to learn where each thing runs. Every "Mainnet" here was
 *  checked live on 27-nov-2026 (markets' /v1/market/info, the node's /api/reporting/summary per chain,
 *  npm exports). Keep it that way: a row changes only when the thing itself changes. **/
'use client';

import { Check, Minus, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type State = "yes" | "no" | "soon";
type Cell = { state: State; en: string; es: string; href?: string };
type Row = { en: string; es: string; cells: [Cell, Cell, Cell, Cell, Cell] };

const CHAINS = [
    { id: "stellar", name: "Stellar", color: "#D4AF37", home: "/verify" },
    { id: "solana", name: "Solana", color: "#9945FF", home: "/solana" },
    { id: "avalanche", name: "Avalanche", color: "#E84142", home: "/avalanche" },
    { id: "base", name: "Base", color: "#0052FF", home: "/base" },
    { id: "arbitrum", name: "Arbitrum", color: "#28A0F0", home: "/arbitrum" },
] as const;

const y = (en: string, es: string, href?: string): Cell => ({ state: "yes", en, es, href });
const n = (en = "Not on this chain", es = "No en esta red"): Cell => ({ state: "no", en, es });

const ROWS: Row[] = [
    {
        en: "Payer-signed receipts, anchored to IPFS by Audit Trail", es: "Recibos firmados por quien paga, anclados en IPFS por Audit Trail",
        cells: [
            y("Mainnet", "Mainnet"),
            y("Mainnet", "Mainnet"),
            y("Mainnet", "Mainnet"),
            y("Mainnet", "Mainnet"),
            y("Mainnet", "Mainnet"),
        ],
    },
    {
        en: "Receipt checked against the exact payment on-chain (amount, payer, receiver, asset)", es: "Recibo comprobado contra el pago exacto en la cadena (monto, quién paga, quién cobra, activo)",
        cells: [
            n("Not yet: a receipt can name the transaction hash, but nothing checks it against the payment", "Todavía no: un recibo puede nombrar el hash de la transacción, pero nada lo compara con el pago"),
            y("Mainnet, against the SPL transfer and its Memo", "Mainnet, contra la transferencia SPL y su Memo"),
            y("Mainnet, against the USDC Transfer log and the EIP-3009 nonce", "Mainnet, contra el log Transfer de USDC y el nonce EIP-3009"),
            y("Mainnet, against the USDC Transfer log and the EIP-3009 nonce", "Mainnet, contra el log Transfer de USDC y el nonce EIP-3009"),
            y("Mainnet, against the USDC Transfer log and the EIP-3009 nonce", "Mainnet, contra el log Transfer de USDC y el nonce EIP-3009"),
        ],
    },
    {
        en: "Order reference written on-chain with the payment", es: "Referencia del pedido escrita en la cadena junto al pago",
        cells: [
            n("Not yet: an x402 payment carries no memo", "Todavía no: un pago x402 no lleva memo"),
            y("Memo, from the X-Nirium-Ref header", "Memo, desde el header X-Nirium-Ref"),
            n("No memo on EVM; the reference goes in the receipt", "En EVM no hay memo; la referencia va en el recibo"),
            n("No memo on EVM; the reference goes in the receipt", "En EVM no hay memo; la referencia va en el recibo"),
            n("No memo on EVM; the reference goes in the receipt", "En EVM no hay memo; la referencia va en el recibo"),
        ],
    },
    {
        en: "Check a receipt in the browser", es: "Comprobar un recibo en el navegador",
        cells: [
            y("nirium.xyz/verify", "nirium.xyz/verify", "/verify"),
            y("nirium.xyz/solana; mainnet chain checks need your own RPC", "nirium.xyz/solana; en mainnet la parte de la cadena pide tu propio RPC", "/solana/explorer"),
            y("nirium.xyz/avalanche, every check in the browser", "nirium.xyz/avalanche, todas las comprobaciones en el navegador", "/avalanche/explorer"),
            y("nirium.xyz/base, every check in the browser", "nirium.xyz/base, todas las comprobaciones en el navegador", "/base/explorer"),
            y("nirium.xyz/arbitrum, every check in the browser", "nirium.xyz/arbitrum, todas las comprobaciones en el navegador", "/arbitrum/explorer"),
        ],
    },
    {
        en: "Check a receipt from a terminal", es: "Comprobar un recibo desde la terminal",
        cells: [
            y("npx nirium-cli verify <CID>", "npx nirium-cli verify <CID>"),
            y("npx -p nirium-solana nirium-verify-svm receipt.json", "npx -p nirium-solana nirium-verify-svm receipt.json"),
            y("npx -p nirium-avalanche nirium-verify-evm receipt.json", "npx -p nirium-avalanche nirium-verify-evm receipt.json"),
            n("Not yet: the library is not on npm", "Todavía no: la librería no está en npm"),
            n("Not yet: the library is not on npm", "Todavía no: la librería no está en npm"),
        ],
    },
    {
        en: "Pay and charge per request with x402", es: "Pagar y cobrar por consulta con x402",
        cells: [
            y("Mainnet on Nirium's own endpoint; for your API, testnet", "Mainnet en el endpoint propio de Nirium; para tu API, testnet"),
            y("Mainnet on Nirium's own market, settled by an independent facilitator (PayAI); for your API, devnet", "Mainnet en el market propio de Nirium, liquidado por un facilitador independiente (PayAI); para tu API, devnet"),
            y("Mainnet on Nirium's own market, settled by an independent facilitator (PayAI); for your API, Fuji", "Mainnet en el market propio de Nirium, liquidado por un facilitador independiente (PayAI); para tu API, Fuji"),
            y("Mainnet on Nirium's own market, settled by an independent facilitator (PayAI); the library for your API is not on npm yet", "Mainnet en el market propio de Nirium, liquidado por un facilitador independiente (PayAI); la librería para tu API todavía no está en npm"),
            y("Mainnet on Nirium's own market, settled by an independent facilitator (PayAI); the library for your API is not on npm yet", "Mainnet en el market propio de Nirium, liquidado por un facilitador independiente (PayAI); la librería para tu API todavía no está en npm"),
        ],
    },
    {
        en: "Refuse a payment before it is signed (pre-sign policy)", es: "Rechazar un pago antes de firmarlo (política antes de firmar)",
        cells: [y("In the library", "En la librería"), y("In the library", "En la librería"), y("In the library", "En la librería"), n("In the library, not on npm yet", "En la librería, todavía no en npm"), n("In the library, not on npm yet", "En la librería, todavía no en npm")],
    },
    {
        en: "Receipts for refused payments (DENY, WAIT)", es: "Recibos de pagos rechazados (DENY, WAIT)",
        cells: [
            y("As Audit Trail receipts", "Como recibos de Audit Trail"),
            y("Devnet, in nirium-solana 0.3.0", "Devnet, en nirium-solana 0.3.0"),
            y("Fuji, in nirium-avalanche 0.3.0", "Fuji, en nirium-avalanche 0.3.0"),
            n("Not yet", "Todavía no"),
            n("Not yet", "Todavía no"),
        ],
    },
    {
        en: "Reporting: receipts, payers and USDC declared, per chain", es: "Reporting: recibos, pagadores y USDC declarados, por red",
        cells: [y("Mainnet", "Mainnet"), y("Mainnet", "Mainnet"), y("Mainnet", "Mainnet"), y("Mainnet", "Mainnet"), y("Mainnet", "Mainnet")],
    },
    {
        en: "An x402 market selling network data at $0.01", es: "Un market x402 que vende datos de la red a $0.01",
        cells: [
            y("Paid endpoints on the Nirium node", "Endpoints de pago en el nodo de Nirium"),
            y("Mainnet", "Mainnet", "https://nirium-market-solana.fly.dev/v1/market/info"),
            y("C-Chain mainnet", "C-Chain mainnet", "https://nirium-market-avalanche.fly.dev/v1/market/info"),
            y("Base mainnet", "Base mainnet", "https://nirium-market-base.fly.dev/v1/market/info"),
            y("Arbitrum One", "Arbitrum One", "https://nirium-market-arbitrum.fly.dev/v1/market/info"),
        ],
    },
    {
        en: "ERC-8004: a validation request that points to a receipt", es: "ERC-8004: una solicitud de validación que apunta a un recibo",
        cells: [n(), n(), y("Fuji", "Fuji"), n(), n()],
    },
    {
        en: "MCP server for agents", es: "Servidor MCP para agentes",
        cells: [y("nirium-mcp", "nirium-mcp"), n("Not yet", "Todavía no"), n("Not yet", "Todavía no"), n("Not yet", "Todavía no"), n("Not yet", "Todavía no")],
    },
    {
        en: "Package", es: "Paquete",
        cells: [
            y("nirium (npm, PyPI)", "nirium (npm, PyPI)", "https://www.npmjs.com/package/nirium"),
            y("nirium-solana", "nirium-solana", "https://www.npmjs.com/package/nirium-solana"),
            y("nirium-avalanche", "nirium-avalanche", "https://www.npmjs.com/package/nirium-avalanche"),
            n("nirium-base, not published yet", "nirium-base, todavía sin publicar"),
            n("nirium-arbitrum, not published yet", "nirium-arbitrum, todavía sin publicar"),
        ],
    },
];

function Mark({ state }: { state: State }) {
    if (state === "yes") return <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />;
    if (state === "soon") return <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />;
    return <Minus className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" aria-hidden="true" />;
}

function CellView({ cell, lang }: { cell: Cell; lang: (en: string, es: string) => string }) {
    const label = { yes: lang("Yes", "Sí"), soon: lang("Soon", "Pronto"), no: lang("No", "No") }[cell.state];
    const text = lang(cell.en, cell.es);
    const external = cell.href?.startsWith("http");
    return (
        <div className="flex gap-2 text-sm leading-snug">
            <Mark state={cell.state} />
            <span className={cell.state === "no" ? "text-zinc-500" : "text-zinc-200"}>
                <span className="sr-only">{label}: </span>
                {cell.href ? (
                    <a href={cell.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="underline decoration-white/20 underline-offset-4 hover:decoration-white">
                        {text}{external && <ExternalLink className="inline w-3 h-3 ml-1 -mt-0.5" aria-hidden="true" />}
                    </a>
                ) : text}
            </span>
        </div>
    );
}

type ChainStats = {
    package: string | null;
    reporting: { receipts: number; distinctPayers: number; usdc: string; lastAnchoredAt: string | null } | null;
    teamPayers: number;
    npm: { downloads: number; start: string; end: string } | null;
    sources: { reporting: string; npm: string | null };
};

/** Each chain other than Stellar on its own card, never added together. Read live from /api/chain-stats. */
function ChainNumbers({ lang }: { lang: (en: string, es: string) => string }) {
    const [data, setData] = useState<Record<"solana" | "avalanche" | "base" | "arbitrum", ChainStats> | null>(null);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        fetch("/api/chain-stats").then((r) => (r.ok ? r.json() : Promise.reject())).then(setData).catch(() => setFailed(true));
    }, []);
    const cards = [
        { id: "solana" as const, name: "Solana", color: "#9945FF" },
        { id: "avalanche" as const, name: "Avalanche", color: "#E84142" },
        { id: "base" as const, name: "Base", color: "#0052FF" },
        { id: "arbitrum" as const, name: "Arbitrum", color: "#28A0F0" },
    ];
    return (
        <section className="mt-14" aria-labelledby="numbers-title">
            <h2 id="numbers-title" className="text-2xl sm:text-3xl font-black italic uppercase tracking-tighter mb-2">{lang("In numbers", "En números")}</h2>
            <p className="text-sm text-zinc-400 mb-6 max-w-2xl">
                {lang(
                    "Live, each chain on its own and never added to another. Stellar's numbers are in /stats.",
                    "En vivo, cada red por separado y nunca sumada a otra. Los números de Stellar están en /stats.",
                )}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
                {cards.map((c) => {
                    const d = data?.[c.id];
                    const r = d?.reporting;
                    const outside = r ? Math.max(0, r.distinctPayers - d!.teamPayers) : null;
                    const dash = failed ? lang("unavailable", "no disponible") : "…";
                    const rows: [string, string, string?][] = [
                        [lang("Receipts anchored on mainnet", "Recibos anclados en mainnet"), r ? String(r.receipts) : dash],
                        [lang("Payers that are not team keys", "Pagadores que no son llaves del equipo"), outside !== null ? String(outside) : dash],
                        [lang("USDC declared in those receipts", "USDC declarados en esos recibos"), r ? r.usdc : dash],
                        [lang("Last receipt", "Último recibo"), r?.lastAnchoredAt ? new Date(r.lastAnchoredAt).toISOString().slice(0, 10) : r ? "-" : dash],
                        [d && !d.package ? lang("npm package", "Paquete en npm") : lang(`npm downloads, last week (${d?.package ?? "package"})`, `Descargas en npm, última semana (${d?.package ?? "paquete"})`),
                            d ? (!d.package ? lang("not published yet", "sin publicar aún") : d.npm ? String(d.npm.downloads) : lang("no data yet", "sin datos aún")) : dash],
                    ];
                    return (
                        <article key={c.id} className="rounded-3xl border border-white/10 bg-[#121212] p-6">
                            <h3 className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.15em] mb-4">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} aria-hidden="true" />{c.name}
                            </h3>
                            <dl className="divide-y divide-white/5">
                                {rows.map(([k, v]) => (
                                    <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                                        <dt className="text-sm text-zinc-400">{k}</dt>
                                        <dd className="text-sm font-bold text-white tabular-nums text-right">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            {r && outside === 0 && (
                                <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
                                    {lang("So far every mainnet receipt here is a team self-test.", "Hasta ahora, cada recibo en mainnet aquí es una autoprueba del equipo.")}
                                </p>
                            )}
                            {d && (
                                <p className="mt-3 text-[11px] text-zinc-600 leading-relaxed">
                                    {lang("Sources:", "Fuentes:")}{" "}
                                    <a href={d.sources.reporting} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Reporting</a>
                                    {d.sources.npm && <>{" · "}<a href={d.sources.npm} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">npm</a></>}.{" "}
                                    {lang("npm downloads include bots, mirrors and CI; they are not users.", "Las descargas de npm incluyen robots, espejos y CI; no son usuarios.")}
                                </p>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

// Quickstarts (27-nov-2026): each one was run verbatim with the published package (0.2.0), from a clean
// folder, against devnet / Fuji through PayAI. Change the code only together with a new run and new hashes.
const QUICKSTART = {
    solana: {
        code: "// npm i nirium-solana@0.2.0 express @solana/kit\nimport express from \"express\";\nimport { readFileSync } from \"node:fs\";\nimport { createKeyPairSignerFromBytes } from \"@solana/kit\";\nimport { x402Serve, createX402Fetch, createRulesPolicy, settlementOf, bindReceipt, verifyReceipt, DEVNET } from \"nirium-solana\";\n\nconst PAY_TO = process.env.PAY_TO; // your wallet that receives USDC\nconst signer = await createKeyPairSignerFromBytes(Uint8Array.from(JSON.parse(readFileSync(process.env.PAYER_KEYPAIR, \"utf8\"))));\n\n// 1. Charge: one route, $0.01 in USDC on devnet, settled by PayAI\nconst app = express();\napp.use(x402Serve({ payTo: PAY_TO, network: DEVNET, routes: { \"GET /data\": { price: \"$0.01\", description: \"Example data\" } } }));\napp.get(\"/data\", (_req, res) => res.json({ ok: true }));\nconst server = app.listen(4021);\n\n// 2. Pay: your own policy decides before anything is signed\nconst feePayers = (await (await fetch(\"https://facilitator.payai.network/supported\")).json()).signers[\"solana:*\"];\nconst pay = createX402Fetch({\n  signer, network: DEVNET, maxAmountPerPayment: \"10000\",\n  policy: createRulesPolicy({ maxAmount: \"10000\", allowPayTo: [PAY_TO], allowFeePayers: feePayers }),\n});\nconst url = \"http://localhost:4021/data\";\nconst res = await pay(url, { headers: { \"X-Nirium-Ref\": \"order-123\" } }); // the ref goes on-chain as the Memo\n\n// 3. Receipt: bound to the exact USDC transfer, signed by the payer, checked against the chain\nconst receipt = await bindReceipt({ tx: settlementOf(res).transaction, network: DEVNET, ref: \"order-123\", resource: url, signer });\nconst check = await verifyReceipt(receipt);\nconsole.log(check.ok ? \"VALID\" : \"INVALID\", `${check.checks.filter((c) => c.ok).length}/${check.checks.length}`, settlementOf(res).transaction);\nserver.close();",
        tx: "cbagt3pSgvrayqBxmeTEiNgLCNoUTifocdSAq95z1Bh6PBDE9NeZCFkaqs6UHhKvT5Sy3vhUsF9aMur5cDWHxjt",
        txUrl: "https://explorer.solana.com/tx/cbagt3pSgvrayqBxmeTEiNgLCNoUTifocdSAq95z1Bh6PBDE9NeZCFkaqs6UHhKvT5Sy3vhUsF9aMur5cDWHxjt?cluster=devnet",
        result: "VALID 27/27",
        run: { en: "nirium-solana 0.2.0 on devnet, 27 Nov 2026", es: "nirium-solana 0.2.0 en devnet, 27 nov 2026" },
        verify: "npx -p nirium-solana nirium-verify-svm receipt.json",
        repo: "https://github.com/nirium-protocol/nirium-solana",
    },
    avalanche: {
        code: "// npm i nirium-avalanche@0.2.0 express viem\nimport express from \"express\";\nimport { privateKeyToAccount } from \"viem/accounts\";\nimport { x402Serve, createX402Fetch, createRulesPolicy, settlementOf, bindReceipt, verifyReceipt } from \"nirium-avalanche\";\n\nconst NETWORK = \"eip155:43113\"; // Avalanche Fuji\nconst PAY_TO = process.env.PAY_TO; // your address that receives USDC\nconst signer = privateKeyToAccount(process.env.PAYER_KEY);\n\n// 1. Charge: one route, $0.01 in USDC on Fuji, settled by PayAI\nconst app = express();\napp.use(x402Serve({ payTo: PAY_TO, network: NETWORK, routes: { \"GET /data\": { price: \"$0.01\", description: \"Example data\" } } }));\napp.get(\"/data\", (_req, res) => res.json({ ok: true }));\nconst server = app.listen(4022);\n\n// 2. Pay: your own policy decides before anything is signed\nconst pay = createX402Fetch({\n  signer, network: NETWORK, maxAmountPerPayment: \"10000\",\n  policy: createRulesPolicy({ maxAmount: \"10000\", allowPayTo: [PAY_TO] }),\n});\nconst url = \"http://localhost:4022/data\";\nconst res = await pay(url);\n\n// 3. Receipt: bound to the exact USDC transfer, signed by the payer, checked against the chain\nconst receipt = await bindReceipt({ tx: settlementOf(res).transaction, network: NETWORK, ref: \"order-123\", resource: url, signer });\nconst check = await verifyReceipt(receipt);\nconsole.log(check.ok ? \"VALID\" : \"INVALID\", `${check.checks.filter((c) => c.ok).length}/${check.checks.length}`, settlementOf(res).transaction);\nserver.close();",
        tx: "0x6c74e0ef29e4d6ae55b0fa2e983ea13b4bf8205fdb5d19dc83140c97f9717ae5",
        txUrl: "https://testnet.snowtrace.io/tx/0x6c74e0ef29e4d6ae55b0fa2e983ea13b4bf8205fdb5d19dc83140c97f9717ae5",
        result: "VALID 18/18",
        run: { en: "nirium-avalanche 0.2.0 on Fuji, 27 Nov 2026", es: "nirium-avalanche 0.2.0 en Fuji, 27 nov 2026" },
        verify: "npx -p nirium-avalanche nirium-verify-evm receipt.json",
        repo: "https://github.com/nirium-protocol/nirium-avalanche",
    },
} as const;

function ForDevelopers({ lang }: { lang: (en: string, es: string) => string }) {
    const [tab, setTab] = useState<"solana" | "avalanche">("solana");
    const q = QUICKSTART[tab];
    return (
        <section className="mt-14" aria-labelledby="dev-title">
            <h2 id="dev-title" className="text-2xl sm:text-3xl font-black italic uppercase tracking-tighter mb-2">{lang("For developers", "Para desarrolladores")}</h2>
            <p className="text-sm text-zinc-400 mb-6 max-w-2xl">
                {lang(
                    "Charge for a route, pay it under your own policy, and get a receipt bound to the exact USDC transfer, signed by the payer. Test tokens only.",
                    "Cobra por una ruta, págala con tu propia política y obtén un recibo ligado a la transferencia exacta de USDC, firmado por quien paga. Solo tokens de prueba.")}
                {" "}{lang("Base and Arbitrum: the library is not on npm yet.", "Base y Arbitrum: la librería todavía no está en npm.")}
            </p>
            <div className="flex gap-2 mb-4" role="tablist">
                {(["solana", "avalanche"] as const).map((id) => (
                    <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold border ${tab === id ? "bg-white text-black border-white" : "border-white/15 text-zinc-300 hover:bg-white/5"}`}>
                        {id === "solana" ? "Solana" : "Avalanche"}
                    </button>
                ))}
            </div>
            <pre className="rounded-2xl border border-white/10 bg-black p-5 text-[12px] leading-relaxed text-zinc-200 overflow-x-auto"><code>{q.code}</code></pre>
            <p className="mt-3 text-xs text-zinc-500">
                {lang("Run verbatim with ", "Corrido tal cual con ")}{lang(q.run.en, q.run.es)}{": "}
                <a href={q.txUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-mono">{q.tx.slice(0, 10)}…</a>{", "}{q.result}.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 text-sm">
                <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
                    <h3 className="font-bold text-white mb-2">{lang("Anchor the receipt (Audit Trail)", "Ancla el recibo (Audit Trail)")}</h3>
                    <p className="text-zinc-400 mb-3">{lang("Save it as receipt.json and send it to the Nirium node. It checks the hash and the payer's signature and returns a CID.", "Guárdalo como receipt.json y mándalo al nodo de Nirium. Revisa el hash y la firma de quien paga y te devuelve un CID.")}</p>
                    <pre className="rounded-xl bg-black p-3 text-[11px] text-zinc-300 overflow-x-auto"><code>{"curl -X POST https://nirium-agent.fly.dev/api/audit/binding \\\n  -H 'content-type: application/json' --data-binary @receipt.json"}</code></pre>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
                    <h3 className="font-bold text-white mb-2">{lang("Check it, without trusting us", "Compruébalo, sin confiar en nosotros")}</h3>
                    <p className="text-zinc-400 mb-3">{lang("From a terminal, against the chain, or by CID on this chain's explorer page.", "Desde la terminal, contra la cadena, o con su CID en la página del explorador de esa red.")}</p>
                    <pre className="rounded-xl bg-black p-3 text-[11px] text-zinc-300 overflow-x-auto"><code>{q.verify}</code></pre>
                </div>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
                {lang("Refused-payment receipts (DENY, WAIT) come from the package's /decision export, since 0.3.0. Source and full docs: ", "Los recibos de pagos rechazados (DENY, WAIT) salen del export /decision del paquete, desde la versión 0.3.0. Código y documentación completa: ")}
                <a href={q.repo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{q.repo.replace("https://github.com/", "")}</a>
            </p>
        </section>
    );
}

export default function ChainsPage() {
    const { language } = useLanguage();
    const lang = (en: string, es: string) => (language === "es" ? es : en);
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <header className="text-center mb-14">
                <p className="inline-flex text-[10px] font-black tracking-[0.2em] uppercase text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-4 py-1.5 mb-6">
                    {lang("Chains", "Redes")}
                </p>
                <h1 className="text-4xl sm:text-6xl font-black italic uppercase tracking-tighter leading-[0.9] mb-6">
                    {lang("One Nirium,", "Un Nirium,")} <span className="text-[#D4AF37]">{lang("five chains", "cinco redes")}</span>
                </h1>
                <p className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                    {lang(
                        "The same receipt, signed by whoever pays and checkable by anyone, on Stellar, Solana, Avalanche, Base and Arbitrum. This page is the one place that says what works where.",
                        "El mismo recibo, firmado por quien paga y comprobable por cualquiera, en Stellar, Solana, Avalanche, Base y Arbitrum. Esta página es el único lugar que dice qué funciona en cada red.",
                    )}
                </p>
                <div className="flex flex-wrap gap-3 justify-center mt-8">
                    {CHAINS.map((c) => (
                        <a key={c.id} href={c.home} className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-sm font-bold">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                            {c.name} <ArrowRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </header>

            {/* Desktop: a table. Phones: one card per feature. */}
            <div className="hidden md:block rounded-[2rem] border border-white/10 bg-[#121212] overflow-hidden">
                <table className="w-full text-left">
                    <caption className="sr-only">{lang("What works on each chain", "Qué funciona en cada red")}</caption>
                    <thead>
                        <tr className="border-b border-white/10">
                            <th scope="col" className="p-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 w-[28%]">{lang("Feature", "Función")}</th>
                            {CHAINS.map((c) => (
                                <th key={c.id} scope="col" className="p-5 text-xs font-black uppercase tracking-[0.15em]">
                                    <span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} aria-hidden="true" />{c.name}</span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {ROWS.map((r) => (
                            <tr key={r.en} className="border-b border-white/5 last:border-0 align-top">
                                <th scope="row" className="p-5 text-sm font-bold text-white">{lang(r.en, r.es)}</th>
                                {r.cells.map((c, i) => <td key={i} className="p-5"><CellView cell={c} lang={lang} /></td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="md:hidden space-y-4">
                {ROWS.map((r) => (
                    <section key={r.en} className="rounded-3xl border border-white/10 bg-[#121212] p-5">
                        <h2 className="text-sm font-bold text-white mb-4">{lang(r.en, r.es)}</h2>
                        <dl className="space-y-3">
                            {r.cells.map((c, i) => (
                                <div key={i}>
                                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{CHAINS[i].name}</dt>
                                    <dd><CellView cell={c} lang={lang} /></dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                ))}
            </div>

            <ChainNumbers lang={lang} />

            <ForDevelopers lang={lang} />


            <div className="mt-10 grid gap-4 md:grid-cols-2 text-sm text-zinc-400 leading-relaxed">
                <p className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                    {lang(
                        "On Solana, Avalanche, Base and Arbitrum, the only mainnet payments so far are our own test payments. Testnet demos (Solana devnet, Avalanche Fuji) use test tokens only.",
                        "En Solana, Avalanche, Base y Arbitrum, los únicos pagos en mainnet hasta ahora son nuestras propias pruebas. Las demos en testnet (devnet de Solana, Fuji de Avalanche) usan solo tokens de prueba.",
                    )}
                </p>
                <p className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                    {lang(
                        "Non-custodial on every chain: the payer's own key signs, and Nirium never holds funds. A receipt records who declared a payment and what it was for; it does not prove that goods or a service were delivered.",
                        "Sin custodia en todas las redes: firma la llave de quien paga y Nirium nunca guarda fondos. Un recibo registra quién declaró un pago y para qué fue; no prueba que se entregaron bienes o un servicio.",
                    )}
                </p>
            </div>
        </div>
    );
}
