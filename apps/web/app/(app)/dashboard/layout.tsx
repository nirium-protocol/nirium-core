import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/dashboard",
    title: "Dashboard",
    description: "The Nirium dashboard: activity per node, Audit Trail receipts (anchored on IPFS) and x402 settlements.",
});

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return children;
}
