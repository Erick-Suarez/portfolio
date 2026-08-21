import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ericksuarez.com"),
  title: "Erick Suarez — Software Engineer & Product Thinker",
  description:
    "Software engineer Erick Suarez has scaled financial systems at Coinbase, improved ML infrastructure at Google, and built a venture-backed product from zero.",
  openGraph: {
    title: "Erick Suarez — Software Engineer & Product Thinker",
    description: "High-scale systems, measurable impact, and product thinking.",
    url: "https://ericksuarez.com",
    siteName: "Erick Suarez",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Erick Suarez — Software Engineer and Product Thinker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Erick Suarez — Software Engineer & Product Thinker",
    description: "High-scale systems, measurable impact, and product thinking.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
