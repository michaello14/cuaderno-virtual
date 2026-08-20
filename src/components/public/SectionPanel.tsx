import Link from "next/link";

import LineMark from "@/components/public/LineMark";
import { type SectionDef, getSubsections, subsectionHref } from "@/lib/site";

/**
 * Una de las dos secciones en el índice. Las tres subsecciones se listan ya
 * marcadas con su tipo de línea: la leyenda de arriba enseña el código y aquí
 * empieza a usarse.
 */
export default function SectionPanel({ section }: { section: SectionDef }) {
  return (
    <article className="sheet sheet-raise flex h-full flex-col p-6 sm:p-8">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <p className="field-label">{section.tagline}</p>
        <p className="datum text-ink-soft">
          {section.planos.length} láminas
        </p>
      </div>

      <h2 className="display mb-4 text-3xl text-ink sm:text-4xl">
        <Link
          href={`/${section.slug}`}
          className="transition-colors hover:text-pine"
        >
          {section.title}
        </Link>
      </h2>

      <p className="mb-8 text-base leading-relaxed text-ink-soft">
        {section.description}
      </p>

      <ul className="mt-auto flex flex-col border-t border-rule">
        {getSubsections(section).map((sub) => (
          <li key={sub.slug}>
            <Link
              href={subsectionHref(section, sub.slug)}
              className="group/row flex items-center gap-4 border-b border-rule py-4 transition-colors last:border-b-0 hover:text-pine"
            >
              <LineMark
                line={sub.line}
                className="w-10 shrink-0 text-ink transition-[width] duration-300 group-hover/row:w-16"
              />
              <span className="subhead flex-1 text-base text-ink transition-colors group-hover/row:text-pine">
                {sub.title}
              </span>
              <span
                aria-hidden
                className="datum text-ink-soft transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:text-pine"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
