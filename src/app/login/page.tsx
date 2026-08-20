import type { Metadata } from "next";

import { site } from "@/lib/site";

import LoginForm from "./LoginForm";

/**
 * Página oculta: no está enlazada desde ninguna navegación pública y se
 * excluye de los buscadores. Sólo la usa el administrador del cuaderno.
 */
export const metadata: Metadata = {
  title: "Acceso",
  robots: { index: false, follow: false, nocache: true },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="sheet p-7 sm:p-9">
          <p className="field-label mb-3">Acceso restringido</p>
          <h1 className="display mb-2 text-3xl text-ink">{site.name}</h1>
          <p className="mb-8 text-sm leading-relaxed text-ink-soft">
            Panel de administración del cuaderno.
          </p>

          <LoginForm />
        </div>

        <p className="datum mt-5 text-center text-ink-soft">
          {site.school} · {site.author}
        </p>
      </div>
    </main>
  );
}
