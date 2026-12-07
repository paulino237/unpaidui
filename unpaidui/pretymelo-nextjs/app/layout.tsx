import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "pretymelo — Générateur de Musique IA | Créer une Chanson en Ligne",
  description:
    "Générez de la musique et créez une chanson en ligne avec pretymelo : paroles personnalisées, voix IA réaliste et style musical en 30 secondes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="S_0dea_variable H2HC7W_variable APcu3a_variable light"
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="/vendor-next/static/chunks/3topbw72_y-lh.css"
        />
        <link rel="stylesheet" href="/vendor-css/emotion.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
