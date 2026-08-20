"use client";

import { motion, useReducedMotion } from "motion/react";

import { LINE_CLASS, type SubsectionDef } from "@/lib/site";

/**
 * La leyenda de líneas, tal como la lleva cualquier lámina normalizada.
 *
 * Es la única secuencia animada del sitio: los tres trazos se dibujan de
 * izquierda a derecha, uno tras otro, como se trazarían a mano. Explica el
 * sistema con el que está organizado el cuaderno; los enlaces reales viven
 * más abajo, ya marcados con estas mismas líneas.
 */
export default function LineLegend({
  subsections,
}: {
  subsections: SubsectionDef[];
}) {
  const reduced = useReducedMotion();

  return (
    <div className="sheet p-6 sm:p-8">
      <p className="field-label mb-6">Leyenda de líneas</p>

      <ul className="flex flex-col gap-6">
        {subsections.map((sub, index) => (
          <li key={sub.slug} className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="subhead text-base text-ink sm:text-lg">
                {sub.title}
              </span>
              <span className="datum shrink-0 text-ink-soft">
                {sub.lineName}
              </span>
            </div>

            <motion.span
              aria-hidden
              className={`${LINE_CLASS[sub.line]} w-full origin-left text-ink`}
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.25 + index * 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            <p className="text-sm leading-snug text-ink-soft">{sub.blurb}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
