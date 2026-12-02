import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Privacy from "@/components/sections/Privacy";
import { LocaleProvider } from "@/i18n/provider";
import { defaultLocale, getDictionary } from "@/i18n";

export function generateMetadata(): Metadata {
  const dict = getDictionary(defaultLocale);

  return {
    title: `${dict.privacy.heading} | ${dict.footer.credit}`,
    description: dict.privacy.intro,
  };
}

export default function PrivacyPage() {
  return (
    <LocaleProvider>
      <Header />
      <main id="top">
        <Privacy />
      </main>
      <Footer />
    </LocaleProvider>
  );
}
