import Link from "next/link";

import { isDatabaseConfigured } from "@/db";
import { listAllPosts } from "@/lib/posts";
import {
  SECTION_LABELS,
  SUBSECTION_LABELS,
  getSectionByValue,
  getPlano,
} from "@/lib/site";
import { formatDate } from "@/lib/slug";

import { deletePost } from "./actions";

export const dynamic = "force-dynamic";

const MEDIA_LABELS: Record<string, string> = {
  video_upload: "video",
  youtube: "YouTube",
  image: "foto",
  link: "enlace",
};

export default async function AdminHome() {
  const posts = await listAllPosts();

  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
        <div>
          <h1 className="display text-3xl text-ink">
            Publicaciones
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            {posts.length === 0
              ? "Aún no hay publicaciones."
              : `${posts.length} ${posts.length === 1 ? "publicación" : "publicaciones"} en el cuaderno.`}
          </p>
        </div>

        <Link
          href="/admin/posts/nuevo"
          className="datum border-2 border-ink bg-ink px-5 py-3 text-sheet transition-colors hover:border-pine hover:bg-pine"
        >
          Crear publicación
        </Link>
      </header>

      {!isDatabaseConfigured ? (
        <p className="mb-6 border-l-2 border-pine bg-pine-wash px-4 py-3 text-sm text-pine">
          Falta <code className="font-mono">DATABASE_URL</code>. Conecta la base
          de datos de Neon para poder guardar publicaciones.
        </p>
      ) : null}

      {posts.length === 0 ? (
        <div className="border border-dashed border-rule px-6 py-16 text-center">
          <p className="mb-2 subhead text-lg text-ink-soft">
            Empieza por la primera publicación
          </p>
          <p className="text-sm text-ink-soft">
            Elige a qué sección y subsección pertenece, y adjunta videos, fotos
            o enlaces.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {posts.map((post) => {
            const sectionDef = getSectionByValue(post.section);
            const plano =
              sectionDef && post.planoSlug
                ? getPlano(sectionDef, post.planoSlug)
                : undefined;

            const counts = post.media.reduce<Record<string, number>>(
              (acc, item) => {
                acc[item.type] = (acc[item.type] ?? 0) + 1;
                return acc;
              },
              {},
            );

            return (
              <li
                key={post.id}
                className="flex flex-wrap items-center justify-between gap-4 border border-rule bg-sheet px-5 py-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className="datum text-pine">
                      {SECTION_LABELS[post.section]}
                    </span>
                    <span className="datum text-ink-soft">/</span>
                    <span className="datum text-ink-soft">
                      {SUBSECTION_LABELS[post.subsection]}
                    </span>
                    {plano ? (
                      <>
                        <span className="datum text-ink-soft">/</span>
                        <span className="datum text-pine">{plano.title}</span>
                      </>
                    ) : null}
                    {!post.published ? (
                      <span className="datum border border-rule px-2 py-0.5 text-ink-soft">
                        Borrador
                      </span>
                    ) : null}
                  </div>

                  <p className="truncate subhead text-lg text-ink">
                    {post.title}
                  </p>

                  <p className="datum mt-1.5 text-ink-soft">
                    {formatDate(post.updatedAt)}
                    {post.media.length > 0
                      ? ` · ${Object.entries(counts)
                          .map(
                            ([type, count]) =>
                              `${count} ${MEDIA_LABELS[type] ?? type}`,
                          )
                          .join(", ")}`
                      : " · sin adjuntos"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="datum border border-rule px-4 py-2.5 text-ink transition-colors hover:border-pine hover:text-pine"
                  >
                    Editar
                  </Link>
                  <form action={deletePost}>
                    <input type="hidden" name="id" value={post.id} />
                    <button
                      type="submit"
                      className="datum border border-rule px-4 py-2.5 text-ink-soft transition-colors hover:border-pine hover:text-pine"
                    >
                      Eliminar
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
