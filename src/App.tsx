import { useEffect } from "react";
import Lenis from "lenis";
import { useTranslation } from "react-i18next";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Services from "./components/Services";
import TechBand from "./components/TechBand";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  const { t } = useTranslation();
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ lerp: 0.12, anchors: true });
    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#conteudo">{t("nav.skip")}</a>
      <Nav />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Projects />
        <Research />
        <Services />
        <TechBand />
        <About />
      </main>
      <Footer />
    </>
  );
}
