import Link from "next/link";

import LineMark from "@/components/public/LineMark";
import type { LineType, SectionDef } from "@/lib/site";

type Crumb = { label: string; href?: string };

/**
 * Cabecera de página: la ruta recorrida, el título y —cuando la página
 * pertenece a una subsección— su tipo de línea, que la identifica igual que
 * en el resto del sitio.
 */
export default function PageHeader({
  section,
  crumbs = [],
  title,
  blurb,
  meta,
  line,
}: {
  section: SectionDef;
  crumbs?: Crumb[];
  title: string;
  blurb?: string;
  meta?: string;
  line?: LineType;
}) {
  const trail: Crumb[] = [
    { label: "Índice", href: "/home" },
    { label: section.title, href: `/${section.slug}` },
    ...crumbs,
  ];

  return (
    <header className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      <nav aria-label="Ruta de navegación" className="mb-8">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((crumb, index) => (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden className="datum text-rule">
                  /
                </span>
              ) : null}
              {crumb.href && index < trail.length - 1 ? (
                <Link
                  href={crumb.href}
                  className="datum text-ink-soft underline-offset-4 transition-colors hover:text-pine hover:underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="datum text-ink">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {line ? <LineMark line={line} className="mb-7 block w-24 text-ink" /> : null}

      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-rule pb-8">
        <div className="max-w-2xl">
          <h1 className="display text-[clamp(2.25rem,6vw,4rem)] text-ink">
            {title}
          </h1>
          {blurb ? (
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {blurb}
            </p>
          ) : null}
        </div>
        {meta ? (
          <p className="datum shrink-0 text-ink-soft">{meta}</p>
        ) : null}
      </div>
    </header>
  );
}
