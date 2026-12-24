import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cv, github, linkedin } from "../data/profile";
import Globe from "./Globe";

const time = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit",
});

function LocalTime() {
  const [now, setNow] = useState(() => time.format());
  useEffect(() => {
    const timer = setInterval(() => setNow(time.format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="location"><MapPin size={16} /> Fès, Maroc <time>{now}</time></span>;
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="wrap heroGrid">
        <div className="intro">
          <div className="availability"><i /> En recherche de stage</div>
          <h1 id="name">Anass <em>Rjeb</em><span>.</span></h1>
          <p className="role">Cybersécurité &amp; développement web</p>
          <p id="about">
            Étudiant en licence de cybersécurité à la FST de Fès, je conçois des outils web
            et des simulations pour explorer les réseaux et leur sécurité.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              Voir mes projets <ArrowDown size={18} />
            </a>
            <a className="button" href={cv} download="CV_Anass_Rjeb.pdf">
              <Download size={17} /> Télécharger mon CV
            </a>
          </div>
        </div>
        <div className="heroArt">
          <Globe />
        </div>
      </div>
      <div className="wrap heroFoot">
        <div className="social">
          <a href={github} target="_blank" rel="noopener noreferrer">
            <FaGithub size={19} /> GitHub <ArrowUpRight size={14}/>
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={18} /> LinkedIn <ArrowUpRight size={14}/>
          </a>
        </div>
        <LocalTime/>
      </div>
    </section>
  );
}
