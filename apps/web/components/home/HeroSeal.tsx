"use client";

import { useEffect, useRef, useState } from "react";

export type SealLabels = {
    aria: string;
    illustrative: string;
    signed: string;
    hashed: string;
    anchored: string;
    docs: [DocLabels, DocLabels, DocLabels];
};
type DocLabels = { title: string; sub: string; pill: string; chain1: string; chain2: string };

/**
 * "The seal": the Nirium N is one stroke through three dots. Here the stroke joins a document to its
 * receipt. A document appears (a delivery, a quote, a policy decision); the N is drawn leg by leg and
 * each dot lights as a step of the receipt: signed by whoever declares it, content hashed, anchored by
 * CID. Then the receipt pill and what the chain shows. The third case is a payment the payer's policy
 * refused: there is no transaction, and the receipt is the only record of the attempt.
 *
 * Pure SVG + CSS keyframes on transform and opacity, after the hero recipe on kumply.xyz. It is an
 * illustration, not data: short example values, no counters, and an "illustrative example" note.
 * Starts after window load, pauses off screen or when the tab is hidden; with prefers-reduced-motion
 * it shows the first case sealed, still.
 */
export default function HeroSeal({ labels }: { labels: SealLabels }) {
    const ref = useRef<HTMLDivElement>(null);
    const [loaded, setLoaded] = useState(false);
    const [visible, setVisible] = useState(true);
    const [tabVisible, setTabVisible] = useState(true);

    useEffect(() => {
        if (document.readyState === "complete") setLoaded(true);
        else {
            const on = () => setLoaded(true);
            window.addEventListener("load", on, { once: true });
            return () => window.removeEventListener("load", on);
        }
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
        io.observe(el);
        const onVis = () => setTabVisible(document.visibilityState === "visible");
        document.addEventListener("visibilitychange", onVis);
        return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
    }, []);

    const running = loaded && visible && tabVisible;

    return (
        <div ref={ref} className={`ns ${running ? "" : "ns--paused"}`}>
            <svg viewBox="0 0 400 430" role="img" aria-label={labels.aria} className="ns__svg">
                <defs>
                    <linearGradient id="nsGold" x1="130" y1="120" x2="270" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#F5D57A" />
                        <stop offset="0.5" stopColor="#D4AF37" />
                        <stop offset="1" stopColor="#8B6F2E" />
                    </linearGradient>
                </defs>

                {/* the document, one per case */}
                {labels.docs.map((d, i) => (
                    <g key={i} className={`ns-doc ns-d${i + 1}`}>
                        <rect x="78" y="14" width="244" height="76" rx="12" className="ns-card" />
                        <path d="M96 30 h18 l8 8 v26 h-26 z" className="ns-ink-stroke" fill="none" strokeWidth="2.5" strokeLinejoin="round" />
                        <path d="M114 30 v8 h8" className="ns-ink-stroke" fill="none" strokeWidth="2.5" strokeLinejoin="round" />
                        <text x="136" y="46" className="ns-doc-title">{d.title}</text>
                        <text x="136" y="66" className="ns-mono">{d.sub}</text>
                    </g>
                ))}
                <line x1="200" y1="90" x2="200" y2="112" className="ns-ink-stroke ns-link" strokeWidth="2" strokeDasharray="3 4" />

                {/* the N, drawn leg by leg: left leg up, diagonal, right leg up */}
                <g fill="none" stroke="url(#nsGold)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
                    <path className="ns-leg ns-leg1" d="M140 290 L140 130" />
                    <path className="ns-leg ns-leg2" d="M140 130 L260 290" />
                    <path className="ns-leg ns-leg3" d="M260 290 L260 130" />
                </g>
                <path className="ns-ghost" d="M140 290 L140 130 L260 290 L260 130" fill="none" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />

                {/* the three dots of the logo, each a step of the receipt */}
                <g className="ns-dot ns-dot1"><circle cx="140" cy="130" r="9" className="ns-hole" /><circle cx="140" cy="130" r="16" className="ns-ring" /></g>
                <g className="ns-dot ns-dot2"><circle cx="200" cy="210" r="9" className="ns-hole" /><circle cx="200" cy="210" r="16" className="ns-ring" /></g>
                <g className="ns-dot ns-dot3"><circle cx="260" cy="290" r="9" className="ns-hole" /><circle cx="260" cy="290" r="16" className="ns-ring" /></g>
                <text x="118" y="135" className="ns-step ns-step1" textAnchor="end">{labels.signed}</text>
                <text x="226" y="214" className="ns-step ns-step2">{labels.hashed}</text>
                <text x="282" y="295" className="ns-step ns-step3">{labels.anchored}</text>

                {/* the receipt, one per case */}
                {labels.docs.map((d, i) => (
                    <g key={i} className={`ns-pill ns-p${i + 1}`}>
                        <rect x="40" y="318" width="320" height="38" rx="19" className="ns-pill-bg" />
                        <circle cx="64" cy="337" r="10" className="ns-ok" />
                        <path d="M59 337 l3.5 3.5 l6.5 -7" fill="none" stroke="#050505" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <text x="82" y="342" className="ns-pill-text">{d.pill}</text>
                    </g>
                ))}

                {/* what the chain shows, one per case */}
                {labels.docs.map((d, i) => (
                    <g key={i} className={`ns-chain ns-k${i + 1}`}>
                        <line x1="200" y1="356" x2="200" y2="370" className="ns-ink-stroke" strokeWidth="2" strokeDasharray="3 3" />
                        <rect x="66" y="370" width="268" height="50" rx="9" className="ns-block" />
                        <text x="82" y="390" className="ns-code">{d.chain1}</text>
                        <text x="82" y="409" className="ns-code">{d.chain2}</text>
                    </g>
                ))}
            </svg>
            <p className="ns__note">{labels.illustrative}</p>

            <style dangerouslySetInnerHTML={{ __html: SEAL_CSS }} />
        </div>
    );
}

