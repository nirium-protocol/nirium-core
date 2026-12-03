import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/analytics",
    title: "Reporting",
    description: "Payments, receipts and what you can download: public data from mainnet and testnet as CSV or JSON, with links to the transactions behind them.",
});

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
