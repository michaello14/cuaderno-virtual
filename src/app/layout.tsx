import type { Metadata, Viewport } from "next";
import { Chivo, DM_Mono, Petrona } from "next/font/google";

import { site } from "@/lib/site";

import "./globals.css";

/** Títulos: grotesca sólida de Omnibus-Type (Buenos Aires). */
const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Texto corrido: serif de la misma fundición. Las consultas son textos de
 * investigación y se leen mejor en serif que en una grotesca.
 */
const petrona = Petrona({
  variable: "--font-petrona",
  subsets: ["latin"],
  display: "swap",
});

/** Datos técnicos: códigos de lámina, fechas, contadores. */
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.subject}`,
    template: `%s · ${site.name}`,
  },
  description: `Planos, consultas y videos de apoyo de ${site.subject}. ${site.school} — ${site.author}, ${site.course}.`,
  authors: [{ name: site.author }],
  openGraph: {
    title: `${site.name} · ${site.subject}`,
    description: `Cuaderno virtual de ${site.subject} — ${site.school}.`,
    locale: "es_CO",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#edefec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  /**
   * Las variables de next/font van en <html>, no en <body>: los tokens de
   * `@theme` que las referencian (--font-body, --font-display, --font-mono)
   * se declaran en `:root`, y una custom property sólo puede resolver otra
   * que exista en el mismo elemento. Declarándolas en <body> quedarían sin
   * valor en `:root` y las tres familias caerían a la fuente del sistema.
   */
  return (
    <html
      lang="es"
      className={`${chivo.variable} ${petrona.variable} ${dmMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
