import { useState } from "react";
import { ArrowDown, Download, MapPin, Pause, Play } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cv, github, linkedin } from "../data/profile";
import Shield from "./Shield";

export default function Hero() {
  const [still, setStill] = useState(false);
  const label = still ? "Relancer les animations d’accueil" : "Mettre les animations d’accueil en pause";
  return (
    <section id="home" className="hero" data-still={still}>
      <div className="wrap heroGrid">
        <div className="intro">
          <span className="availability"><i/> En recherche de stage</span>
          <h1>Anass Rjeb<span>.</span></h1>
          <p className="role">Cybersécurité &amp; développement web</p>
          <p id="about">Étudiant en licence de cybersécurité à la FST de Fès, je développe des applications web et j’explore la sécurité des réseaux à travers des projets pratiques.</p>
          <div className="actions">
            <a className="button primary" href="#projects">Voir mes projets <ArrowDown size={17}/></a>
            <a className="button" href={cv} download="CV_Anass_Rjeb.pdf"><Download size={17}/> Télécharger le CV</a>
          </div>
          <div className="social">
            <a href={github} target="_blank" rel="noopener noreferrer"><FaGithub/> GitHub</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin/> LinkedIn</a>
            <span><MapPin/> Fès, Maroc</span>
          </div>
        </div>
        <Shield/>
        <button className="motionToggle" aria-label={label} title={label} onClick={() => setStill(value => !value)}>
          {still ? <Play size={15}/> : <Pause size={15}/>}
        </button>
      </div>
    </section>
  );
}
