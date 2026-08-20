import Link from "next/link";

import { SECTIONS, planoHref } from "@/lib/site";

/**
 * Índice general de láminas: todas las de las dos secciones en una sola lista,
 * como la hoja de contenido que abre cualquier juego de planos. Es la vía más
 * corta para llegar a una lámina concreta sin pasar por su sección.
 */
export default function PlateIndex({
  counts,
}: {
  /** Entradas por lámina, con clave `${section}:${planoSlug}`. */
  counts: Record<string, number>;
}) {
  const rows = SECTIONS.flatMap((section) =>
    section.planos.map((plano) => ({
      key: `${section.slug}-${plano.slug}`,
      href: planoHref(section, plano),
      code: plano.code,
      title: plano.title,
      section: section.title,
      count: counts[`${section.value}:${plano.slug}`] ?? 0,
    })),
  );

  return (
    <div className="sheet">
      <div className="hidden grid-cols-[5rem_minmax(0,1fr)_15rem_5rem] gap-4 border-b border-rule px-5 py-3 sm:grid">
        <span className="field-label">Lámina</span>
        <span className="field-label">Título</span>
        <span className="field-label">Sección</span>
        <span className="field-label text-right">Entradas</span>
      </div>

      <ul>
        {rows.map((row) => (
          <li key={row.key}>
            <Link
              href={row.href}
              className="group grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-baseline gap-x-4 gap-y-1 border-b border-rule px-5 py-3.5 transition-colors last:border-b-0 hover:bg-sheet-sunk sm:grid-cols-[5rem_minmax(0,1fr)_15rem_5rem] sm:items-center sm:py-3"
            >
              <span className="datum text-pine">{row.code}</span>

              <span className="subhead text-base text-ink transition-colors group-hover:text-pine">
                {row.title}
              </span>

              <span className="datum col-start-2 row-start-2 text-ink-soft sm:col-start-3 sm:row-start-1">
                {row.section}
              </span>

              <span className="datum col-start-3 row-start-1 text-right text-ink-soft sm:col-start-4">
                {row.count === 0 ? "—" : String(row.count).padStart(2, "0")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
