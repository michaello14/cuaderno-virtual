"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import LineMark from "@/components/public/LineMark";
import { SECTIONS, getSubsections, site, subsectionHref } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-zinc-table/85 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-rule" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/home" className="group flex flex-col gap-1">
          <span className="subhead text-lg text-ink">{site.name}</span>
          <span className="field-label">{site.school}</span>
        </Link>

        {/* Navegación de escritorio */}
        <nav className="hidden items-stretch gap-1 lg:flex">
          {SECTIONS.map((section) => {
            const active = pathname.startsWith(`/${section.slug}`);
            return (
              <div key={section.slug} className="group relative">
                <Link
                  href={`/${section.slug}`}
                  className={`flex h-full items-center px-4 py-2 font-display text-sm font-600 transition-colors ${
                    active ? "text-pine" : "text-ink hover:text-pine"
                  }`}
                >
                  {section.title}
                </Link>

                <span
                  aria-hidden
                  className={`absolute inset-x-4 bottom-1 h-px origin-left bg-pine transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                {/* Submenú: las tres subsecciones, cada una con su línea */}
                <div className="invisible absolute right-0 top-full w-72 translate-y-1 border border-rule bg-sheet opacity-0 shadow-[0_14px_34px_-12px_rgb(25_28_25/0.22)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {getSubsections(section).map((sub) => (
                    <Link
                      key={sub.slug}
                      href={subsectionHref(section, sub.slug)}
                      className="group/item block border-b border-rule px-4 py-3.5 transition-colors last:border-b-0 hover:bg-sheet-sunk"
                    >
                      <LineMark
                        line={sub.line}
                        className="mb-2.5 block w-10 text-ink transition-[width] duration-300 group-hover/item:w-16"
                      />
                      <span className="subhead block text-sm text-ink">
                        {sub.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
                        {sub.blurb}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Botón de menú móvil */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-rule bg-sheet transition-colors hover:border-pine lg:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-[8px] rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "-translate-y-[8px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Panel móvil */}
      <div
        className={`overflow-hidden border-rule bg-sheet transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[40rem] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
          {SECTIONS.map((section) => (
            <div key={section.slug} className="border-b border-rule py-5 last:border-b-0">
              <Link
                href={`/${section.slug}`}
                onClick={() => setOpen(false)}
                className="subhead text-xl text-ink"
              >
                {section.title}
              </Link>
              <ul className="mt-4 flex flex-col gap-3">
                {getSubsections(section).map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      href={subsectionHref(section, sub.slug)}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 text-sm text-ink-soft transition-colors hover:text-pine"
                    >
                      <LineMark line={sub.line} className="w-8 shrink-0 text-ink" />
                      {sub.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
