import { ShieldCheck, Network, CodeXml, Database, ArrowUpRight } from "lucide-react";

const domains = [
  [ShieldCheck, "Cybersécurité", "Vérification d’intégrité, chiffrement, protection des données et étude des failles XSS.", "fic", "File Integrity Checker"],
  [Network, "Réseaux", "Adressage IPv4 et IPv6, calcul de sous-réseaux, TCP/IP, VLAN et protocole STP.", "stp", "Simulateur VLAN & STP"],
  [CodeXml, "Programmation", "PHP, JavaScript, C et C++. Interfaces web en HTML, CSS, React et Tailwind CSS.", "ssh", "Cours SSH & Telnet"],
  [Database, "Données et systèmes", "Modélisation de bases de données, requêtes SQL avec MySQL et administration Linux et Windows.", "patrimoine", "Patrimoine"],
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <h2>Compétences<span>.</span></h2>
        <div className="domains">
          {domains.map(([Icon, title, text, id, project]) => (
            <article key={title}>
              <Icon size={27} strokeWidth={1.6} aria-hidden="true"/>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href={"#projet-" + id}>{project} <ArrowUpRight size={15}/></a>
            </article>
          ))}
        </div>
        <div className="tools">
          <b>Outils</b>
          <ul>{["Git", "GitHub", "VS Code", "Cisco Packet Tracer", "XAMPP"].map(tool => <li key={tool}>{tool}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
