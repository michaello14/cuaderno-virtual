import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { site } from "@/lib/site";

import { logout } from "./logout";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Segunda barrera, además del proxy: si no hay sesión, a /login.
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-table">
      <header className="border-b border-rule bg-sheet">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-baseline gap-4">
            <Link
              href="/admin"
              className="subhead text-lg text-ink"
            >
              Panel
            </Link>
            <span className="datum text-ink-soft">{site.name}</span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/home"
              className="datum text-ink-soft transition-colors hover:text-pine"
            >
              Ver el sitio
            </Link>
            <span className="datum text-ink-soft">
              {session.user.username ?? session.user.name}
            </span>
            <form action={logout}>
              <button
                type="submit"
                className="datum border border-rule px-3 py-2 text-ink-soft transition-colors hover:border-pine hover:text-pine"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">
        {children}
      </main>
    </div>
  );
}
