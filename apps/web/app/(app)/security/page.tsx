/** Nirium Security - who holds the keys, node by node. 30-nov-2026: Treasury, Payouts y NiriumVault archivados; sus secciones salieron. **/
'use client';

// Revisado el 8-nov-2026 contra la cadena y el código:
// - Mainnet: el agente solo tiene RebalanceManager en una bóveda DeFindex; rebalance()
//   acepta 4 instrucciones (Unwind, Invest, SwapExactIn, SwapExactOut), ninguna con destino;
//   el código de Nirium solo emite Invest/Unwind (corregido 12-nov-2026: antes decía "solo 2").
// - Testnet (9-nov-2026): NiriumVault pasó a CDMFUR…QOI2S2, desplegado desde el WASM que GitHub
//   compiló del repo público (release nirium-vault-v0.1.0, commit 8489481); Stellar Expert lo marca
//   "verified". Lo de abajo se revisó el 8-nov en CARTJI…5SICV y vale igual para el nuevo: mismo
//   código, mismo admin/treasury, sin cosignatarios. Instance storage leída vía Soroban RPC: no hay
//   Cosigner1/Cosigner2, así que pause/unpause hoy lo firma el admin solo. withdraw,
//   deposit, close_vault y delegate_agent llaman check_not_paused; revoke_agent no.
//   El WASM en vivo es d317ac7b… y no contiene upgrade/migrate/set_wasm ni
//   update_current_contract_wasm.
// La página anterior decía "vault 2-de-3 controlado por tres llaves del cliente" y que
// Nirium no podía pausar ni cambiar cosignatarios: las tres cosas eran falsas hoy.

