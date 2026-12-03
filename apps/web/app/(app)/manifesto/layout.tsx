import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
    path: "/manifesto",
    title: "Manifesto",
    description: "Why money that moves because of a document needs a signed record of that document anyone can check.",
    noindex: true,
});

export default function ManifestoLayout({ children }: { children: React.ReactNode }) {
    return children;
}
