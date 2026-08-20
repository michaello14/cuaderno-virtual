import type { Metadata } from "next";

import LineLegend from "@/components/public/LineLegend";
import PlateIndex from "@/components/public/PlateIndex";
import SectionPanel from "@/components/public/SectionPanel";
import { countPostsByPlano } from "@/lib/posts";
import { SECTIONS, getSubsection, site } from "@/lib/site";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Índice",
  description: `Cuaderno virtual de ${site.subject} — planos, consultas y videos de apoyo. ${site.school}.`,
};

export default async function HomePage() {
  const counts = await countPostsByPlano();
  const totalPlanos = SECTIONS.reduce(
    (total, section) => total + section.planos.length,
    0,
  );

  // La leyenda se muestra en el orden en que se trabaja una lámina: primero se
  // consulta, luego se mira la referencia, y al final se traza.
  const legend = [
    getSubsection("planos"),
    getSubsection("consultas"),
    getSubsection("videos"),
  ];

  return (
    <>
      {/* ---------------------------------------------------------------
          Portada: el enunciado y, al lado, la leyenda de líneas con la
          que está organizado todo el cuaderno.
         --------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="field-label mb-7">
              {site.school} · {site.course}
            </p>

            <h1 className="display mb-7 text-[clamp(2.5rem,6.5vw,4.5rem)] text-ink">
              Dibujo Técnico
              <br />
              <span className="text-pine">y Diseño Aplicado</span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              El cuaderno de {site.author}: las láminas trazadas durante el año,
              las consultas que las preceden y los videos que sirvieron de
              referencia. Cada tipo de contenido lleva su propia línea.
            </p>

            <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-6">
              <div>
                <dt className="field-label mb-1.5">Secciones</dt>
                <dd className="datum text-ink">{SECTIONS.length}</dd>
              </div>
              <div>
                <dt className="field-label mb-1.5">Láminas</dt>
                <dd className="datum text-ink">{totalPlanos}</dd>
              </div>
              <div>
                <dt className="field-label mb-1.5">Asignatura</dt>
                <dd className="datum text-ink">{site.subject}</dd>
              </div>
            </dl>
          </div>

          <LineLegend subsections={legend} />
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Las dos secciones
         --------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <header className="mb-7 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="display text-2xl text-ink">Secciones</h2>
          <p className="datum text-ink-soft">Elige por dónde empezar</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {SECTIONS.map((section) => (
            <SectionPanel key={section.slug} section={section} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Índice general de láminas
         --------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <header className="mb-7 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="display text-2xl text-ink">Índice de láminas</h2>
          <p className="datum text-ink-soft">
            {totalPlanos} láminas en las dos secciones
          </p>
        </header>

        <PlateIndex counts={counts} />
      </section>
    </>
  );
}
