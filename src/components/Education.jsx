import { useRef } from "react";
import {
  Atom, Award, Cpu, Download, ExternalLink, Maximize2, ShieldCheck, X,
} from "lucide-react";
import { SiCisco } from "react-icons/si";
import { cv } from "../data/profile";

const faculty = "Faculté des sciences et techniques de Fès";
const studies = [
  { start: 2023, end: 2024, degree: "Baccalauréat", field: "sciences physiques", school: "Lycée Mazarin", icon: Atom, grade: "Mention bien" },
  { start: 2024, end: 2026, degree: "DEUST", field: "génie informatique", school: faculty, icon: Cpu, grade: "Mention bien" },
  { start: 2026, end: 2027, degree: "Licence", field: "cybersécurité", school: faculty, icon: ShieldCheck, current: true },
];

const certificate = import.meta.env.BASE_URL + "Cisco-Introduction-to-Cybersecurity";

function Certificate() {
  const popup = useRef(null);
  const open = () => popup.current.showModal();
  return (
    <article className="course" id="certification" aria-labelledby="certificateName">
      <div className="courseInfo">
        <div className="courseHead">
          <SiCisco size={54} aria-hidden="true" />
          <span>Cisco Networking Academy</span>
          <time dateTime="2026-12-17">17 décembre 2026</time>
        </div>
        <h3 lang="en" id="certificateName">Introduction to Cybersecurity</h3>
        <p>Ce cours porte sur les menaces informatiques, la protection des données personnelles et la sécurité des organisations.</p>
        <div className="courseActions">
          <button onClick={open} aria-haspopup="dialog">
            <Maximize2 size={15} /> Voir l’attestation
          </button>
          <a href={certificate + ".pdf"} download="Cisco-Introduction-to-Cybersecurity.pdf">
            <Download size={16} /> Télécharger le PDF
          </a>
        </div>
      </div>
      <div className="certificateArt" aria-hidden="true">
        <svg className="certificateWaves" viewBox="0 0 600 320" fill="none">
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse key={i} cx="310" cy="160" rx={344 - 6 * i} ry={128 - 2 * i}
              transform={"rotate(" + (i * 2 - 37) + " 310 160)"} />
          ))}
        </svg>
      </div>
      <button className="certificatePreview" aria-label="Agrandir l’attestation Cisco" aria-haspopup="dialog" onClick={open}>
        <img width="1584" height="1224" loading="lazy" src={certificate + ".png"} alt="" />
      </button>
      <dialog ref={popup} aria-labelledby="courseTitle" onClick={event => {
        if (event.target === popup.current) popup.current.close();
      }}>
        <div className="dialogHead">
          <strong id="courseTitle">Cisco Networking Academy</strong>
          <button aria-label="Fermer l’attestation" onClick={() => popup.current.close()}><X size={20}/></button>
        </div>
        <img loading="lazy" src={certificate + ".png"} alt="Attestation de fin de cours Introduction to Cybersecurity délivrée à Anass Rjeb le 17 décembre 2026 par Cisco Networking Academy, avec le QR code de vérification."/>
        <div className="certificateLinks">
          <a href={certificate + ".pdf"} target="_blank" rel="noopener noreferrer">Ouvrir le PDF <ExternalLink size={15}/></a>
          <a href={certificate + ".pdf"} download>Télécharger <Download size={15}/></a>
        </div>
      </dialog>
    </article>
  );
}

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="educationTitle">
      <div className="wrap">
        <div className="educationHead">
          <h2 id="educationTitle">Parcours <em>académique</em><span>.</span></h2>
          <a className="cvLink" href={cv} download="CV_Anass_Rjeb.pdf"><Download size={17}/> Télécharger mon CV</a>
        </div>
        <ol className="timeline" aria-label="Formation">
          {studies.map(({ start, end, degree, field, school, icon: Icon, grade, current }, i) => (
            <li key={degree} aria-current={current ? "step" : undefined} style={{ "--step": i }}>
              <span className="milestone" aria-hidden="true"><Icon size={26} strokeWidth={1.65}/></span>
              <div className="studyPeriod">
                <span className="years"><time>{start}</time> – <time>{end}</time></span>
                {current
                  ? <span className="progressLabel">En cours</span>
                  : <span className="grade"><Award aria-hidden="true" size={15}/>{grade}</span>}
              </div>
              <h3>{degree} <span>en {field}</span></h3>
              <p>{school}</p>
            </li>
          ))}
        </ol>
        <Certificate />
      </div>
    </section>
  );
}
