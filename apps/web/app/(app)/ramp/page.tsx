import { redirect } from "next/navigation";

// Archivado el 30-nov-2026 (decidido por Giovanny): la rampa de CETES vía Etherfuse. Redirige a /treasury, la página de archivo.
export default function Page() {
    redirect("/treasury");
}
