// Contenido de la tarjeta de preview (og:image / twitter:image) de cada ruta
// pública. Cada texto sale de lo que la propia página dice hoy: si la página no
// lo respalda, no va aquí. El diseño vive en lib/og/render.tsx y la imagen la
// sirve app/og/[...slug]/route.tsx; pageMetadata() la enlaza sola por path.

export type OgAccent = "teal" | "yellow" | "emerald" | "sky" | "violet" | "amber";

export type OgSection =
    | {
          kind: "section";
          kicker: string;
          headline: string;
          support?: string;
          chips?: string[];
          accent: OgAccent;
          alt: string;
      }
    | { kind: "legal"; document: string; alt: string };

const legal = (document: string): OgSection => ({ kind: "legal", document, alt: `Nirium - ${document}` });

export const OG_SECTIONS: Record<string, OgSection> = {
    // Tarjeta general del sitio: la usa la home y cualquier ruta sin tarjeta
    // propia (ver DEFAULT_OG_IMAGE en lib/pageMetadata.ts). "/home" no es una
    // página; solo existe para servir /og/home. Texto tomado del hero de la home.
    "/home": {
        kind: "section",
        kicker: "Audit Trail · Reporting · x402",
        headline: "Money moves because of a document that can change.",
        support: "Nirium records that document, signed, so anyone can check which version the money moved on.",
        chips: ["Non-custodial", "Stellar · Solana · Avalanche · Base · Arbitrum"],
        accent: "yellow",
        alt: "Nirium - money moves because of a document that can change. Live on Stellar mainnet, first versions on Solana, Avalanche, Base and Arbitrum",
    },
    "/verify": {
        kind: "section",
        kicker: "Audit Trail",
        headline: "Verify any receipt yourself.",
        support: "Paste a CID. No account.",
        chips: ["Proves the receipt hasn't changed", "Not that its contents are true"],
        accent: "emerald",
        alt: "Verify any Nirium Audit Trail receipt yourself",
    },
    "/ecosystem": {
        kind: "section",
        kicker: "Ecosystem",
        headline: "Built with Nirium",
        support: "Who integrates with Nirium, and on which network.",
        chips: ["Pollar · testnet", "AgentLedger · testnet", "TIA · mainnet"],
        accent: "violet",
        alt: "Built with Nirium: Pollar and AgentLedger on testnet, TIA on mainnet",
    },
    "/chains": {
        kind: "section",
        kicker: "Chains",
        headline: "One Nirium, five chains",
        support: "What works on Stellar, Solana, Avalanche, Base and Arbitrum, feature by feature.",
        chips: ["Stellar", "Solana", "Avalanche", "Base", "Arbitrum"],
        accent: "teal",
        alt: "One Nirium, five chains: what works on Stellar, Solana, Avalanche, Base and Arbitrum",
    },
    "/pricing": {
        kind: "section",
        kicker: "Pricing",
        headline: "No surprises. No fine print.",
        support: "Start free. On mainnet, pay per request in USDC, on-chain.",
        chips: ["No card", "Free tier: 10 requests/min"],
        accent: "yellow",
        alt: "Nirium pricing: start free, pay per request in USDC on mainnet, no card",
    },
    "/developers": {
        kind: "section",
        kicker: "Developers",
        headline: "Build on Nirium",
        support: "TypeScript and Python packages, a REST API and an MCP server. Also on Solana and Avalanche.",
        chips: ["x402 per-request payments", "npm · PyPI"],
        accent: "teal",
        alt: "Build on Nirium: TypeScript and Python packages, REST API, MCP server",
    },
    "/docs": {
        kind: "section",
        kicker: "Documentation",
        headline: "Verifiable receipts for Stellar payments",
        support: "Audit Trail receipts, Reporting, x402 sellers and the pre-sign policy hook.",
        chips: ["Non-custodial", "Verify it yourself"],
        accent: "sky",
        alt: "Nirium documentation: verifiable receipts for Stellar payments",
    },
    "/how-to-use": {
        kind: "section",
        kicker: "How to use",
        headline: "Getting started with Nirium.",
        support: "An API key, x402 payments and Audit Trail receipts.",
        accent: "sky",
        alt: "How to use Nirium, step by step",
    },
    "/build": {
        kind: "section",
        kicker: "What you can build",
        headline: "Six product ideas to prototype on Nirium.",
        support: "Most primitives run on Stellar testnet today.",
        chips: ["Audit Trail · x402 · Reporting"],
        accent: "yellow",
        alt: "Six product ideas you can prototype on Nirium",
    },
    "/keys": {
        kind: "section",
        kicker: "API Keys",
        headline: "One API key for testnet and mainnet.",
        support: "Free, tied to your wallet and proven by signature. Or sign in with email or Google.",
        accent: "teal",
        alt: "Issue a free Nirium API key tied to your wallet",
    },
    "/agents": {
        kind: "section",
        kicker: "How it works",
        headline: "What each node does, and what it may sign.",
        support: "And on which network it runs.",
        accent: "teal",
        alt: "How Nirium works: each node, what it may sign and its network",
    },
    "/analytics": {
        kind: "section",
        kicker: "Reporting",
        headline: "Payments and receipts, read live.",
        support: "Download them as CSV or JSON from public endpoints.",
        accent: "sky",
        alt: "Nirium Reporting: payments and receipts, read live from public endpoints",
    },
    "/dashboard": {
        kind: "section",
        kicker: "Dashboard",
        headline: "Node activity, receipts and settlements.",
        support: "Audit Trail, Reporting and x402, read live.",
        accent: "teal",
        alt: "Nirium dashboard: node activity, receipts and settlements on testnet and mainnet",
    },
    "/stats": {
        kind: "section",
        kicker: "Usage stats",
        headline: "Usage. Not claims.",
        support: "Read from Horizon, npm, PyPI and GitHub when you load the page.",
        chips: ["Each number links to its query"],
        accent: "emerald",
        alt: "Nirium usage stats, read live from third-party sources",
    },
    "/treasury": {
        kind: "section",
        kicker: "Treasury",
        headline: "Treasury and Payouts: discontinued",
        support: "Tested only with the team's own funds; discontinued on 30 Nov 2026.",
        chips: ["Discontinued"],
        accent: "amber",
        alt: "Nirium Treasury Node",
    },
    "/treasury/vault": {
        kind: "section",
        kicker: "Treasury",
        headline: "Discontinued.",
        support: "Tested only with the team's own funds; discontinued on 30 Nov 2026.",
        chips: ["Discontinued"],
        accent: "amber",
        alt: "Nirium Treasury (discontinued)",
    },
    "/security": {
        kind: "section",
        kicker: "Security",
        headline: "Who holds the keys.",
        support: "Who signs in each node, and what Nirium can never do.",
        accent: "emerald",
        alt: "Nirium security: who holds the keys",
    },
    "/compliance": {
        kind: "section",
        kicker: "Audit Trail",
        headline: "Hashed, anchored on IPFS, exported as JSON.",
        support: "Records you choose to anchor, so anyone can check them.",
        chips: ["SHA-256", "IPFS", "Opt-in per call"],
        accent: "emerald",
        alt: "Nirium Audit Trail: hashed, anchored on IPFS, exported as JSON",
    },
    "/pollar-adapter-documentation": {
        kind: "section",
        kicker: "Integration notes",
        headline: "Nirium × Pollar",
        support: "How nirium-pollar-adapter lets a Pollar social-login wallet pay over x402.",
        chips: ["nirium-pollar-adapter"],
        accent: "violet",
        alt: "Nirium and Pollar integration notes",
    },
    "/branding-nirium": {
        kind: "section",
        kicker: "Brand assets",
        headline: "Nirium brand assets pack",
        support: "SVG and PNG at every resolution, plus the full ZIP.",
        accent: "yellow",
        alt: "Nirium brand assets pack",
    },
    "/branding-nirium-play": {
        kind: "section",
        kicker: "Brand assets",
        headline: "Nirium Play logo pack",
        support: "The Nirium mark for the Play sub-brand, in SVG and PNG.",
        accent: "violet",
        alt: "Nirium Play logo pack",
    },
    "/blog": {
        kind: "section",
        kicker: "Blog",
        headline: "Field notes",
        support: "Building Nirium on Stellar: engineering, events and results you can verify.",
        accent: "teal",
        alt: "Nirium blog: field notes",
    },
    "/blog/bbva-open-deal-room": {
        kind: "section",
        kicker: "Blog · May 21, 2026",
        headline: "Nirium at The Open Deal Room by Stellar",
        support: "One of six Stellar startups at La Arena, BBVA Tower CDMX.",
        accent: "sky",
        alt: "Nirium at The Open Deal Room by Stellar",
    },
    "/terms": legal("Terms of Service"),
    "/privacy": legal("Privacy Policy"),
    "/disclaimers": legal("Legal Disclaimers"),
    "/risk-disclosure": legal("Risk Disclosure"),
    "/coc": legal("Code of Conduct"),
};

// URL de la imagen de una ruta, o undefined si la ruta no tiene tarjeta propia.
// El ?v= cambia la URL cuando cambia el diseño, para que Discord/X no sirvan la
// tarjeta vieja desde su caché.
export const OG_VERSION = "3";
export function ogImageUrl(path: string): string | undefined {
    return OG_SECTIONS[path] ? `/og${path}?v=${OG_VERSION}` : undefined;
}
