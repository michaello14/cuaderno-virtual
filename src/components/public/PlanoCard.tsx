import Link from "next/link";

import { type PlanoItem, type SectionDef, planoHref } from "@/lib/site";

/**
 * Ficha de una lámina. El código (DA-02, FT-05…) es dato real del cuaderno,
 * no numeración decorativa: es como se identifica cada lámina en la entrega.
 */
export default function PlanoCard({
  section,
  plano,
  count,
}: {
  section: SectionDef;
  plano: PlanoItem;
  count: number;
}) {
  return (
    <article className="sheet sheet-raise group relative flex flex-col p-5 hover:sheet-raise-on">
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <span className="datum text-pine">{plano.code}</span>
        <span className="datum text-ink-soft">
          {count === 0
            ? "sin entradas"
            : `${count} ${count === 1 ? "entrada" : "entradas"}`}
        </span>
      </div>

      <h2 className="subhead mb-2.5 text-xl text-ink transition-colors group-hover:text-pine">
        <Link
          href={planoHref(section, plano)}
          className="before:absolute before:inset-0"
        >
          {plano.title}
        </Link>
      </h2>

      <p className="mb-6 text-sm leading-relaxed text-ink-soft">
        {plano.blurb}
      </p>

      {/* La línea crece al activar la ficha: continua gruesa, como corresponde
          a Planos. */}
      <span
        aria-hidden
        className="line-visible mt-auto w-10 text-ink transition-[width] duration-300 group-hover:w-full group-hover:text-pine"
      />
    </article>
  );
}
