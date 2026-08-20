"use client";

import { usePathname } from "next/navigation";

/**
 * Transición entre páginas: al cambiar la ruta el contenido se vuelve a montar
 * y entra con un desvanecido corto. Discreto a propósito — la única animación
 * con peso del sitio es el trazado de la leyenda en /home.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-rise-in">
      {children}
    </div>
  );
}
