"use client";

import { ShieldCheck, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SecurityDisclaimer() {
    const { language } = useLanguage();
    const lang = (en: string, es: string) =>
        language === "es" ? es : en;

    return (
        <div className="w-full max-w-5xl mx-auto px-6 py-8">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="p-3 rounded-xl bg-stellar-teal/10 border border-stellar-teal/20 shrink-0">
                    <ShieldCheck className="w-6 h-6 text-stellar-teal" />
                </div>
                <div className="flex-1">
                    <h3 className="text-sm font-black uppercase tracking-widest text-white mb-2 flex items-center gap-2">
                        {lang("Security Status", "Estado de Seguridad")}
                    </h3>
                    <p className="text-white/50 text-xs leading-relaxed max-w-3xl">
                        {/* 21-nov-2026 (G4): "ya auditadas" iba sin fuente. */}
                        {lang(
                            "Non-custodial nodes (x402 charging, audit, reporting) run on mainnet without holding funds.",
                            "Los nodos no custodiales (cobro x402, auditoría, reportes) corren en mainnet sin custodiar fondos."
                        )}
                    </p>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-white/30 whitespace-nowrap">
                    <AlertCircle className="w-3 h-3" />
                    {lang("NO CUSTODY", "SIN CUSTODIA")}
                </div>
            </div>
        </div>
    );
}
