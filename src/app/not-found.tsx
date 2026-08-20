import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="field-label">Error 404</p>
      <h1 className="display text-[clamp(2.5rem,8vw,4.5rem)] text-ink">
        Esta hoja está en blanco
      </h1>
      <p className="max-w-md text-base leading-relaxed text-ink-soft">
        La ruta que buscas no existe en el cuaderno. Vuelve al índice para
        seguir consultando las láminas.
      </p>
      <Link
        href="/home"
        className="subhead border-2 border-ink bg-ink px-6 py-3 text-sm text-sheet transition-colors hover:border-pine hover:bg-pine"
      >
        Volver al índice
      </Link>
    </main>
  );
}
