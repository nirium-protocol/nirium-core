import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/treasury/vault",
    title: "Treasury (discontinued)",
    description: "Treasury was tested only with the team's own funds and discontinued on 30 Nov 2026.",
});

export default function TreasuryVaultLayout({ children }: { children: React.ReactNode }) {
    return children;
}
