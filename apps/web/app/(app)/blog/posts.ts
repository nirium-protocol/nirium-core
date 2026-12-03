// Blog post registry - ordering + non-translatable metadata only.
// Translatable text (title, excerpt, tag, body) lives in dictionaries under
// `blog.posts.<slug>` so it switches with the language selector.
// To publish: add an entry here + the matching `blog.posts.<slug>` block in
// en/es.json + a page under app/(app)/blog/<slug>/page.tsx.

export interface BlogPostMeta {
    slug: string;
    date: string;        // ISO date - formatted per-locale at render time
    readMinutes: number;
    /** Entries that live outside /blog/<slug> (21-nov-2026, NAV2: the workshop recap). */
    href?: string;
    /** Kept for its own page (reachable by URL) but left out of the blog list and the sitemap. */
    hidden?: boolean;
}

export const posts: BlogPostMeta[] = [
    {
        slug: "workshop-audit-trail-recap",
        date: "2026-10-30",
        readMinutes: 6,
        href: "/workshop-audit-trail-recap",
    },
    {
        slug: "audit-trail-verify-it-yourself",
        date: "2026-10-13",
        readMinutes: 5,
    },
    {
        slug: "x402-outage-verify-it-yourself",
        date: "2026-09-14",
        readMinutes: 6,
    },
    {
        slug: "bbva-open-deal-room",
        date: "2026-05-21",
        readMinutes: 4,
    },
];
