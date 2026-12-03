import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/payouts",
    title: "Payouts (discontinued)",
    description: "Payouts was tested only with the team's own funds and discontinued on 30 Nov 2026.",
});

export default function PayoutsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
