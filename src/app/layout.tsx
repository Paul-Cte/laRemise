import type { Metadata } from "next";
import { Geist, Geist_Mono, Tangerine } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const tangerine = Tangerine({
  weight: ["400", "700"],
  variable: "--font-tangerine",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fermedelabeoux.fr';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ferme de la Beoux | Gîtes à Montmaur, Hautes-Alpes",
    template: "%s | Ferme de la Beoux",
  },
  description: "Les hébergements de la Ferme de la Beoux à Montmaur (05400), au pied du Dévoluy : le gîte La Remise et La Roulotte. Ferme laitière, rando et ski.",
  keywords: ["gîte", "roulotte", "montmaur", "hautes-alpes", "location vacances", "montagne", "pic de bure", "ferme laitière", "dévoluy", "ferme de la beoux", "location saisonnière Hautes-Alpes"],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Ferme de la Beoux | Gîtes à Montmaur (Hautes-Alpes)",
    description: "Séjournez à la Ferme de la Beoux, au pied du Dévoluy : le gîte La Remise ou La Roulotte.",
    url: siteUrl,
    siteName: "Ferme de la Beoux",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ferme de la Beoux | Gîtes à Montmaur",
    description: "Le gîte La Remise et La Roulotte, au pied du Dévoluy à Montmaur (Hautes-Alpes).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${tangerine.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
