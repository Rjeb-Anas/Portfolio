import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cv, github, linkedin } from "../data/profile";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contactGrid">
        <div>
          <h2>Me <em>contacter</em><span>.</span></h2>
          <p>Je recherche un stage en cybersécurité ou en réseaux. Pour échanger sur une mission ou sur l’un de mes projets, écrivez-moi sur LinkedIn.</p>
        </div>
        <div className="contactActions">
          <a className="button primary" href={linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin size={18}/> M’écrire sur LinkedIn <ArrowUpRight size={17}/></a>
          <div>
            <a href={github} target="_blank" rel="noopener noreferrer"><FaGithub size={17}/> GitHub</a>
            <a href={cv} download="CV_Anass_Rjeb.pdf"><Download size={16}/> Télécharger mon CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
