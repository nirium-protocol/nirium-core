import { redirect } from "next/navigation";

// Archivado el 30-nov-2026 (decidido por Giovanny): Payouts. Redirige a /treasury, la página de archivo.
export default function Page() {
    redirect("/treasury");
}
