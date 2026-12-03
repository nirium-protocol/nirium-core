// Numbers for /chains (27-nov-2026): per chain, the mainnet receipts the Nirium node anchored and
// the package's npm downloads of the last week. Chains other than Stellar; Stellar's numbers live in
// /stats. Each chain is read on its own and never added to another. Read from the same origin
// because the agent only allows CORS from nirium.xyz and npm's API is not in the page CSP.
export const maxDuration = 30;
export const dynamic = 'force-dynamic';

const AGENT = 'https://nirium-agent-mainnet.fly.dev/api/reporting/summary';
const NPM = 'https://api.npmjs.org/downloads/point/last-week';
// Base and Arbitrum (1-dic-2026): their libraries are not on npm yet, so no package is read.
const CHAINS = { solana: 'nirium-solana', avalanche: 'nirium-avalanche', base: null, arbitrum: null } as const;

// Mainnet payer keys the team itself uses for self-tests, per chain (one each on 27-nov-2026: the
// selftest payer, which also bought from the market). A payer beyond these is not a team key.
// Update when the team adds a mainnet payer key.
const TEAM_PAYERS = { solana: 1, avalanche: 1, base: 1, arbitrum: 1 } as const;

type Chain = keyof typeof CHAINS;

async function json(url: string, ttl: number): Promise<any | null> {
    try {
        // Same as /api/reporting-summary: no data cache (it went stale there); the CDN keeps the
        // response for s-maxage below. `ttl` is kept in the signature for the call sites.
        void ttl;
        const r = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
        return r.ok ? await r.json() : null;
    } catch {
        return null;
    }
}

async function one(chain: Chain) {
    const [rep, npm] = await Promise.all([
        json(`${AGENT}?chain=${chain}&network=mainnet`, 600),
        CHAINS[chain] ? json(`${NPM}/${CHAINS[chain]}`, 3600) : Promise.resolve(null),
    ]);
    const r = rep?.receipts;
    return {
        package: CHAINS[chain],
        reporting: r ? {
            receipts: Number(r.receipts) || 0,
            distinctPayers: Number(r.distinctPayers) || 0,
            usdc: String(r.usdc?.total ?? '0'),
            lastAnchoredAt: r.lastAnchoredAt ?? null,
        } : null,
        teamPayers: TEAM_PAYERS[chain],
        // npm answers {error} for a package with no download data yet (the API runs a day or two behind).
        npm: typeof npm?.downloads === 'number' ? { downloads: npm.downloads, start: npm.start, end: npm.end } : null,
        sources: { reporting: `${AGENT}?chain=${chain}&network=mainnet`, npm: CHAINS[chain] ? `${NPM}/${CHAINS[chain]}` : null },
    };
}

export async function GET() {
    const [solana, avalanche, base, arbitrum] = await Promise.all([one('solana'), one('avalanche'), one('base'), one('arbitrum')]);
    return Response.json(
        { solana, avalanche, base, arbitrum, generatedAt: new Date().toISOString() },
        { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600' } },
    );
}
