/**
 * Estado vacío: dice qué falta y quién lo llena, sin disculparse. El borde
 * discontinuo es el mismo trazo con el que se marca lo que aún no está.
 */
export default function EmptyState({
  title = "Todavía no hay nada trazado aquí",
  hint = "El contenido de esta sección se publica desde el panel del cuaderno.",
}: {
  title?: string;
  hint?: string;
}) {
  return (
    <div className="border-2 border-dashed border-rule bg-sheet/60 px-6 py-16 text-center">
      <p className="subhead mb-2 text-lg text-ink">{title}</p>
      <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-soft">
        {hint}
      </p>
    </div>
  );
}
