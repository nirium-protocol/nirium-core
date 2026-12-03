"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, AlertTriangle } from "lucide-react";

type Variant = "banner" | "footer" | "inline";
type Locale = "en" | "es";

interface LegalDisclaimerProps {
  variant: Variant;
  locale?: Locale;
  className?: string;
}

const SHORT: Record<Locale, string> = {
  en: "Nirium is software-only B2B infrastructure on Stellar (mainnet and testnet), with first versions on Solana, Avalanche, Base and Arbitrum. It is software, not a consumer financial product or investment advice, and it never holds your funds. Use at your own risk.",
  es: "Nirium es infraestructura de software B2B en Stellar (mainnet y testnet), con primeras versiones en Solana, Avalanche, Base y Arbitrum. Es software, no un producto financiero para consumidores ni asesoría de inversión, y nunca custodia tus fondos. Úsalo bajo tu propio riesgo.",
};

const FULL: Record<Locale, string> = {
  en: "Nirium is software-only B2B infrastructure. It is software, not a consumer financial product, and not investment advice. Nirium never holds or custodies funds. Charging for Nirium's own x402 endpoints (an independent facilitator settles each payment), audit anchoring and reporting run on Stellar mainnet, with first versions on Solana, Avalanche, Base and Arbitrum. Treasury and Payouts, tested only with the team's own funds, were discontinued on 30 Nov 2026. Reference data Nirium returns, such as network fees, is information, not advice or a promise of return. MPP Charge is experimental: verified on testnet, not tested on mainnet. Crypto assets are volatile. Payments are settled by independent facilitators, not by Nirium.",
  es: "Nirium es infraestructura de software B2B: solo software. Es software, no un producto financiero para consumidores, ni asesoría de inversión. Nirium nunca custodia fondos. El cobro de los endpoints x402 propios de Nirium (la liquidación la hace un facilitador independiente), el anclaje de auditoría y los reportes corren en Stellar mainnet, con primeras versiones en Solana, Avalanche, Base y Arbitrum. Tesorería y Payouts, probados solo con fondos del propio equipo, se descontinuaron el 30-nov-2026. Los datos de referencia que devuelve Nirium, como las comisiones de red, son información, no asesoría ni promesa de ganancia. MPP Charge es experimental: verificado en testnet, sin probar en mainnet. Los criptoactivos son volátiles. Los pagos los liquidan facilitadores independientes, no Nirium.",
};

const COC_URL = "https://stellar.org/foundation/code-of-conduct";
const STORAGE_KEY = "nirium-disclaimer-dismissed";

export default function LegalDisclaimer({
  variant,
  locale = "en",
  className = "",
}: LegalDisclaimerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (variant === "banner") {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      setVisible(!dismissed);
    }
  }, [variant]);

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  if (variant === "banner") {
    if (!visible) return null;
    return (
      <div
        role="alert"
        className={`disclaimer-banner relative w-full bg-black backdrop-blur-md border-b border-red-500/20 text-white px-4 py-3 sm:py-2.5 shadow-lg transition-all duration-300 ${className}`}
      >
        <div className="max-w-5xl mx-auto flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
          <p className="text-[11px] sm:text-xs leading-relaxed flex-1 text-white font-medium">
            {SHORT[locale]}{" "}
            <Link
              href="/disclaimers"
              className="underline underline-offset-2 text-red-500 hover:text-red-400 transition-colors font-bold"
            >
              {locale === "es" ? "Leer aviso completo" : "Read full disclaimer"}
            </Link>
            {" · "}
            <a
              href={COC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-red-500 hover:text-red-400 transition-colors"
            >
              {locale === "es" ? "Seguimos el Código de Conducta de Stellar ↗" : "We follow the Stellar Code of Conduct ↗"}
            </a>
          </p>
          <button
            onClick={dismiss}
            aria-label={locale === "es" ? "Cerrar aviso" : "Dismiss disclaimer"}
            className="shrink-0 p-1 rounded hover:bg-white/10 text-red-500 hover:text-red-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    // Short pointer, not a third independently-written full text - the only
    // full version lives on /disclaimers (which itself renders FULL via the
    // "inline" variant below). Duplicating FULL here risked the footer and
    // /disclaimers drifting apart in wording over time.
    return (
      <p
        className={`text-[10px] leading-relaxed text-zinc-500 font-mono italic ${className}`}
      >
        {SHORT[locale]}{" "}
        <Link
          href="/disclaimers"
          className="underline underline-offset-2 text-zinc-400 hover:text-zinc-300 transition-colors font-bold not-italic"
        >
          {locale === "es" ? "Ver aviso legal completo →" : "Read full legal notice →"}
        </Link>
        {" · "}
        <a
          href={COC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-zinc-300 transition-colors"
        >
          {locale === "es" ? "Seguimos el Código de Conducta de Stellar ↗" : "We follow the Stellar Code of Conduct ↗"}
        </a>
      </p>
    );
  }

  // inline - full block for /disclaimers page
  return (
    <div
      className={`rounded-2xl border border-stellar-teal/15 bg-black/40 backdrop-blur-sm p-6 ${className}`}
    >
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-stellar-teal shrink-0" />
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stellar-teal">
          {locale === "es" ? "Aviso Legal Obligatorio" : "Mandatory Legal Disclaimer"}
        </span>
      </div>
      <p className="text-sm text-zinc-300 leading-relaxed mb-4">
        {FULL[locale]}
      </p>
      <a
        href={COC_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs text-stellar-teal hover:text-stellar-teal/80 underline underline-offset-2 transition-colors"
      >
        {locale === "es" ? "Seguimos el Código de Conducta de Stellar ↗" : "We follow the Stellar Code of Conduct ↗"}
      </a>
    </div>
  );
}
