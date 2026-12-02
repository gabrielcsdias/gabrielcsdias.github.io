import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Instrument_Sans } from "next/font/google";

import { defaultLocale, getDictionary } from "@/i18n";
import { siteUrl, socials } from "@/lib/data";

import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "600"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600"],
  display: "swap",
});



export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export function generateMetadata(): Metadata {
  const dict = getDictionary(defaultLocale);

  const ogImage = {
    url: "/og.png",
    width: 1200,
    height: 630,
    alt: dict.meta.title,
  };

  return {
    metadataBase: new URL(siteUrl),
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
      locale: "pt_BR",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [ogImage.url],
    },
  };
}

function professionalServiceJsonLd() {
  const dict = getDictionary(defaultLocale);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: dict.footer.credit,
    url: siteUrl,
    description: dict.meta.description,
    email: "gc7601700@gmail.com",
    telephone: "+5551986398745",
    areaServed: { "@type": "Country", name: "Brasil" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Porto Alegre",
      addressRegion: "RS",
      addressCountry: "BR",
    },
    sameAs: [socials.github, socials.linkedin],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = defaultLocale === "pt" ? "pt-BR" : "en";

  return (
    <html
      lang={lang}
      className={`${anton.variable} ${instrumentSans.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Pré-hidratação do H1: esconde as palavras antes do GSAP assumir.
            Sem movimento reduzido nem JS, o H1 nasce visível. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('m-enter');}window.setTimeout(function(){d.classList.add('m-enter-done');},1200);}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceJsonLd()),
          }}
        />
        {children}
      </body>
    </html>
  );
}
