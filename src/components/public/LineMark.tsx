import { LINE_CLASS, type LineType } from "@/lib/site";

/**
 * Un trazo del vocabulario de líneas. Es la pieza atómica del sistema visual:
 * el patrón dice qué tipo de contenido hay al otro lado del enlace.
 */
export default function LineMark({
  line,
  className = "",
}: {
  line: LineType;
  className?: string;
}) {
  return <span aria-hidden className={`${LINE_CLASS[line]} ${className}`} />;
}
