# nirium-web

The source of [nirium.xyz](https://nirium.xyz), in Next.js 15 and React 19.

This copy is from 2 Dec 2026. The live site was redesigned later that month, so its pages look different.

## Run it

From the root of the repository, with Node.js 22.12 or newer and pnpm 9:

```bash
pnpm install
pnpm --filter nirium-web dev      # http://localhost:3000
```

It starts with no configuration and reads from the hosted testnet API. Only the API keys page expects an API on your machine: to use the hosted one there too, set `NEXT_PUBLIC_API_URL`.

## Configuration

All optional. Put them in `apps/web/.env.local`:

| Variable | What it changes |
|---|---|
| `NEXT_PUBLIC_AGENT_API_URL` | The API it reads from. By default, `https://nirium-agent.fly.dev` |
| `NEXT_PUBLIC_API_URL` | The API of the keys page. In development, `http://localhost:3001` by default |
| `NEXT_PUBLIC_HORIZON_URL` | The Horizon server |
| `NEXT_PUBLIC_SOROBAN_RPC_URL` | The Soroban RPC server |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | A database for the activity feed. Without them the feed is empty |
| `NEXT_PUBLIC_POLLAR_PUBLISHABLE_KEY` | Email and Google login, through Pollar |

Variables that start with `NEXT_PUBLIC_` reach the browser. Never put a secret key in one.

## Layout

| Folder | What it holds |
|---|---|
| `app/` | Pages and API routes |
| `components/` | Interface components |
| `dictionaries/` | Text in English and Spanish |
| `lib/` | Receipt checks, Stellar helpers and shared code |
| `public/` | Images, legal documents and `.well-known` files |
