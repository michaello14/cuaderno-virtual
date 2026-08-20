import Link from "next/link";

import LineMark from "@/components/public/LineMark";
import {
  SECTIONS,
  contactLinks,
  getSubsections,
  site,
  subsectionHref,
} from "@/lib/site";

/**
 * Pie del cuaderno: el índice completo a la izquierda y los datos de entrega
 * a la derecha, en el mismo registro monoespaciado que el resto de metadatos.
 * Deliberadamente callado — el peso visual del sitio está en la leyenda.
 */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  const identity: { label: string; value: string }[] = [
    { label: "Institución", value: site.school },
    { label: "Autor", value: site.author },
    { label: "Curso", value: site.course },
    { label: "Asignatura", value: site.subject },
  ];

  return (
    <footer className="mt-24 border-t border-rule bg-sheet">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {/* Índice completo */}
          <div>
            <p className="field-label mb-6">Índice del cuaderno</p>
            <div className="grid gap-8 sm:grid-cols-2">
              {SECTIONS.map((section) => (
                <div key={section.slug}>
                  <Link
                    href={`/${section.slug}`}
                    className="subhead text-base text-ink transition-colors hover:text-pine"
                  >
                    {section.title}
                  </Link>
                  <ul className="mt-3 flex flex-col gap-2">
                    {getSubsections(section).map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={subsectionHref(section, sub.slug)}
                          className="flex items-center gap-2.5 text-sm text-ink-soft transition-colors hover:text-pine"
                        >
                          <LineMark
                            line={sub.line}
                            className="w-10 shrink-0 text-ink"
                          />
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Datos de entrega */}
          <div>
            <p className="field-label mb-6">Datos de entrega</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              {identity.map((cell) => (
                <div key={cell.label}>
                  <dt className="field-label mb-1.5">{cell.label}</dt>
                  <dd className="datum text-ink">{cell.value}</dd>
                </div>
              ))}
            </dl>

            {contactLinks.length > 0 ? (
              <div className="mt-8 flex gap-5">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="datum text-pine underline-offset-4 transition-colors hover:text-ink hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <p className="datum mt-12 border-t border-rule pt-6 text-ink-soft">
          © {year} {site.author} — {site.location}
        </p>
      </div>
    </footer>
  );
}
