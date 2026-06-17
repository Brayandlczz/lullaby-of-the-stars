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
  metadataBase: new URL("https://yannie.dev"),

  title: {
    default: "Lullaby of the Stars",
    template: "%s | Lullaby of the Stars",
  },

  description:
    "An immersive web experience inspired by Arrullo de Estrellas by Zoé. Built with Next.js, React, TypeScript, Tailwind CSS, GSAP and Lenis.",

  keywords: [
    "Lullaby of the Stars",
    "Arrullo de Estrellas",
    "Zoé",
    "interactive experience",
    "immersive website",
    "scroll animation",
    "GSAP",
    "Lenis",
    "creative developer",
    "web animation",
    "three.js",
    "Next.js",
    "TypeScript",
    "portfolio project",
  ],

  authors: [
    {
      name: "Yannie.dev",
    },
  ],

  creator: "Yannie.dev",
  publisher: "Yannie.dev",

  openGraph: {
    title: "Lullaby of the Stars",
    description:
      "An immersive scrolling experience inspired by Arrullo de Estrellas by Zoé.",
    type: "website",
    locale: "en_US",
    siteName: "Lullaby of the Stars",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lullaby of the Stars",
    description:
      "An immersive scrolling experience inspired by Arrullo de Estrellas by Zoé.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-black text-white">
        {children}
      </body>
    </html>
  );
}