"use client";

import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import LegalDisclaimer from "@/components/legal/LegalDisclaimer";
import { useLanguage } from "@/context/LanguageContext";

function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-white font-bold text-2xl mt-12 mb-4 border-b border-white/10 pb-2">{children}</h2>;
}

export default function DisclaimersPage() {
  const { language } = useLanguage();
  const es = language === "es";
  const t = (en: ReactNode, esText: ReactNode) => (es ? esText : en);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-8 bg-black text-zinc-300">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-mono text-amber-500 mb-6 uppercase tracking-widest">
            <AlertTriangle className="w-3 h-3" /> {t("Mandatory Reading", "Lectura obligatoria")}
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t("Legal Disclaimers", "Avisos legales")}
          </h1>
          <p className="text-sm font-mono text-zinc-500">{t("Last updated: December 1, 2026", "Última actualización: 1 de diciembre de 2026")}</p>
        </div>

        <LegalDisclaimer variant="inline" locale={es ? "es" : "en"} className="mb-12" />

        <div className="prose prose-invert prose-zinc max-w-none [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1">
          <H2>{t("Network Status", "Estado de las redes")}</H2>
          {t(
            <p>Nirium runs on Stellar (mainnet and testnet), with first versions on Solana, Avalanche, Base and Arbitrum. On Stellar, the <strong>non-custodial nodes - charging for Nirium&rsquo;s own x402 endpoints (an independent facilitator settles each payment), audit anchoring and reporting - operate on Stellar Mainnet</strong>; these never hold or move client funds. MPP Charge is experimental: verified on testnet, not tested on mainnet; for paid access on mainnet, use x402. Treasury, Payouts and the /ramp CETES demo, tested only with the team&rsquo;s own funds, were discontinued on 30 Nov 2026.</p>,
            <p>Nirium corre en Stellar (mainnet y testnet), con primeras versiones en Solana, Avalanche, Base y Arbitrum. En Stellar, los <strong>nodos no custodiales (el cobro de los endpoints x402 propios de Nirium, cuya liquidación hace un facilitador independiente, el anclaje de auditoría y los reportes) operan en Stellar Mainnet</strong>; nunca guardan ni mueven fondos de clientes. MPP Charge es experimental: verificado en testnet, sin probar en mainnet; para acceso pagado en mainnet, usa x402. Tesorería, Payouts y la demo de CETES en /ramp, probados solo con fondos del propio equipo, se descontinuaron el 30-nov-2026.</p>
          )}
          {t(
            <p><strong>Solana and Avalanche (first versions, since November 2026).</strong> Nirium sells its own network-data endpoint for $0.01 in USDC per query on Solana mainnet and Avalanche C-Chain mainnet; PayAI, an independent facilitator, settles each payment straight to Nirium&rsquo;s address. The Nirium node anchors payer-signed receipts from those chains and reports totals per chain. The libraries (nirium-solana, nirium-avalanche) run in the user&rsquo;s own code, and the user&rsquo;s own wallet signs. Treasury and Payouts were never offered on those chains. So far the only mainnet payments there are Nirium&rsquo;s own tests; see <a href="/chains" className="text-stellar-teal underline">/chains</a>. Base and Arbitrum (since 1 Dec 2026): the same $0.01 network-data market runs on Base mainnet and Arbitrum One, PayAI settles each payment, and the node anchors and reports receipts from both; their libraries are not published yet, the only payments there are Nirium&rsquo;s own tests, and Treasury and Payouts were never offered there. Update, 2026-11-27: this section said Nirium runs on two Stellar networks.</p>,
            <p><strong>Solana y Avalanche (primeras versiones, desde noviembre de 2026).</strong> Nirium vende su propio endpoint de datos de la red por $0.01 en USDC por consulta en Solana mainnet y en Avalanche C-Chain mainnet; PayAI, un facilitador independiente, liquida cada pago directo a la dirección de Nirium. El nodo de Nirium ancla recibos firmados por quien paga en esas redes y reporta totales por red. Las librerías (nirium-solana, nirium-avalanche) corren en el código del propio usuario, y firma la wallet del propio usuario. Tesorería y Payouts nunca se ofrecieron en esas redes. Hasta ahora los únicos pagos en mainnet ahí son pruebas de Nirium; ver <a href="/chains" className="text-stellar-teal underline">/chains</a>. Base y Arbitrum (desde el 1-dic-2026): el mismo market de datos de la red por $0.01 corre en Base mainnet y Arbitrum One, PayAI liquida cada pago y el nodo ancla y reporta recibos de las dos; sus librerías todavía no se publican, los únicos pagos ahí son pruebas de Nirium, y Tesorería y Payouts nunca se ofrecieron ahí. Actualización, 27-nov-2026: esta sección decía que Nirium corre en dos redes de Stellar.</p>
          )}
          {t(
            <p className="text-sm"><strong>Update, 2026-12-01:</strong> two older notes on this page (4 Oct and 21 Nov 2026) described how Treasury&rsquo;s vaults worked. They were removed after Treasury was discontinued. Testnet operations use test tokens with no real-world monetary value.</p>,
            <p className="text-sm"><strong>Actualización, 1-dic-2026:</strong> dos notas anteriores de esta página (4-oct y 21-nov-2026) describían cómo funcionaban las bóvedas de Tesorería. Se quitaron al descontinuarse Tesorería. Las operaciones en testnet usan tokens de prueba sin valor monetario real.</p>
          )}

          <H2>{t("Reference Data", "Datos de referencia")}</H2>
          {t(
            <p>Nirium&rsquo;s paid test endpoint (<code>/api/v1/premium/market</code>) returns public network data, such as the base fee and Blend&rsquo;s rate when the node can read it, plus a fixed CETES reference read on 12 Nov 2026. These are <strong>public reference data, attributed to their source</strong>. They are not return projections, guarantees, financial promises, or a recommendation to buy, sell or hold anything. A Blend value of 0 means no data was available, not a 0% rate.</p>,
            <p>El endpoint de prueba de pago de Nirium (<code>/api/v1/premium/market</code>) devuelve datos públicos de la red, como la comisión base y la tasa de Blend cuando el nodo puede leerla, más una referencia fija de CETES leída el 12-nov-2026. Son <strong>datos públicos de referencia, atribuidos a su fuente</strong>. No son proyecciones de rendimiento, garantías, promesas financieras ni una recomendación para comprar, vender o mantener nada. Un valor de 0 en Blend significa que no hubo datos, no una tasa de 0%.</p>
          )}

          <H2>{t("Non-Custodial Architecture", "Arquitectura no custodial")}</H2>
          {t(
            <p>Nirium is purely a software infrastructure provider. <strong>We do not custody user funds.</strong> Client private keys never leave the client&rsquo;s side, and signing happens with the client&rsquo;s own wallet (for example, the Freighter extension). Nirium cannot access user funds or move them without a transaction the user signed.</p>,
            <p>Nirium es solo un proveedor de infraestructura de software. <strong>No custodiamos fondos de usuarios.</strong> Las llaves privadas del cliente nunca salen de su lado, y la firma se hace con la wallet del propio cliente (por ejemplo, la extensión Freighter). Nirium no puede acceder a fondos de usuarios ni moverlos sin una transacción firmada por el usuario.</p>
          )}

          <H2>{t("Restricted Jurisdictions and Sanctions", "Jurisdicciones restringidas y sanciones")}</H2>
          {t(
            <p>Nirium Protocol operates from Mexico, run by its founders with no incorporated legal entity to date, and <strong>seeks not to offer services where they would constitute regulated activity without the corresponding authorization</strong>. Access is prohibited from comprehensively sanctioned jurisdictions, jurisdictions subject to a Financial Action Task Force call for action, and mainland China.</p>,
            <p>Nirium Protocol opera desde México, a cargo de sus fundadores y sin una persona moral constituida a la fecha, y <strong>busca no ofrecer servicios donde constituirían una actividad regulada sin la autorización correspondiente</strong>. Se prohíbe el acceso desde jurisdicciones con sanciones integrales, jurisdicciones sujetas a un llamado a la acción del Grupo de Acción Financiera Internacional (GAFI) y China continental.</p>
          )}
          {t(
            <p className="text-sm"><strong>Update, 2026-11-21:</strong> this paragraph said Nirium &ldquo;does not offer its services into jurisdictions where those services would constitute regulated activity, regardless of how the software is built&rdquo;. Read that way it claimed Nirium already knows its services are not regulated in Mexico, which is the open question below. It now says what Nirium does about it.</p>,
            <p className="text-sm"><strong>Actualización, 2026-11-21:</strong> este párrafo decía que Nirium &ldquo;no ofrece sus servicios en jurisdicciones donde constituirían una actividad regulada, sin importar cómo esté construido el software&rdquo;. Así leído, afirmaba que Nirium ya sabe que en México no es actividad regulada, que es justo la pregunta abierta de abajo. Ahora dice qué hace Nirium al respecto.</p>
          )}
          {t(
            <p>By using any Nirium service you represent, on every occasion of use, that you are not located in or resident of a prohibited jurisdiction and are not a sanctioned person or acting for one. Nirium may block access by technical means, including IP geolocation, and may refuse or terminate service without notice. Because Nirium never holds funds, <strong>termination never strands assets</strong>: your keys and accounts remain fully usable without us.</p>,
            <p>Al usar cualquier servicio de Nirium declaras, cada vez que lo usas, que no estás ubicado ni resides en una jurisdicción prohibida y que no eres una persona sancionada ni actúas en nombre de una. Nirium puede bloquear el acceso por medios técnicos, incluida la geolocalización por IP, y puede negar o terminar el servicio sin aviso. Como Nirium nunca guarda fondos, <strong>terminar el servicio nunca deja activos atrapados</strong>: tus llaves y cuentas siguen funcionando sin nosotros.</p>
          )}
          <p>
            {t("The full policy governs: ", "La política completa es la que rige: ")}
            <a href="/legal/restricted-jurisdictions-v1.md" className="text-stellar-teal underline">
              {t("Restricted Jurisdictions & Sanctions Policy", "Política de Jurisdicciones Restringidas y Sanciones (en inglés)")}
            </a>.
          </p>

          <H2>{t("Open Source Licensing", "Licencias de código abierto")}</H2>
          <p>{t("The core components of the Nirium ecosystem are open-sourced to ensure transparency:", "Los componentes principales de Nirium son de código abierto, por transparencia:")}</p>
          <ul>
            <li><strong>{t("Smart contracts, the TypeScript and Python packages, the CLI, the MCP server and the Solana and Avalanche libraries:", "Contratos inteligentes, los paquetes de TypeScript y Python, el CLI, el servidor MCP y las librerías de Solana y Avalanche:")}</strong> {t("Apache License 2.0 (nirium-protocol on GitHub).", "Licencia Apache 2.0 (nirium-protocol en GitHub).")}</li>
            <li><strong>{t("Web interface:", "Interfaz web:")}</strong> {t("Apache License 2.0, published in nirium-protocol/nirium-core.", "Licencia Apache 2.0, publicada en nirium-protocol/nirium-core.")}</li>
            <li><strong>{t("Hosted node API:", "API de los nodos alojados:")}</strong> {t("not open source. The receipts it anchors can be checked without it.", "no es de código abierto. Los recibos que ancla se pueden comprobar sin ella.")}</li>
          </ul>

          <H2>{t("Ecosystem Participation", "Participación en el ecosistema")}</H2>
          <p>{t(
            "Nirium is an independent project in the Stellar developer ecosystem. Nirium follows the Stellar Code of Conduct and builds transparently, with on-chain activity verifiable by anyone.",
            "Nirium es un proyecto independiente del ecosistema de desarrolladores de Stellar. Nirium sigue el Código de Conducta de Stellar y construye de forma transparente, con actividad on-chain que cualquiera puede verificar."
          )}</p>

          <H2>{t("Stellar Code of Conduct", "Código de Conducta de Stellar")}</H2>
          <p>
            {t(
              "We are fully committed to fostering a safe, inclusive, and professional environment. By interacting with the Nirium project, community, or software, you agree to abide by the ",
              "Estamos comprometidos con un ambiente seguro, inclusivo y profesional. Al interactuar con el proyecto, la comunidad o el software de Nirium, aceptas cumplir el "
            )}
            <a href="https://stellar.org/foundation/code-of-conduct" target="_blank" rel="noopener noreferrer">
              {t("Stellar Code of Conduct", "Código de Conducta de Stellar")}
            </a>.
          </p>

          <H2>{t("Security Audits", "Auditorías de seguridad")}</H2>
          {t(
            <p>Nirium&rsquo;s own smart contracts (NiriumVault and NiriumProtocol) <strong>have not yet been formally audited by an independent third party</strong>. NiriumVault ran on testnet only and was archived with Treasury on 30 Nov 2026; it will not reach mainnet. The non-custodial nodes - charging for Nirium&rsquo;s own x402 endpoints, audit anchoring and reporting - never touch client funds and run on mainnet.</p>,
            <p>Los contratos inteligentes propios de Nirium (NiriumVault y NiriumProtocol) <strong>todavía no tienen una auditoría formal de un tercero independiente</strong>. NiriumVault solo corrió en testnet y se archivó junto con Tesorería el 30-nov-2026; no llegará a mainnet. Los nodos no custodiales (el cobro de los endpoints x402 propios de Nirium, el anclaje de auditoría y los reportes) nunca tocan fondos de clientes y corren en mainnet.</p>
          )}

          <H2>{t("Mexico Legal & Regulatory Position", "Posición legal y regulatoria en México")}</H2>
          {t(
            <p>Nirium provides software-only infrastructure. It is <strong>not</strong> authorized as a Financial Technology Institution (Institución de Tecnología Financiera - ITF), and it holds no client balance or electronic payment funds. It does not buy, sell or exchange virtual assets as its own business. The open question was whether the autonomous Treasury rebalance and Payouts fell under fraction XVI of article 17 of the LFPIORPI, a vulnerable activity in force since 2019. Since 2019 that fraction has covered platforms that facilitate their clients&rsquo; purchases or sales of virtual assets or &ldquo;provide means to [...] transfer&rdquo; virtual assets; since July 2025 it also expressly includes operations with Mexican citizens from another jurisdiction. Article 24 Bis 4 of the SHCP&rsquo;s General Rules under that law (added by Acuerdo 115/2026, applicable since November 30, 2026) defines that facilitation and says it applies even without control of the assets. Nirium never obtained a written legal opinion on it; it paused both on mainnet (27 and 28 Nov 2026) and archived them on 30 Nov 2026, so they are not offered on any network. Audit anchoring (Solana, Avalanche, Base and Arbitrum receipts included), reporting and the charging of Nirium&rsquo;s own paid x402 endpoints, including the Solana, Avalanche, Base and Arbitrum markets that sell their own network data for USDC on mainnet, only record or report facts, or charge for Nirium&rsquo;s own service; an independent facilitator settles each payment. Nirium reads them as outside that question; no lawyer has confirmed it. We do not provide financial advice, broker services, or custody of fiat or digital assets. Update, 2026-11-25: this paragraph said Nirium &ldquo;does not operate as&rdquo; an ITF and that anchoring, reporting and its own x402 endpoints &ldquo;are not part of that question&rdquo;. Those are legal conclusions no lawyer has reviewed. Update, 2026-11-27: this paragraph spoke of &ldquo;x402 settlement&rdquo;; Nirium does not settle payments, it charges for its own endpoints and a facilitator settles. It now also covers Solana and Avalanche. Update, 2026-11-30: Treasury and Payouts were archived; this paragraph described them as paused, and also raised whether tokenized CETES count as securities, which only Treasury touched.</p>,
            <p>Nirium ofrece infraestructura que es solo software. <strong>No</strong> está autorizada como Institución de Tecnología Financiera (ITF), y no guarda saldos de clientes ni fondos de pago electrónico. No compra, vende ni intercambia activos virtuales como negocio propio. La pregunta abierta era si el rebalanceo autónomo de Tesorería y Payouts caían en la fracción XVI del artículo 17 de la LFPIORPI, actividad vulnerable vigente desde 2019. Desde 2019 esa fracción cubre a las plataformas que facilitan compras o ventas de activos virtuales de sus clientes o que &ldquo;provean medios para [...] transferir&rdquo; activos virtuales; desde julio de 2025 incluye también, de forma expresa, las operaciones con ciudadanos mexicanos desde otra jurisdicción. El artículo 24 Bis 4 de las Reglas de Carácter General de la SHCP para esa ley (agregado por el Acuerdo 115/2026, aplicable desde el 30 de noviembre de 2026) define esa facilitación y dice que aplica aun sin tener el control de los activos. Nirium nunca obtuvo una opinión legal por escrito sobre esto; pausó los dos en mainnet (27 y 28-nov-2026) y los archivó el 30-nov-2026, así que no se ofrecen en ninguna red. El anclaje de auditoría (también de recibos de Solana, Avalanche, Base y Arbitrum), los reportes y el cobro de los endpoints x402 propios de Nirium, incluidos los markets de Solana, Avalanche, Base y Arbitrum que venden sus propios datos por USDC en mainnet, solo registran o reportan hechos, o cobran por el servicio propio de Nirium; la liquidación de cada pago la hace un facilitador independiente. Nirium los lee como fuera de esa pregunta; ningún abogado lo ha confirmado. No damos asesoría financiera, servicios de intermediación ni custodia de dinero fiat o activos digitales. Actualización, 25-nov-2026: este párrafo decía que Nirium no &ldquo;opera como&rdquo; una ITF y que el anclaje, los reportes y sus propios endpoints x402 &ldquo;no son parte de esa pregunta&rdquo;. Son conclusiones legales que ningún abogado ha revisado. Actualización, 27-nov-2026: este párrafo hablaba de &ldquo;la liquidación x402&rdquo;; Nirium no liquida pagos, cobra por sus propios endpoints y un facilitador liquida. Ahora también cubre Solana y Avalanche. Actualización, 30-nov-2026: Tesorería y Payouts se archivaron; este párrafo los describía en pausa, y también planteaba si los CETES tokenizados cuentan como valores, algo que solo tocaba Tesorería.</p>
          )}
          {t(
            <p className="text-sm">This is how Nirium reads its own position, not legal advice to anyone. Each user should consult their own counsel on the law that applies to them.</p>,
            <p className="text-sm">Así lee Nirium su propia posición; no es asesoría legal para nadie. Cada usuario debe consultar a su propio abogado sobre la ley que le aplica.</p>
          )}
        </div>
      </div>
    </div>
  );
}
