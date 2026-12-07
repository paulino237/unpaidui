import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCTURNE — Cinéma d’Auteur 4K HDR & Studio Indépendant",
  description:
    "La plateforme et le studio dédiés aux œuvres cinématographiques d'exception.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/vendor-css/3e5aujvbo39dz.css" />
        <link rel="stylesheet" href="/vendor-css/3qjvkbvly-ogz.css" />
        <link rel="stylesheet" href="/vendor-css/3_yew6wuzohaq.css" />
        <link rel="stylesheet" href="/vendor-css/1289q6nsknz0y.css" />
      </head>
      <body data-page-ready="true" className="antialiased bg-background text-foreground">{children}</body>
    </html>
  );
}
