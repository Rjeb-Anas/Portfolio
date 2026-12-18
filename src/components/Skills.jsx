import { ShieldCheck, Network, CodeXml, Database } from "lucide-react";

const domains = [
  [ShieldCheck, "Cybersécurité", "Vérification d’intégrité, cryptologie, protection des données et vulnérabilités web (XSS)."],
  [Network, "Réseaux", "Adressage IPv4, sous-réseaux, TCP/IP, VLAN et Spanning Tree Protocol (STP)."],
  [CodeXml, "Programmation", "PHP, JavaScript, C et C++. Interfaces web en HTML, CSS, React et Tailwind CSS."],
  [Database, "Données et systèmes", "Modélisation de bases de données, requêtes SQL sous MySQL et administration Linux et Windows."],
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <h2>Compétences<span>.</span></h2>
        <div className="domains">
          {domains.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon size={25} strokeWidth={1.7} aria-hidden="true"/>
              <h3>{title}</h3><p>{text}</p>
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
