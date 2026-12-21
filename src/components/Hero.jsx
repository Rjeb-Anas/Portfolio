import { ArrowDown, Download, MapPin, RotateCcw } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cv, github, linkedin } from "../data/profile";
import Sculpture from "./Sculpture";

export default function Hero({ replay }) {
  return (
    <section id="home" className="hero">
      <div className="wrap heroGrid">
        <div className="intro">
          <span className="availability">
            <i /> En recherche de stage
          </span>
          <h1>
            Anass Rjeb<span>.</span>
          </h1>
          <p className="role">
            Cybersécurité <span>&amp;</span> développement web
          </p>
          <p id="about">
            Étudiant en licence de cybersécurité à la FST de Fès, je développe des applications web et des
            simulations interactives pour expliquer la sécurité des réseaux.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              Voir mes projets <ArrowDown size={18} />
            </a>
            <a className="button" href={cv} download="CV_Anass_Rjeb.pdf">
              <Download size={17} /> Télécharger le CV
            </a>
          </div>
        </div>
        <Sculpture />
      </div>
      <div className="wrap baseLine">
        <div className="social">
          <a href={github} target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <span>
            <MapPin /> Fès, Maroc
          </span>
        </div>
        <button onClick={replay}>
          <RotateCcw size={16} /> Rejouer l’intro
        </button>
      </div>
    </section>
  );
}
