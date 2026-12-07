import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NuxCine — Agence créative à Québec | Design, Web, Vidéo & Marketing",
  description:
    "NuxCine est une agence de communication qui accompagne les entreprises dans la conception de produits numériques innovants, créatifs et inspirants, ainsi que dans l’élaboration de stratégies marketing et de développement de la notoriété.",
  openGraph: {
    title: "NuxCine",
    description:
      "NuxCine est une agence de communication qui accompagne les entreprises dans la conception de produits numériques innovants, créatifs et inspirants, ainsi que dans l’élaboration de stratégies marketing et de développement de la notoriété.",
    images: ["/images/external/6a6e5f0cbc1f18a8b1f2f90d_Frame_94.png"],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/images/favicon.png", sizes: "32x32", media: "(prefers-color-scheme: light)" },
      { url: "/images/favicon-dark.png", sizes: "32x32", media: "(prefers-color-scheme: dark)" },
      { url: "/images/favicon-48.png", sizes: "48x48" },
      { url: "/images/webclip-192.png", sizes: "192x192" },
    ],
    apple: [{ url: "/images/webclip-180.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-FR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Exo:ital,wght@0,100..900;1,100..900&family=Great+Vibes&family=Inconsolata:wght@400;700&family=Monoton&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Oswald:wght@200..700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Varela&family=Varela+Round&display=swap"
        />
        <link href="/css/normalize.css" rel="stylesheet" type="text/css" />
        <link href="/css/webflow.css" rel="stylesheet" type="text/css" />
        <link href="/css/nuxcine-agency-staging.webflow.css" rel="stylesheet" type="text/css" />
        <link href="/css/nuxcine-enhance.css" rel="stylesheet" type="text/css" />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