const SEAL_CSS = `
.ns { --ns-ink: #e5e5e5; position: relative; width: 100%; margin: 0 auto; }
.ns::before { content: ""; position: absolute; inset: -6% -10% 8%; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(212, 175, 55, 0.09), transparent); }
.ns__svg { position: relative; display: block; width: 100%; height: auto; overflow: visible; }
.ns__note { margin: 0.25rem 0 0; text-align: center; font-size: 10px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.4); }
.ns-ink-stroke { stroke: var(--ns-ink); }
.ns-card { fill: #121212; stroke: rgba(255,255,255,0.12); stroke-width: 1; }
.ns-doc-title { font-size: 14px; font-weight: 800; fill: #ffffff; }
.ns-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; fill: rgba(255,255,255,0.55); }
.ns-link { opacity: 0.5; }
.ns-ghost { stroke: rgba(212, 175, 55, 0.08); }
.ns-leg { transform-box: fill-box; }
.ns-leg1 { transform-origin: 50% 100%; }
.ns-leg2 { transform-origin: 0% 0%; }
.ns-leg3 { transform-origin: 50% 100%; }
.ns-hole { fill: #0A0A0C; }
.ns-ring { fill: none; stroke: #D4AF37; stroke-width: 2; opacity: 0; }
.ns-dot { transform-box: fill-box; transform-origin: center; }
.ns-step { font-size: 13px; font-weight: 800; letter-spacing: 0.04em; fill: #D4AF37; }
.ns-pill-bg { fill: #121212; stroke: rgba(212,175,55,0.35); stroke-width: 1; }
.ns-ok { fill: #34d399; }
.ns-pill-text { font-size: 14px; font-weight: 700; fill: #ffffff; }
.ns-pill, .ns-chain, .ns-doc { transform-box: fill-box; transform-origin: center; }
.ns-block { fill: #0d0d0f; stroke: rgba(255,255,255,0.12); stroke-width: 1; }
.ns-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; fill: rgba(255,255,255,0.7); }

/* Static state (also what reduced motion shows): the first case, sealed. */
.ns-d2, .ns-d3, .ns-p2, .ns-p3, .ns-k2, .ns-k3 { opacity: 0; }
.ns-ring { opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  .ns-ring { opacity: 0; }
  .ns-leg1 { animation: nsLeg1 6s cubic-bezier(0.2,0.8,0.2,1) infinite; }
  .ns-leg2 { animation: nsLeg2 6s cubic-bezier(0.2,0.8,0.2,1) infinite; }
  .ns-leg3 { animation: nsLeg3 6s cubic-bezier(0.2,0.8,0.2,1) infinite; }
  .ns-dot1 { animation: nsDot1 6s ease infinite; }
  .ns-dot2 { animation: nsDot2 6s ease infinite; }
  .ns-dot3 { animation: nsDot3 6s ease infinite; }
  .ns-dot1 .ns-ring { animation: nsRing1 6s ease infinite; }
  .ns-dot2 .ns-ring { animation: nsRing2 6s ease infinite; }
  .ns-dot3 .ns-ring { animation: nsRing3 6s ease infinite; }
  .ns-step1 { animation: nsStep1 6s ease infinite; }
  .ns-step2 { animation: nsStep2 6s ease infinite; }
  .ns-step3 { animation: nsStep3 6s ease infinite; }
  .ns-doc { animation: nsDoc 18s ease infinite both; }
  .ns-pill { animation: nsPill 18s cubic-bezier(0.2,0.8,0.2,1) infinite both; }
  .ns-chain { animation: nsChain 18s ease infinite both; }
  .ns-d2, .ns-p2, .ns-k2 { animation-delay: 6s; }
  .ns-d3, .ns-p3, .ns-k3 { animation-delay: 12s; }
  .ns--paused * { animation-play-state: paused !important; }
}

/* 6 s clock: legs grow in turn, each dot lights when its leg reaches it, all fade before the next case. */
@keyframes nsLeg1 { 0%, 8% { opacity: 0; transform: scaleY(0.2); } 18%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes nsLeg2 { 0%, 18% { opacity: 0; transform: scale(0.2); } 30%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes nsLeg3 { 0%, 34% { opacity: 0; transform: scaleY(0.2); } 44%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes nsDot1 { 0%, 16% { transform: scale(1); } 20% { transform: scale(1.35); } 24%, 100% { transform: scale(1); } }
@keyframes nsDot2 { 0%, 26% { transform: scale(1); } 30% { transform: scale(1.35); } 34%, 100% { transform: scale(1); } }
@keyframes nsDot3 { 0%, 36% { transform: scale(1); } 40% { transform: scale(1.35); } 44%, 100% { transform: scale(1); } }
@keyframes nsRing1 { 0%, 17% { opacity: 0; } 21%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
@keyframes nsRing2 { 0%, 27% { opacity: 0; } 31%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
@keyframes nsRing3 { 0%, 37% { opacity: 0; } 41%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
@keyframes nsStep1 { 0%, 18% { opacity: 0; transform: translateX(6px); } 24%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes nsStep2 { 0%, 28% { opacity: 0; transform: translateX(-6px); } 34%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes nsStep3 { 0%, 38% { opacity: 0; transform: translateX(-6px); } 44%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }

/* 18 s clock: each case owns one third. Document first, then the receipt, then the chain. */
@keyframes nsDoc { 0% { opacity: 0; transform: translateY(-8px); } 3%, 30% { opacity: 1; transform: none; } 32.5%, 100% { opacity: 0; transform: none; } }
@keyframes nsPill { 0%, 16% { opacity: 0; transform: translateY(6px); } 18.5%, 29.5% { opacity: 1; transform: none; } 32%, 100% { opacity: 0; transform: none; } }
@keyframes nsChain { 0%, 21% { opacity: 0; transform: translateY(-6px); } 23.5%, 29.5% { opacity: 1; transform: none; } 32%, 100% { opacity: 0; transform: none; } }
`;
