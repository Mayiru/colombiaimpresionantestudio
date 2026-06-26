import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colombia Impresionante Studio | Marketing Digital para Turismo Colombiano",
  description: "Gestión de redes sociales, producción de contenido y sitios web para negocios turísticos y PYMEs colombianas. Más de 600K vistas orgánicas. Sin pauta. Resultados reales.",
  keywords: ["community manager Colombia", "marketing digital turismo Colombia", "gestión redes sociales Bogotá", "content creator Colombia", "agencia marketing turístico", "TikTok Instagram negocios Colombia", "contenido orgánico turismo", "presencia digital Colombia"],
  authors: [{ name: "Colombia Impresionante Studio" }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://colombiaimpresionante.studio",
    title: "Colombia Impresionante Studio | Marketing Digital para Turismo Colombiano",
    description: "Gestión de redes sociales y contenido orgánico para negocios turísticos colombianos. +600K vistas. Resultados reales sin pauta.",
    siteName: "Colombia Impresionante Studio",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Colombia Impresionante Studio" }],
  },
  twitter: { card: "summary_large_image", title: "Colombia Impresionante Studio", description: "Marketing digital para turismo colombiano. Contenido orgánico que sí funciona." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  metadataBase: new URL("https://colombiaimpresionante.studio"),
  alternates: { canonical: "https://colombiaimpresionante.studio" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
