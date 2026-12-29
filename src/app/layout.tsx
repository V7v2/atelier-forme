import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ATELIER FORME — Contemporary Architecture & Interiors",
    template: "%s | ATELIER FORME",
  },
  description:
    "Atelier Forme is a conceptual contemporary residential architecture and interiors studio rooted in Hyderabad with an international design sensibility. Form follows feeling.",
  openGraph: {
    title: "ATELIER FORME — Contemporary Architecture & Interiors",
    description:
      "Conceptual residential architecture and interiors studio rooted in Hyderabad. Form follows feeling.",
    type: "website",
    locale: "en_IN",
    siteName: "ATELIER FORME",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2 focus:text-obsidian type-label"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
