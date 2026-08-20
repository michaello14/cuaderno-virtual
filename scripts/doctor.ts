import "../src/lib/load-env";

import { neon } from "@neondatabase/serverless";

/**
 * Diagnóstico de infraestructura: comprueba que las variables de entorno
 * apuntan a un proyecto de Neon vivo y que el esquema está aplicado.
 * Nunca imprime credenciales, solo el host y el estado.
 *
 *   npm run doctor
 */
async function main() {
  const url = process.env.DATABASE_URL;
  console.log("── Variables de entorno ──");
  for (const key of [
    "DATABASE_URL",
    "AUTH_SECRET",
    "ADMIN_USERNAME",
    "ADMIN_PASSWORD",
    "BLOB_READ_WRITE_TOKEN",
  ]) {
    const value = process.env[key];
    console.log(`  ${key.padEnd(22)} ${value ? "definida" : "FALTA"}`);
  }

  if (!url) {
    console.log("\nSin DATABASE_URL no se puede comprobar la base de datos.");
    return;
  }

  const host = new URL(url).host;
  console.log(`\n── Neon (${host}) ──`);

  const sql = neon(url);
  try {
    const [{ now }] = (await sql`select now() as now`) as { now: string }[];
    console.log(`  Conexión           OK (${now})`);
  } catch (error) {
    console.log(`  Conexión           FALLA — ${(error as Error).message}`);
    return;
  }

  const tables = (await sql`
    select table_name from information_schema.tables
    where table_schema = 'public' order by table_name
  `) as { table_name: string }[];
  const names = tables.map((t) => t.table_name);
  console.log(`  Tablas             ${names.length ? names.join(", ") : "ninguna (falta db:push)"}`);

  if (names.includes("users")) {
    const rows = (await sql`select username from users order by username`) as {
      username: string;
    }[];
    console.log(
      `  Administradores    ${rows.length ? rows.map((r) => r.username).join(", ") : "ninguno (falta db:seed)"}`,
    );
  }

  if (names.includes("posts")) {
    const rows = (await sql`
      select section, subsection, plano_slug, title, published from posts
      order by section, subsection, position
    `) as Record<string, unknown>[];
    console.log(`  Publicaciones      ${rows.length}`);
    for (const row of rows) {
      console.log(
        `    · [${row.section}/${row.subsection}${row.plano_slug ? `/${row.plano_slug}` : ""}] ${row.title}${row.published ? "" : " (borrador)"}`,
      );
    }
  }

  if (names.includes("post_media")) {
    const [{ count }] = (await sql`select count(*)::int as count from post_media`) as {
      count: number;
    }[];
    console.log(`  Adjuntos           ${count}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
