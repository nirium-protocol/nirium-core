import { redirect } from "next/navigation";

// Archivado el 30-nov-2026 (decidido por Giovanny): el Strategy Builder de Tesorería. Redirige a /treasury, la página de archivo.
export default function Page() {
    redirect("/treasury");
}
