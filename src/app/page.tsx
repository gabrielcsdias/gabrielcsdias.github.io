import { cookies } from "next/headers";

import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const dict = getDictionary(locale);

  return (
    <main className="min-h-screen">
      <Background />
      <Header dict={dict} locale={locale} />
      <Hero dict={dict} locale={locale} />
      <About dict={dict} />
      <Experience dict={dict} />
      <Projects dict={dict} />
      <Contact dict={dict} />
      <Footer dict={dict} />
    </main>
  );
}
