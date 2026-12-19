import Navbar from "./components/Navbar";
import Opening from "./components/Opening";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useMotion from "./useMotion";

export default function App() {
  useMotion();
  return (
    <>
      <a className="skip" href="#projects">Aller aux projets</a>
      <Opening />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
