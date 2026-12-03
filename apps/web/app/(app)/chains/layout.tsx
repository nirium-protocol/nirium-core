import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/chains",
    title: "Chains",
    description: "What works on Stellar, Solana, Avalanche, Base and Arbitrum, feature by feature: receipts, verification, x402, the pre-sign policy, Reporting and the markets.",
});

export default function ChainsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
