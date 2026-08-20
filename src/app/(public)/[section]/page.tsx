import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import LineMark from "@/components/public/LineMark";
import PageHeader from "@/components/public/PageHeader";
import { SECTIONS, getSection, getSubsections, subsectionHref } from "@/lib/site";

type Params = { section: string };

export function generateStaticParams(): Params[] {
  return SECTIONS.map((section) => ({ section: section.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const section = getSection((await params).section);
  if (!section) return {};
  return { title: section.title, description: section.description };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const section = getSection((await params).section);
  if (!section) notFound();

  const subsections = getSubsections(section);

  return (
    <>
      <PageHeader
        section={section}
        title={section.title}
        blurb={section.description}
        meta={`${section.planos.length} láminas`}
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {subsections.map((sub) => (
            <Link
              key={sub.slug}
              href={subsectionHref(section, sub.slug)}
              className="sheet sheet-raise group flex flex-col p-6 hover:sheet-raise-on"
            >
              <LineMark
                line={sub.line}
                className="mb-6 w-full text-ink transition-colors duration-300 group-hover:text-pine"
              />

              <h2 className="subhead mb-2 text-xl text-ink transition-colors group-hover:text-pine">
                {sub.title}
              </h2>

              <p className="mb-8 text-sm leading-relaxed text-ink-soft">
                {sub.blurb}
              </p>

              <p className="datum mt-auto text-ink-soft">{sub.lineName}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
