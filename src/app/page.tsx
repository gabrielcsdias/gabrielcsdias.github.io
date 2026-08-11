import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import { LocaleProvider } from "@/i18n/provider";

export default function Home() {
  return (
    <main className="min-h-screen">
      <LocaleProvider>
        <Background />
        <Header />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </LocaleProvider>
    </main>
  );
}
