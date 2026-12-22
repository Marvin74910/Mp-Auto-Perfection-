import type { Metadata, Viewport } from "next";
import type React from "react";
import { Inter, Montserrat } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { site } from "@/data/site";
import { localBusinessJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nettoyage intérieur auto & canapé à domicile (74, 01, 73) | MP Auto Perfection",
    template: "%s | MP Auto Perfection",
  },
  description: site.shortDescription,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true, email: true, address: false },
  keywords: [
    "nettoyage intérieur voiture à domicile",
    "nettoyage canapé à domicile",
    "nettoyage matelas",
    "nettoyage tapis",
    "Haute-Savoie",
    "Ain",
    "Savoie",
    "Saint-Germain-sur-Rhône",
    "Valserhône",
    "Bellegarde-sur-Valserine",
    "Annecy",
    "Rumilly",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    url: site.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Nettoyage à domicile",
  // Favicon PNG carré à URL fixe (public/favicon.png, 192×192 = multiple de 48 px, recommandé par Google).
  // /favicon.ico est ajouté automatiquement (app/favicon.ico). Déclarer `icons` désactive les liens automatiques
  // de app/icon.png et app/apple-icon.png : ils sont donc listés ici explicitement.
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <JsonLd data={localBusinessJsonLd()} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-champagne focus:px-4 focus:py-2 focus:text-onyx"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
