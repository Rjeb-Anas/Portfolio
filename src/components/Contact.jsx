import { ArrowUpRight, Download, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cv, github, linkedin } from "../data/profile";
import LocalTime from "./LocalTime";

function PaperPlane() {
  return (
    <svg className="flight" viewBox="0 0 360 116" aria-hidden="true">
      <path className="flightPath" fill="none" stroke="currentColor"
        strokeLinecap="round" strokeDasharray="4 7"
        d="M7 74C50 106 165 108 166 55C167 13 104 23 123 62C141 98 214 105 274 59" />
      <circle cx="7" cy="74" r="4" fill="var(--accent)" />
      <g className="plane">
        <path fill="#b3330a" d="M290 51 297 82 352 6Z" />
        <path fill="#ffac7b" d="m297 82 7-26 48-50Z" />
        <path fill="#ff773b" d="m260 40 92-34-62 45Z" />
        <path fill="#f35117" d="M352 6 328 75 300 56Z" />
      </g>
    </svg>
  );
}

const contactLinks = [
  { title: "LinkedIn", action: "M’envoyer un message", href: linkedin, icon: FaLinkedin },
  { title: "GitHub", action: "Explorer mes projets", href: github, icon: FaGithub },
  { title: "Mon CV", action: "Télécharger le PDF", href: cv, icon: FileText, file: "CV_Anass_Rjeb.pdf" },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contactTitle">
      <div className="wrap contactGrid">
        <div className="contactIntro">
          <div className="availability"><i /> En recherche de stage</div>
          <h2 id="contactTitle">Me <em>contacter</em><span>.</span></h2>
          <p>Une offre de stage en cybersécurité ou en réseaux ? Une question sur mes projets ? Écrivez‑moi sur LinkedIn.</p>
          <div className="contactLocation">
            <LocalTime />
            <PaperPlane />
          </div>
        </div>
        <ul className="contactActions">
          {contactLinks.map(({ title, action, href, icon: Icon, file }) => (
            <li key={title}>
              <a href={href} download={file} target={file ? undefined : "_blank"}
                rel={file ? undefined : "noopener noreferrer"}>
                <span className="contactIcon"><Icon size={26} aria-hidden="true" /></span>
                <span className="contactLabel">
                  <strong>{title}</strong>
                  <span>{action}</span>
                </span>
                <span className="contactArrow" aria-hidden="true">
                  {file ? <Download size={20}/> : <ArrowUpRight size={22}/>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
