import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import ScrollReveal from "@/components/ScrollReveal";
import About from "@/components/sections/About";
import Companies from "@/components/sections/Companies";
import Contact from "@/components/sections/Contact";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import { LocaleProvider } from "@/i18n/provider";

export default function Home() {
  return (
    <LocaleProvider>
      <ProgressBar />
      <ScrollReveal />
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <About />
        <Companies />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </LocaleProvider>
  );
}
