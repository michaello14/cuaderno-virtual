import "../src/lib/load-env";

/** Prueba de humo del login: nunca imprime la contraseña. */
const BASE = process.env.TEST_BASE_URL ?? "http://localhost:3111";
const jar = new Map<string, string>();

function saveCookies(res: Response) {
  for (const raw of res.headers.getSetCookie?.() ?? []) {
    const [pair] = raw.split(";");
    const idx = pair.indexOf("=");
    jar.set(pair.slice(0, idx).trim(), pair.slice(idx + 1).trim());
  }
}
const cookieHeader = () =>
  [...jar].map(([k, v]) => `${k}=${v}`).join("; ");

async function main() {
  // 1. CSRF
  let res = await fetch(`${BASE}/api/auth/csrf`);
  saveCookies(res);
  const { csrfToken } = (await res.json()) as { csrfToken: string };
  console.log(`1. CSRF                       ${res.status} ${csrfToken ? "token OK" : "SIN TOKEN"}`);

  // 2. Credenciales incorrectas
  res = await fetch(`${BASE}/api/auth/callback/credentials`, {
    method: "POST",
    redirect: "manual",
    headers: { "content-type": "application/x-www-form-urlencoded", cookie: cookieHeader() },
    body: new URLSearchParams({ csrfToken, username: "admin", password: "clave-que-no-es" }),
  });
  const badLocation = res.headers.get("location") ?? "";
  console.log(`2. Contraseña incorrecta      ${res.status} ${badLocation.includes("error") ? "RECHAZADA (ok)" : "ACEPTADA (¡mal!)"}`);

  // 3. Credenciales correctas
  res = await fetch(`${BASE}/api/auth/callback/credentials`, {
    method: "POST",
    redirect: "manual",
    headers: { "content-type": "application/x-www-form-urlencoded", cookie: cookieHeader() },
    body: new URLSearchParams({
      csrfToken,
      username: process.env.ADMIN_USERNAME ?? "admin",
      password: process.env.ADMIN_PASSWORD ?? "",
    }),
  });
  saveCookies(res);
  const hasSession = [...jar.keys()].some((k) => k.includes("session-token"));
  console.log(`3. Credenciales correctas     ${res.status} ${hasSession ? "sesión creada" : "SIN SESIÓN"}`);

  // 4. /admin con sesión
  res = await fetch(`${BASE}/admin`, { headers: { cookie: cookieHeader() }, redirect: "manual" });
  const html = res.status === 200 ? await res.text() : "";
  console.log(`4. /admin con sesión          ${res.status} ${html.includes("Publicaciones") ? "panel visible" : res.headers.get("location") ?? ""}`);

  // 5. /admin sin sesión
  res = await fetch(`${BASE}/admin`, { redirect: "manual" });
  console.log(`5. /admin sin sesión          ${res.status} -> ${(res.headers.get("location") ?? "").replace(BASE, "")}`);

  // 6. /api/upload sin sesión (no debe emitir token de subida)
  const uploadBody = JSON.stringify({
    type: "blob.generate-client-token",
    payload: {
      pathname: "prueba.jpg",
      callbackUrl: `${BASE}/api/upload`,
      clientPayload: null,
      multipart: false,
    },
  });

  res = await fetch(`${BASE}/api/upload`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: uploadBody,
  });
  console.log(`6. /api/upload sin sesión     ${res.status} ${res.status >= 400 ? "bloqueado (ok)" : "¡ABIERTO!"}`);

  // 7. Con sesión sí debe emitir token: comprueba que Vercel Blob está conectado.
  res = await fetch(`${BASE}/api/upload`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie: cookieHeader() },
    body: uploadBody,
  });
  const uploadText = await res.text();
  const blobOk = res.status === 200 && uploadText.includes("clientToken");
  console.log(
    `7. Almacenamiento de archivos ${res.status} ${
      blobOk ? "Blob conectado" : "SIN BLOB"
    }`,
  );

  // Cuando falla, el mensaje del servidor dice exactamente qué falta.
  if (!blobOk) {
    let detalle = uploadText.slice(0, 200);
    try {
      const parsed = JSON.parse(uploadText) as { error?: string };
      if (parsed.error) detalle = parsed.error;
    } catch {
      // Respuesta no-JSON: se muestra tal cual.
    }
    console.log(`   └─ ${detalle}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
