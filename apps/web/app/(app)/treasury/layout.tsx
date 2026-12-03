import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/treasury",
    title: "Treasury and Payouts (discontinued)",
    description: "Treasury and Payouts were tested only with the team's own funds and discontinued on 30 Nov 2026.",
});

export default function TreasuryLayout({ children }: { children: React.ReactNode }) {
    return children;
}
