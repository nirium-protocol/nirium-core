'use client';

/** /dashboard - 30-nov-2026: Tesorería y Payouts archivados. Antes esta página era casi
 *  entera herramientas de NiriumVault (crear, fondear, delegar al agente) y su feed; eso
 *  salió con el archivo. Quedan la actividad por nodo y los recibos y cobros. **/

import { SectionBrandLogo } from "@/components/ui/SectionBrandLogo";
import { ComplianceBanner } from "@/components/ui/ComplianceBanner";
import AuditTrailViewer from "@/components/dashboard/AuditTrailViewer";
import NodeActivity from "@/components/analytics/NodeActivity";
import ReceiptsSettlements from "@/components/analytics/ReceiptsSettlements";
import { useLanguage } from "@/context/LanguageContext";
import { useNetwork } from "@/context/NetworkContext";

export default function Dashboard() {
    const { t, language } = useLanguage();
    const { network: uiNet } = useNetwork();

    return (
        <main className="min-h-screen">
            <div className="min-h-screen bg-nirium-obsidian pt-8 pb-12 px-4 md:px-8 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10 px-2 lg:px-0 relative z-10">
                    <SectionBrandLogo size="w-24 sm:w-32 md:w-40" className="!justify-start mb-0" />
                    <div className="flex flex-col">
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic" style={{ fontFamily: 'Orbitron, sans-serif' }}>{t.dashboard.title}</h1>
                        <div className="flex items-center gap-3">
                            <div className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded text-[8px] font-black text-amber-500 uppercase tracking-widest">{uiNet === 'mainnet' ? 'STELLAR MAINNET' : 'STELLAR TESTNET'} · {t.dashboard.version_live}</div>
                        </div>
                    </div>
                </div>

                <ComplianceBanner />

                <div className="max-w-[1600px] mx-auto px-4 md:px-8 mt-8 relative z-10">
                    <NodeActivity language={language} breakdownBelow />
                    <ReceiptsSettlements language={language}>
                        <div className="max-w-3xl">
                            <AuditTrailViewer />
                        </div>
                    </ReceiptsSettlements>
                </div>

                <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-stellar-yellow/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-stellar-teal/10 rounded-full blur-[120px]"></div>
                </div>
            </div>
        </main>
    );
}
