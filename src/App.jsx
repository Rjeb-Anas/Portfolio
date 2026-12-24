import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Opening from "./components/Opening";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useMotion from "./useMotion";

function showOpening() {
  return (!location.hash || location.hash === "#home") && !window.scrollY &&
    performance.getEntriesByType("navigation")[0]?.type !== "back_forward" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function App() {
  useMotion();
  const [opening, setOpening] = useState(showOpening);
  const finish = useCallback(() => setOpening(false), []);
  return (
    <>
      <div className={opening ? "entering" : ""} inert={opening}>
        <a className="skip" href="#projects">Aller aux projets</a>
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer replay={() => setOpening(true)} />
      </div>
      {opening && <Opening finish={finish} />}
    </>
  );
}
