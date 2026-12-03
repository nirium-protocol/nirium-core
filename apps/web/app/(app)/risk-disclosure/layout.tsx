import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/risk-disclosure",
    title: "Risk Disclosure",
    description: "The technical and operational risks of using Nirium: the pre-sign policy, smart contracts and the networks it runs on.",
});

export default function RiskDisclosureLayout({ children }: { children: React.ReactNode }) {
    return children;
}
