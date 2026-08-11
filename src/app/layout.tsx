import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";

import { defaultLocale, getDictionary } from "@/i18n";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#131313",
  colorScheme: "dark",
};

export function generateMetadata(): Metadata {
  const dict = getDictionary(defaultLocale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    icons: {
      icon: "/favicon-g.svg",
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      siteName: dict.meta.title,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = defaultLocale === "pt" ? "pt-BR" : "en";

  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