import Link from "next/link";
import {
    Lock, Key, Shield, AlertTriangle, CheckCircle2, ArrowRight,
    FileSearch, ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { useNetwork } from "@/context/NetworkContext";
import SecurityDisclaimer from "@/components/shared/SecurityDisclaimer";

const VAULT_ID = "CDMFURE6MYROTA2A6DLD4TN2S4QTN64L2FZ2I2RY2AREONX6DUQOI2S2";
const VAULT_WASM = "d317ac7bf81ba47dda9a6d61270525c35d3e182a75e27998cf1b1b4ba8f88e7d";
// El código exacto del que salió el WASM desplegado: commit fijo, no main.
const VAULT_SOURCE = "https://github.com/nirium-protocol/nirium-core/blob/8489481f41f5fd143ddf2c2426962a0db780b66d/nirium-soroban-contracts/src/nirium_vault.rs";
const VAULT_RELEASE = "https://github.com/nirium-protocol/nirium-core/releases/tag/nirium-vault-v0.1.0_nirium-contracts_pkg0.1.0_cli28.1.0";
const SOROBAN_AUTH_DOCS = "https://developers.stellar.org/docs/learn/fundamentals/contract-development/authorization";

// Contratos anteriores: siguen en testnet, ya no los usa el sitio (9-nov-2026).
const PREVIOUS_VAULTS = [
    {
        id: "CBTWMZCG3P72EHFAQ4ZLSEBIOFYJC244H5J6DHZIJ56FHFWJ2CFAWSZU",
        en: "May 2026. Used by nirium.xyz until 9 Nov 2026; 180 vaults were created on it, including our own tests. Unverified, and older than the 25 Oct security fix (FZN-2026-NIR-02).",
        es: "Mayo de 2026. Lo usó nirium.xyz hasta el 9 nov 2026; ahí se crearon 180 bóvedas, incluidas nuestras pruebas. Sin verificar y anterior al arreglo de seguridad del 25 oct (FZN-2026-NIR-02).",
    },
    {
        id: "CARTJIASVFHS4JJ24GVRO3XFQD37JCJEAXVPS7SPIWB3HLBXAYQ5SICV",
        en: "25 Oct 2026. Redeployed with the FZN-2026-NIR-02 fix, but never connected to the site; 0 vaults. Unverified.",
        es: "25 oct 2026. Redesplegado con el arreglo FZN-2026-NIR-02, pero nunca se conectó al sitio; 0 bóvedas. Sin verificar.",
    },
];

// Payouts y Audit Trail a detalle (11-nov-2026), revisado contra packages/agent:
// - payrollRoutes.ts: POST /run devuelve el lote sin firmar; /submit solo transmite el XDR
//   que firmó la empresa. En mainnet: tier autorizado, acknowledgeTerms e identificación.
// - escrowRoutes.ts: solo testnet (assertTrustlessWorkTestnetOnly). El deploy lo firma una
//   persona y fija el receptor de cada milestone. approve/release-milestone/execute firman
//   con la llave del agente solo si el escrow nombra al agente como approver/releaseSigner,
//   el contrato está en ESCROW_ALLOWLIST (vacía por default, en el servidor) y la API key es
//   institutional/enterprise. approve_milestone y release_funds reciben un índice, nunca un
//   receptor. Prueba: tx 8c89ede2… (testnet, 3-sep-2026 UTC, release_milestone_funds; prueba propia,
//   el receptor fue nuestra misma cuenta).
// - auditRoutes.ts: anchoredAt es la hora del servidor (new Date()); txHash es una
//   referencia opcional que manda el cliente. El registro vive en IPFS, no en el ledger.
// - CLI: `nirium verify <cid>` (README de packages/cli) recalcula hash y firma desde el
//   contenido crudo; sin --hash/--evidence ni firma reporta NOTHING VERIFIED.
const ESCROW_PROOF_TX = "https://stellar.expert/explorer/testnet/tx/8c89ede21a7b2246c2d0bef3d7ee0a4e7218f7ec7a07b2b3d3cc150d05921f13";
const TW_DOCS = "https://docs.trustlesswork.com/trustless-work/api-rest/deploy-1.md";
const CLI_VERIFY_DOCS = "https://github.com/nirium-protocol/nirium/tree/main/packages/cli#verify-an-audit-record";

const DEFINDEX_EVIDENCE = [
    { en: "Rebalance transaction (6 Aug 2026)", es: "Transacción de rebalanceo (6 ago 2026)", href: "https://stellar.expert/explorer/public/tx/82d73f537e907140367f9343f63a36704c74a5286aced7a938cee8fffb56b3d4" },
    { en: "The vault on mainnet", es: "La bóveda en mainnet", href: "https://stellar.expert/explorer/public/contract/CAMDXG6L4LXLXXV675KZSHM3BMSETZ4NVMC7JYIQCZ2JTG54OMSK57MH" },
    { en: "DeFindex source: rebalance() and its four instructions", es: "Código de DeFindex: rebalance() y sus cuatro instrucciones", href: "https://github.com/paltalabs/defindex/blob/a0fcabfae38f1c7b0c9c2f10ff51d225f8edc2f1/apps/contracts/vault/src/lib.rs#L846-L903" },
    { en: "DeFindex vault roles", es: "Roles de una bóveda DeFindex", href: "https://docs.defindex.io/getting-started/vault-roles" },
    { en: "OtterSec audit of DeFindex (Mar 2025)", es: "Auditoría de OtterSec a DeFindex (mar 2025)", href: "https://github.com/paltalabs/defindex/blob/main/audits/2025_03_18_ottersec_defindex_audit.pdf" },
];

// Quién firma en cada nodo. Revisado el 9-nov-2026 contra packages/agent:
// fly.mainnet.toml (el box de mainnet no lleva STELLAR_SECRET_KEY ni BUYER_SECRET_KEY),
// auditRoutes.ts (hash o record de hasta 8 KB; firma ed25519 opcional, las inválidas se
// rechazan), payrollRoutes.ts (el cliente firma; en mainnet tier autorizado + acknowledgeTerms)
// y escrowRoutes.ts (firmante rápido solo en testnet, tiers institutional/enterprise y
// ESCROW_ALLOWLIST).
type NodeRow = { node: string; nodeEs?: string; en: string; es: string; mainEn: string; mainEs: string; testEn: string; testEs: string };
const NODE_ROWS: NodeRow[] = [
    {
        node: 'x402',
        en: "The buyer's own wallet signs each payment and a facilitator settles it on Stellar. If you sell with x402Serve, the USDC goes from the buyer straight to your account: Nirium is not in the path. If you pay Nirium's own API, Nirium is the seller and receives that payment.",
        es: 'La wallet del comprador firma cada pago y un facilitador lo liquida en Stellar. Si vendes con x402Serve, el USDC va del comprador directo a tu cuenta: Nirium no está en medio. Si pagas la API de Nirium, Nirium es el vendedor y recibe ese pago.',
        mainEn: 'The mainnet API server (x402, Audit Trail, Reporting) has no Stellar signing key. The rebalancer that held a DeFindex rebalance role is stopped and archived with Treasury.',
        mainEs: 'El servidor de la API en mainnet (x402, Audit Trail, Reporting) no tiene ninguna llave de Stellar. El rebalanceador que tenía un rol de rebalanceo en DeFindex está detenido y archivado junto con Tesorería.',
        testEn: 'The testnet agent holds its own test key to pay for demo calls.',
        testEs: 'El agente de testnet tiene su propia llave de prueba para pagar las llamadas de demostración.',
    },
    {
        node: 'Pre-sign policy hook',
        nodeEs: 'Hook de política antes de firmar',
        en: "Runs inside the buyer's client, before anything is signed. If the policy says no, or does not answer in time, nothing is signed. Its decision is tied to the hash of the exact payment being signed. Nirium never sees the buyer's key.",
        es: 'Corre en el cliente del comprador, antes de firmar nada. Si la política dice que no, o no responde a tiempo, no se firma nada. Su decisión queda atada al hash del pago exacto que se va a firmar. Nirium nunca ve la llave del comprador.',
        mainEn: 'Same on both networks.',
        mainEs: 'Igual en las dos redes.',
        testEn: 'Same on both networks.',
        testEs: 'Igual en las dos redes.',
    },
    {
        node: 'Audit Trail',
        en: "You send a SHA-256 hash, or a small record of up to 8 KB, and it is pinned to IPFS. You get back a CID, which is the hash of the content, so nobody, Nirium included, can change what it points to. An optional signature with your own Stellar key proves who declared it, and invalid signatures are rejected. It holds no funds. We can't guarantee anything is deleted from IPFS: send hashes, not personal data.",
        es: 'Mandas un hash SHA-256, o un registro chico de hasta 8 KB, y se fija en IPFS. Recibes un CID, que es el hash del contenido, así que nadie, ni Nirium, puede cambiar a qué apunta. Una firma opcional con tu propia llave de Stellar prueba quién lo declaró, y las firmas inválidas se rechazan. No toca fondos. No podemos garantizar que se borre de IPFS: manda hashes, no datos personales.',
        mainEn: 'Free and rate-limited during the beta.',
        mainEs: 'Gratis y con límite de uso durante la beta.',
        testEn: 'Free and rate-limited during the beta.',
        testEs: 'Gratis y con límite de uso durante la beta.',
    },
    {
        node: 'Reporting',
        en: 'Read-only. It summarizes what is already recorded (payments and receipts). It cannot sign or move anything.',
        es: 'Solo lectura. Resume lo que ya está registrado (pagos y recibos). No puede firmar ni mover nada.',
        mainEn: 'Public summary, no key needed.',
        mainEs: 'Resumen público, sin llave.',
        testEn: 'Public summary, no key needed.',
        testEs: 'Resumen público, sin llave.',
    },
];

export default function SecurityPage() {
    const { language } = useLanguage();
    const { network } = useNetwork();
    const isMain = network === 'mainnet';
    const lang = (en: string, es: string) =>
        language === 'es' ? es : en;

    return (
        <main className="min-h-screen bg-black text-white antialiased">
            {/* HERO */}
            <section className="relative pt-8 pb-16 sm:pt-8 sm:pb-20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(45,235,232,0.06),transparent_60%)]" />
                <div className="relative max-w-5xl mx-auto px-6">
                    <div className="flex justify-center mb-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-stellar-teal/20 bg-stellar-teal/5 text-stellar-teal text-xs font-mono">
                            <Key className="w-3 h-3" />
                            {lang('Who holds the keys', 'Quién controla las llaves')}
                        </div>
                    </div>

                    <h1 className="text-center text-4xl sm:text-6xl font-black leading-[1.05] tracking-tight">
                        {lang('100% non-custodial', '100% no custodial')}
                    </h1>
                    <p className="mt-6 text-center text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
                        {lang(
                            "Nirium never holds a key that can withdraw your funds, in any node. Below: who signs in each one, on the network you have selected, and then Audit Trail in detail.",
                            'Nirium nunca tiene una llave que pueda retirar tus fondos, en ningún nodo. Abajo: quién firma en cada uno, en la red que tienes elegida, y luego Audit Trail a detalle.')}
                    </p>
                </div>
            </section>

            {/* EVERY NODE (9-nov-2026): la página solo hablaba de Treasury. */}
            <section className="py-16 border-t border-white/5">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="flex justify-center mb-4">
                        <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border ${isMain ? 'border-emerald-400/30 text-emerald-400' : 'border-stellar-yellow/30 text-stellar-yellow'}`}>
                            {isMain ? lang('Showing mainnet · switch to TEST in the menu', 'Mostrando mainnet · cambia a TEST en el menú') : lang('Showing testnet · switch to MAIN in the menu', 'Mostrando testnet · cambia a MAIN en el menú')}
                        </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-center">
                        {lang('Who signs, node by node', 'Quién firma, nodo por nodo')}
                    </h2>
                    <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {NODE_ROWS.map((r) => (
                            <div key={r.node} className="p-5 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col">
                                <div className="text-xs font-mono uppercase tracking-widest text-stellar-teal mb-3">{language === 'es' && r.nodeEs ? r.nodeEs : r.node}</div>
                                <p className="text-sm text-white/70 leading-relaxed flex-1">{lang(r.en, r.es)}</p>
                                <p className="mt-4 pt-3 border-t border-white/5 text-xs text-white/60 leading-relaxed">
                                    <span className={`font-mono uppercase tracking-widest text-[10px] mr-2 ${isMain ? 'text-emerald-400' : 'text-stellar-yellow'}`}>{isMain ? 'Mainnet' : 'Testnet'}</span>
                                    {isMain ? lang(r.mainEn, r.mainEs) : lang(r.testEn, r.testEs)}
                                </p>
                            </div>
                        ))}
                    </div>
                    {/* 27-nov-2026: comprobado en Fly ese día: los dos markets no tienen ningún secreto y
                        el nodo de mainnet no guarda llaves de Solana ni de EVM. */}
                    <p className="mt-8 text-sm text-white/60 text-center max-w-3xl mx-auto leading-relaxed">
                        {lang(
                            'On Solana, Avalanche, Base and Arbitrum: whoever pays signs with their own wallet, and the Nirium node holds no key on those chains. The four x402 markets only receive payments, to an address whose key is not on the server.',
                            'En Solana, Avalanche, Base y Arbitrum: quien paga firma con su propia wallet, y el nodo de Nirium no tiene ninguna llave en esas redes. Los cuatro markets x402 solo reciben pagos, a una dirección cuya llave no está en el servidor.')}{' '}
                        <a href="/chains" className="text-stellar-teal hover:underline underline-offset-4">{lang('What works on each chain', 'Qué funciona en cada red')}</a>
                    </p>
                </div>
            </section>

            {/* AUDIT TRAIL (11-nov-2026) */}
            <section className="py-16 border-t border-white/5">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="flex justify-center mb-4">
                        <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border border-stellar-teal/30 text-stellar-teal">
                            {lang('Audit Trail · holds no funds', 'Audit Trail · no toca fondos')}
                        </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-center">
                        {lang('Audit Trail: what a receipt proves, and what it does not', 'Audit Trail: qué prueba un recibo y qué no')}
                    </h2>
                    <div className="mt-10 grid md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03]">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-3" />
                            <div className="font-bold mb-2">{lang('What it proves', 'Qué prueba')}</div>
                            <p className="text-sm text-white/60 leading-relaxed">
                                {lang(
                                    'That this exact content, or its hash, is stored under this CID, and nobody can change it without the CID changing. If it is signed, that the holder of that Stellar key declared it. Invalid signatures are rejected, never stored.',
                                    'Que este contenido exacto, o su hash, está guardado bajo este CID, y nadie puede cambiarlo sin que cambie el CID. Si está firmado, que quien tiene esa llave de Stellar lo declaró. Las firmas inválidas se rechazan, nunca se guardan.')}
                            </p>
                        </div>
                        <div className="p-6 rounded-xl border border-amber-500/20 bg-amber-500/[0.03]">
                            <AlertTriangle className="w-5 h-5 text-amber-400 mb-3" />
                            <div className="font-bold mb-2">{lang('What it does not prove', 'Qué no prueba')}</div>
                            <p className="text-sm text-white/60 leading-relaxed">
                                {lang(
                                    "That the content is true or complete. The time on the receipt is when Nirium's server recorded it, not a time on the Stellar ledger: today the record lives on IPFS. An unsigned receipt says nothing about who sent it.",
                                    'Que el contenido sea cierto o esté completo. La hora del recibo es cuando lo registró el servidor de Nirium, no una hora en el ledger de Stellar: hoy el registro vive en IPFS. Un recibo sin firma no dice nada de quién lo mandó.')}
                            </p>
                        </div>
                        <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03]">
                            <FileSearch className="w-5 h-5 text-emerald-400 mb-3" />
                            <div className="font-bold mb-2">{lang('Check it without trusting us', 'Compruébalo sin confiar en nosotros')}</div>
                            <p className="text-sm text-white/60 leading-relaxed">
                                {lang(
                                    'npx nirium-cli verify <cid> does it all on your machine, from the raw content: it recalculates the CID and the hash and checks the signature. nirium.xyz/verify recalculates the CID and the hash in your browser and checks the signature on our server. Add --require-signature to reject an unsigned receipt, or --evidence <file> to compare it with your own file. If there is nothing to check, the CLI says NOTHING VERIFIED instead of passing.',
                                    'npx nirium-cli verify <cid> lo hace todo en tu máquina, desde el contenido crudo: recalcula el CID y el hash y revisa la firma. nirium.xyz/verify recalcula el CID y el hash en tu navegador y revisa la firma en nuestro servidor. Agrega --require-signature para rechazar un recibo sin firma, o --evidence <archivo> para compararlo con tu propio archivo. Si no hay nada que comprobar, el CLI dice NOTHING VERIFIED en vez de aprobarlo.')}
                            </p>
                        </div>
                    </div>
                    <div className="mt-6 flex items-start gap-3 p-4 rounded-lg border border-amber-500/20 bg-amber-500/[0.03] max-w-3xl mx-auto">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-white/70">
                            {lang(
                                "Nirium can't guarantee that anything is deleted from IPFS: anyone with the CID may have kept a copy. So send a hash of your evidence, not personal data. The other way round, a file nobody pins can become unavailable: keep your own copy with nirium anchor --save receipt.json. (Corrected on 21 Nov 2026: this used to say what goes to IPFS can't be deleted, by us or anyone.)",
                                'Nirium no puede garantizar que algo se borre de IPFS: cualquiera con el CID puede haber guardado una copia. Por eso manda un hash de tu evidencia, no datos personales. Y al revés, un archivo que nadie fija puede dejar de estar disponible: guarda tu propia copia con nirium anchor --save recibo.json. (Corregido el 21 nov 2026: antes decía que lo que va a IPFS no se puede borrar, ni por nosotros ni por nadie.)')}
                        </p>
                    </div>
                    <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
                        <Link href="/verify" className="inline-flex items-center gap-1.5 text-xs text-stellar-teal hover:underline">
                            {lang('Verify a receipt', 'Verificar un recibo')} <ArrowRight className="w-3 h-3" />
                        </Link>
                        <a href={CLI_VERIFY_DOCS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-stellar-teal hover:underline">
                            {lang('How the CLI checks it', 'Cómo lo revisa el CLI')} <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </div>
            </section>

            {/* WHAT NIRIUM CANNOT DO */}
            <section className="py-16 border-t border-white/5">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center">
                        {lang('What Nirium CANNOT do', 'Lo que Nirium NO puede hacer')}
                    </h2>
                    <p className="mt-4 text-center text-white/60">
                        {lang(
                            'Not a legal disclaimer - what the contracts themselves allow.',
                            'No es un disclaimer legal - es lo que los propios contratos permiten.')}
                    </p>

                    <div className="mt-10 space-y-3">
                        {[
                            lang('Withdraw your funds, or send them to any address', 'Retirar tus fondos, o mandarlos a cualquier dirección'),
                            lang('Access your private keys', 'Acceder a tus llaves privadas'),
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3 p-4 rounded-lg border border-red-500/10 bg-red-500/[0.02]"
                            >
                                <Lock className="w-4 h-4 text-red-400/80 shrink-0" />
                                <span className="text-sm text-white/70">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SecurityDisclaimer />

            {/* CTA */}
            <section className="py-24 border-t border-white/5">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                        {lang('Your keys, your funds', 'Tus llaves, tus fondos')}
                    </h2>
                    <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                        {/* 30-nov-2026: Tesorería archivada; el CTA lleva a verificar un recibo. */}
                        <Link href="/verify">
                            <Button size="lg" variant="premium">
                                {lang('Verify a receipt', 'Verifica un recibo')}
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="/chains">
                            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5">
                                {lang('What works on each chain', 'Qué funciona en cada red')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
