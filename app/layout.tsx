import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const siteUrl = "https://zahava-portfolio-kappa.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zahava Kallus | Graphic Design",
  description: "Portfolio of graphic design, print, and digital projects.",
  icons: "/zahava.svg",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Zahava Kallus | Graphic Design",
    description: "Portfolio of graphic design, print, and digital projects.",
    siteName: "Zahava Kallus",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Zahava Kallus portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zahava Kallus | Graphic Design",
    description: "Portfolio of graphic design, print, and digital projects.",
    images: [`${siteUrl}/og-image.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
