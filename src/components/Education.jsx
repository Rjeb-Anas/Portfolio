import { useRef } from "react";
import { Award, Maximize2, X } from "lucide-react";

const studies = [
  ["2026 – 2027", "Licence en cybersécurité", "Faculté des sciences et techniques de Fès", "En cours"],
  ["2024 – 2026", "DEUST en génie informatique", "Faculté des sciences et techniques de Fès", "Mention bien"],
  ["2023 – 2024", "Baccalauréat en sciences physiques", "Lycée Mazarin", "Mention bien"],
];

export default function Education() {
  const popup = useRef(null);
  const excerpt = import.meta.env.BASE_URL + "attestation-extrait.png";
  return (
    <section id="education" className="section">
      <div className="wrap">
        <h2>Parcours<span>.</span></h2>
        <div className="educationGrid">
          <ol className="timeline" aria-label="Formation">
            {studies.map(([years, title, school, grade]) => (
              <li key={years}>
                <div><span className="micro">{years}</span><span>{grade}</span></div>
                <h3>{title}</h3>
                <p>{school}</p>
              </li>
            ))}
          </ol>
          <article className="course" id="certification">
            <div className="courseHead">
              <Award size={26}/><span className="micro">Attestation de fin de cours</span>
            </div>
            <h3 lang="en">Introduction to Cybersecurity</h3>
            <p className="issuer">Cisco Networking Academy</p>
            <time dateTime="2026-12-17">17 décembre 2026</time>
            <p>Identification des menaces et des vulnérabilités courantes, protection des données personnelles et sécurité des organisations.</p>
            <button onClick={()=>popup.current.showModal()} aria-haspopup="dialog">
              Voir l’extrait de l’attestation <Maximize2 size={15}/>
            </button>
            <dialog ref={popup} aria-labelledby="courseTitle" onClick={event=>{
              if (event.target === popup.current) popup.current.close();
            }}>
              <div className="dialogHead">
                <strong id="courseTitle">Cisco Networking Academy · Extrait</strong>
                <button aria-label="Fermer" onClick={()=>popup.current.close()}><X size={20}/></button>
              </div>
              <img src={excerpt} alt="Attestation de réussite du cours Introduction to Cybersecurity délivrée à Anass Rjeb par Cisco Networking Academy."/>
              <a href={excerpt} target="_blank" rel="noopener noreferrer">Ouvrir l’extrait en grand <Maximize2 size={15}/></a>
            </dialog>
          </article>
        </div>
      </div>
    </section>
  );
}
