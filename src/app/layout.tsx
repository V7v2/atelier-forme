import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://atelier-forme-blush.vercel.app"),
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Inter:wght@300;400;500&display=swap"
        />
      </head>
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
