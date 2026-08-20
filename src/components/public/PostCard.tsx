import Image from "next/image";

import type { PostWithMedia } from "@/db/schema";
import { formatDate } from "@/lib/slug";
import { youtubeEmbedUrl } from "@/lib/youtube";

/**
 * Una publicación del cuaderno. Muestra en línea todo lo que se adjuntó desde
 * el panel: videos de YouTube, videos subidos, fotos y enlaces externos.
 */
/** Cuantas menos fotos haya, más grande se ve cada una. */
function imageGrid(count: number): string {
  if (count === 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-2";
  return "grid-cols-2 sm:grid-cols-3";
}

export default function PostCard({
  post,
  code,
}: {
  post: PostWithMedia;
  code: string;
}) {
  const youtube = post.media.filter((m) => m.type === "youtube");
  const videos = post.media.filter((m) => m.type === "video_upload");
  const images = post.media.filter((m) => m.type === "image");
  const links = post.media.filter((m) => m.type === "link");

  return (
    <article className="sheet flex flex-col">
      <header className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-3">
        <span className="datum text-pine">{code}</span>
        <span className="datum text-ink-soft">{formatDate(post.createdAt)}</span>
      </header>

      <div className="p-5">
        <h3 className="subhead mb-2 text-xl text-ink">{post.title}</h3>

        {post.summary ? (
          <p className="mb-4 text-base leading-relaxed text-ink-soft">
            {post.summary}
          </p>
        ) : null}

        {post.body ? (
          <p className="mb-5 whitespace-pre-line text-base leading-relaxed text-ink">
            {post.body}
          </p>
        ) : null}

        {/* Videos de YouTube */}
        {youtube.map((item) => {
          const embed = youtubeEmbedUrl(item.url);
          if (!embed) return null;
          return (
            <div
              key={item.id}
              className="mb-4 aspect-video w-full border border-rule bg-ink"
            >
              <iframe
                src={embed}
                title={item.label ?? post.title}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            </div>
          );
        })}

        {/* Videos subidos */}
        {videos.map((item) => (
          <video
            key={item.id}
            src={item.url}
            controls
            preload="metadata"
            className="mb-4 w-full border border-rule bg-ink"
          >
            Tu navegador no puede reproducir este video.
          </video>
        ))}

        {/* Fotos de las láminas.
            Son el contenido principal del cuaderno, así que se muestran lo más
            grandes que permita la ficha y con `object-contain`: recortar un
            dibujo técnico le quita justo lo que hay que ver. */}
        {images.length > 0 ? (
          <div className={`mb-4 grid gap-3 ${imageGrid(images.length)}`}>
            {images.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-4/3 border border-rule bg-sheet-sunk transition-colors hover:border-pine"
              >
                <Image
                  src={item.url}
                  alt={item.label ?? post.title}
                  fill
                  sizes={
                    images.length === 1
                      ? "(max-width: 1024px) 92vw, 560px"
                      : "(max-width: 1024px) 46vw, 280px"
                  }
                  className="object-contain"
                />
              </a>
            ))}
          </div>
        ) : null}

        {/* Enlaces externos */}
        {links.length > 0 ? (
          <ul className="flex flex-col gap-2 border-t border-rule pt-4">
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="datum inline-flex items-baseline gap-2 text-pine underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  <span aria-hidden>↗</span>
                  {item.label ?? item.url}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
