"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { CheckCircle, ExternalLink, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CocPage() {
  const { language } = useLanguage();
  const es = language === "es";
  const t = (en: ReactNode, esText: ReactNode) => (es ? esText : en);

  const principles: { title: ReactNode; body: ReactNode }[] = [
    {
      title: t("1. Transparency", "1. Transparencia"),
      body: t(
        <>We build in the open. Payments settle on-chain, and anyone can check them on each network's public explorer, such as <a href="https://stellar.expert/explorer/public" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Stellar Expert</a>. Audit Trail receipts can be checked by anyone at <Link href="/verify" className="text-stellar-teal hover:underline">/verify</Link> (it recalculates the CID and the hash in your browser and checks the signature on our server) or, without depending on us at all, with <code>npx nirium-cli verify &lt;CID&gt;</code>.</>,
        <>Construimos a la vista. Los pagos se liquidan on-chain y cualquiera puede revisarlos en el explorador público de cada red, como <a href="https://stellar.expert/explorer/public" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Stellar Expert</a>. Los recibos de Audit Trail los puede comprobar cualquiera en <Link href="/verify" className="text-stellar-teal hover:underline">/verify</Link> (recalcula el CID y el hash en tu navegador y revisa la firma en nuestro servidor) o, sin depender de nosotros para nada, con <code>npx nirium-cli verify &lt;CID&gt;</code>.</>
      ),
    },
    {
      title: t("2. Integrity", "2. Integridad"),
      body: t(
        // 9-nov-2026: decía "El LLM sugiere, el contrato decide". El firmante de
        // mainnet no usa un LLM (reglas fijas, ver rebalanceDecision.ts) y sí firma
        // Invest/Unwind; el loop con IA es la demo de testnet.
        <>We do not use deceptive practices, hype marketing or front-running. A pre-sign policy runs in the payer's own client and can only refuse to sign.</>,
        <>No usamos prácticas engañosas, marketing exagerado ni front-running. Una política antes de firmar corre en el propio cliente del pagador y solo puede negarse a firmar.</>
      ),
    },
    {
      title: t("3. Safety", "3. Seguridad"),
      body: t(
        "User protection comes first. Nirium is non-custodial: it never holds client keys or client funds. Clients sign with their own wallet and keep their own keys.",
        "La protección del usuario va primero. Nirium es no custodial: nunca guarda las llaves ni los fondos del cliente. Los clientes firman con su propia wallet y conservan sus llaves."
      ),
    },
    {
      title: t("4. Professionalism", "4. Profesionalismo"),
      body: t(
        "We keep communication clear and respectful on every platform. We do not use speculative language or make yield promises. Official announcements are published on nirium.xyz and our GitHub.",
        "Mantenemos una comunicación clara y respetuosa en todas las plataformas. No usamos lenguaje especulativo ni prometemos rendimientos. Los anuncios oficiales se publican en nirium.xyz y en nuestro GitHub."
      ),
    },
    {
      title: t("5. Open Source", "5. Código abierto"),
      body: t(
        "We contribute back to the ecosystem. Our smart contracts, packages, MCP (Model Context Protocol) server and site interface are published under the permissive Apache 2.0 license.",
        "Le regresamos al ecosistema. Nuestros contratos inteligentes, paquetes, el servidor MCP (Model Context Protocol) y la interfaz del sitio se publican con la licencia permisiva Apache 2.0."
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-8 bg-black text-zinc-300">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-stellar-teal/10 border border-stellar-teal/20 rounded-full text-[10px] font-mono text-stellar-teal mb-6 uppercase tracking-widest">
            <CheckCircle className="w-3 h-3" /> {t("Community Guidelines", "Normas de la comunidad")}
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t("Code of Conduct", "Código de Conducta")}
          </h1>
          <p className="text-sm font-mono text-zinc-500">{t("Last updated: December 1, 2026", "Última actualización: 1 de diciembre de 2026")}</p>
        </div>

        <div className="prose prose-invert prose-zinc max-w-none [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1">
          <div className="p-6 bg-white/[0.04] border border-white/10 rounded-2xl mb-12">
            <h2 className="text-white font-bold text-xl mb-3 flex items-center gap-2 mt-0">
              <HeartHandshake className="w-5 h-5 text-stellar-teal" />
              {t("Aligned with the Stellar Code of Conduct", "Alineados con el Código de Conducta de Stellar")}
            </h2>
            <p className="text-sm m-0">
              {t(
                <>The Nirium Protocol community, developers and ecosystem follow the <strong>Stellar Code of Conduct</strong>. We want a welcoming, professional and transparent environment for everyone.</>,
                <>La comunidad, los desarrolladores y el ecosistema de Nirium Protocol siguen el <strong>Código de Conducta de Stellar</strong>. Queremos un ambiente acogedor, profesional y transparente para todos.</>
              )}
            </p>
            <p className="mt-4 text-zinc-400">
              {t(
                "Nirium also runs on Solana, Avalanche, Base and Arbitrum. In each ecosystem's own spaces (its Discord, forums and events) we follow that ecosystem's rules too; in Nirium's own spaces, the five principles below apply on every chain.",
                "Nirium también corre en Solana, Avalanche, Base y Arbitrum. En los espacios de cada ecosistema (su Discord, sus foros y eventos) seguimos además sus propias reglas; en los espacios de Nirium aplican los cinco principios de abajo, en todas las redes."
              )}
            </p>
            <a
              href="https://stellar.org/foundation/code-of-conduct"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stellar-teal mt-4 hover:underline underline-offset-4"
            >
              {t("Read the official Stellar Code of Conduct", "Leer el Código de Conducta oficial de Stellar")} <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <h2 className="text-white font-bold text-2xl mt-12 mb-6 border-b border-white/10 pb-2">
            {t("Our 5 principles, aligned with the Stellar Code of Conduct", "Nuestros 5 principios, alineados con el Código de Conducta de Stellar")}
          </h2>
          <p className="text-sm">{t(
            <>These five are Nirium&rsquo;s own. Stellar&rsquo;s code has its own rules: be kind, patient, welcoming, considerate, respectful, direct but professional, careful with your words, inquisitive and concise, try to understand disagreements, and be excellent to each other. <a href="https://stellar.org/foundation/code-of-conduct" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Read them</a>.</>,
            <>Estos cinco son de Nirium. El código de Stellar tiene sus propias reglas: ser amable, paciente, acogedor, considerado, respetuoso, directo pero profesional, cuidadoso con las palabras, curioso y conciso, tratar de entender los desacuerdos y ser excelentes unos con otros. <a href="https://stellar.org/foundation/code-of-conduct" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Léelas</a>.</>
          )}</p>
          <p className="text-xs text-zinc-500">{t(
            "Update, 2026-11-21 (checked against stellar.org/foundation/code-of-conduct that day): this heading read \"The 5 Principles in Practice\" right under \"Aligned with the Stellar Code of Conduct\", which read as if Stellar's code had these five principles. It doesn't: it has 11 rules, summarized above. The reporting channel below was also labeled as covering the Stellar ecosystem in general; Stellar's code covers the spaces the Stellar Development Foundation runs.",
            "Actualización, 2026-11-21 (revisado ese día contra stellar.org/foundation/code-of-conduct): este título decía \"Los 5 principios en la práctica\" justo debajo de \"Alineados con el Código de Conducta de Stellar\", y se leía como si el código de Stellar tuviera estos cinco principios. No los tiene: tiene 11 reglas, resumidas arriba. El canal de reporte de abajo también decía cubrir el ecosistema de Stellar en general; el código de Stellar cubre los espacios que maneja la Stellar Development Foundation."
          )}</p>

          <div className="space-y-8">
            {principles.map((p, i) => (
              <div key={i}>
                <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-400">{p.body}</p>
              </div>
            ))}
          </div>

          <h2 className="text-white font-bold text-2xl mt-16 mb-4 border-b border-white/10 pb-2">
            {t("Nirium Community Standards", "Normas de la comunidad de Nirium")}
          </h2>
          <p>{t(
            <>When taking part in our <a href="https://discord.gg/gAAznKrSQZ" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Discord</a>, our GitHub repositories, our events or our social channels, everyone is expected to:</>,
            <>Al participar en nuestro <a href="https://discord.gg/gAAznKrSQZ" target="_blank" rel="noopener noreferrer" className="text-stellar-teal hover:underline">Discord</a>, en nuestros repositorios de GitHub, en nuestros eventos o en nuestras redes, se espera que cada persona:</>
          )}</p>
          <ul>
            <li>{t("Use welcoming and inclusive language.", "Use un lenguaje acogedor e inclusivo.")}</li>
            <li>{t("Be respectful of differing viewpoints and experiences.", "Respete los puntos de vista y experiencias distintas.")}</li>
            <li>{t("Gracefully accept constructive criticism.", "Acepte la crítica constructiva con buena actitud.")}</li>
            <li>{t("Focus on what is best for the community.", "Se enfoque en lo mejor para la comunidad.")}</li>
            <li>{t("Show empathy towards other community members.", "Muestre empatía hacia las demás personas de la comunidad.")}</li>
          </ul>

          <h2 className="text-white font-bold text-2xl mt-12 mb-4 border-b border-white/10 pb-2">
            {t("Reporting Violations", "Cómo reportar una falta")}
          </h2>
          <p>{t(
            "We take code of conduct violations seriously. If you experience or witness unacceptable behavior, please report it through the right channel:",
            "Tomamos en serio las faltas al código de conducta. Si vives o ves un comportamiento inaceptable, repórtalo por el canal que corresponda:"
          )}</p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div className="p-5 bg-white/[0.04] border border-white/10 rounded-xl">
              <div className="font-bold text-white mb-1">{t("Violations in Stellar Development Foundation spaces", "Faltas en espacios de la Stellar Development Foundation")}</div>
              <p className="text-sm text-zinc-400 mb-3">{t("Its Discord, events and forums, under the Stellar Code of Conduct.", "Su Discord, eventos y foros, bajo el Código de Conducta de Stellar.")}</p>
              <a href="mailto:community@stellar.org" className="text-stellar-teal text-sm font-mono hover:underline">community@stellar.org</a>
            </div>
            <div className="p-5 bg-white/[0.04] border border-white/10 rounded-xl">
              <div className="font-bold text-white mb-1">{t("Nirium-Specific Violations", "Faltas en espacios de Nirium")}</div>
              <p className="text-sm text-zinc-400 mb-3">{t("For issues within Nirium's Discord, repositories, events or channels.", "Para temas dentro del Discord, los repositorios, eventos o canales de Nirium.")}</p>
              <a href="mailto:niriumprotocol@gmail.com" className="text-stellar-teal text-sm font-mono hover:underline">niriumprotocol@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
