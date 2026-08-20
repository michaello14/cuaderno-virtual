import { del } from "@vercel/blob";

/**
 * Limpieza del almacenamiento. Cuando se borra o se edita una publicación,
 * los archivos que ya no referencia nadie deben salir también de Vercel Blob:
 * de lo contrario los videos huérfanos siguen consumiendo la cuota del plan.
 *
 * Solo se borran URLs del propio store (`*.public.blob.vercel-storage.com`),
 * nunca enlaces externos ni videos de YouTube.
 */

const BLOB_HOST_SUFFIX = ".public.blob.vercel-storage.com";

/** ¿Esta URL es un archivo subido a nuestro Vercel Blob? */
export function isBlobUrl(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(BLOB_HOST_SUFFIX);
  } catch {
    return false;
  }
}

/**
 * Borra del store las URLs indicadas. Nunca lanza: un fallo al limpiar no
 * debe tumbar la operación principal (borrar o guardar la publicación).
 */
export async function deleteBlobs(urls: string[]): Promise<void> {
  const targets = [...new Set(urls.filter(isBlobUrl))];
  if (targets.length === 0) return;
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;

  try {
    await del(targets);
  } catch (error) {
    console.error("[blob] no se pudieron borrar los archivos:", error);
  }
}
