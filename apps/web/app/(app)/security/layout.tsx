import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/security",
    title: "Security",
    description: "How Nirium stays non-custodial: who holds the keys in each node, and what Nirium can and cannot sign.",
});

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
    return children;
}
