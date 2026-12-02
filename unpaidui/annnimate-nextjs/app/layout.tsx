import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GSAP Motion Components for React & Vue | Annnimate",
  description:
    "Give any site award-level animation in minutes. The same GSAP animations we build for Coca-Cola and Powerade, ready for React, Vue and HTML.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/vendor-next/static/immutable/chunks/3e5aujvbo39dz.css" />
        <link rel="stylesheet" href="/vendor-next/static/immutable/chunks/3qjvkbvly-ogz.css" />
        <link rel="stylesheet" href="/vendor-next/static/immutable/chunks/3_yew6wuzohaq.css" />
        <link rel="stylesheet" href="/vendor-next/static/immutable/chunks/1289q6nsknz0y.css" />
      </head>
      <body className="antialiased bg-background text-foreground">{children}</body>
    </html>
  );
}
