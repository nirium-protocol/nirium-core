/** /treasury - 30-nov-2026 (decidido por Giovanny): Tesorería y Payouts se descontinuaron.
 *  Solo se probaron con fondos del equipo (Payouts nunca corrió en mainnet), así que esta
 *  página no habla de "tu bóveda" ni de retiros: lo dice una vez y manda a lo que sí existe.
 *  /treasury/vault sigue accesible por URL para cerrar las bóvedas de prueba, sin links. **/
'use client';

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TreasuryDiscontinuedPage() {
    const { language } = useLanguage();
    const lang = (en: string, es: string) => (language === "es" ? es : en);

    return (
        <main className="min-h-screen bg-black text-white antialiased">
            <div className="max-w-2xl mx-auto px-6 py-16 space-y-6">
                <h1 className="text-3xl font-black tracking-tight">
                    {lang("Treasury and Payouts were discontinued", "Tesorería y Payouts se descontinuaron")}
                </h1>
                <p className="text-white/65 leading-relaxed">
                    {lang(
                        "They were tested only with the team's own funds and were discontinued on 30 Nov 2026, so Nirium can focus on receipts that tie a payment to the document behind it.",
                        "Solo se probaron con fondos del propio equipo y se descontinuaron el 30-nov-2026, para que Nirium se enfoque en recibos que ligan un pago con el documento que lo respalda.")}
                </p>
                <Link href="/verify" className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-white/15 text-sm font-bold text-white/80 hover:bg-white/5">
                    {lang("Verify a receipt", "Verifica un recibo")} <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </main>
    );
}
