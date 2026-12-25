import {
  ArrowLeftRight, ArrowUpRight, Bug, Cable, CodeXml, Database, FileCheck2,
  Fingerprint, Globe, KeyRound, LockKeyhole, Network, ShieldCheck,
  TableProperties, Waypoints, Workflow, Wrench,
} from "lucide-react";
import { FaCss3Alt, FaHtml5, FaPhp, FaWindows } from "react-icons/fa";
import {
  SiC, SiCisco, SiCplusplus, SiGit, SiGithub, SiJavascript, SiLinux,
  SiMysql, SiReact, SiTailwindcss, SiXampp,
} from "react-icons/si";
import { TbFileTypeSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { github } from "../data/profile";

const domains = [
  {
    id: "security",
    title: "Cybersécurité",
    mark: ShieldCheck,
    project: "File Integrity Checker",
    href: "#projet-fic",
    skills: [
      ["Intégrité des fichiers", FileCheck2, "green", "bounce"],
      ["Hachage SHA-256", Fingerprint, "violet", "scan"],
      ["Chiffrement", KeyRound, "amber", "turn"],
      ["Protection des données", LockKeyhole, "blue", "lock"],
      ["Failles XSS", Bug, "red", "tilt"],
    ],
  },
  {
    id: "network",
    title: "Réseaux",
    mark: Network,
    project: "Simulateur VLAN & STP",
    href: "#projet-stp",
    skills: [
      ["IPv4 et IPv6", Globe, "blue", "flip"],
      ["Sous-réseaux", Waypoints, "violet", "turn"],
      ["TCP/IP", ArrowLeftRight, "green", "slide"],
      ["VLAN", Cable, "amber", "tilt"],
      ["STP", Workflow, "blue", "bounce"],
    ],
  },
  {
    id: "code",
    title: "Programmation",
    mark: CodeXml,
    project: "Cours SSH & Telnet",
    href: "#projet-ssh",
    skills: [
      ["PHP", FaPhp, "php", "tilt"],
      ["JavaScript", SiJavascript, "js", "flip"],
      ["C", SiC, "c", "bounce"],
      ["C++", SiCplusplus, "cpp", "turn"],
      ["HTML", FaHtml5, "html", "tilt"],
      ["CSS", FaCss3Alt, "css", "bounce"],
      ["React", SiReact, "react", "spin"],
      ["Tailwind CSS", SiTailwindcss, "tailwind", "slide"],
    ],
  },
  {
    id: "data",
    title: "Données et systèmes",
    mark: Database,
    project: "Patrimoine",
    href: "#projet-patrimoine",
    skills: [
      ["Modélisation", TableProperties, "violet", "flip"],
      ["SQL", TbFileTypeSql, "red", "scan"],
      ["MySQL", SiMysql, "mysql", "tilt"],
      ["Linux", SiLinux, "ink", "bounce"],
      ["Windows", FaWindows, "windows", "flip"],
    ],
  },
  {
    id: "tools",
    title: "Outils",
    mark: Wrench,
    project: "Code du portfolio",
    href: github + "/Portfolio",
    skills: [
      ["Git", SiGit, "git", "turn"],
      ["GitHub", SiGithub, "ink", "tilt"],
      ["VS Code", VscVscode, "vscode", "flip"],
      ["Cisco Packet Tracer", SiCisco, "cisco", "scan"],
      ["XAMPP", SiXampp, "xampp", "spin"],
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skillsTitle">
      <div className="wrap">
        <div className="skillsIntro">
          <div>
            <p className="skillsEyebrow">Compétences techniques · 5 domaines</p>
            <h2 id="skillsTitle">Compétences <em>en pratique</em><span>.</span></h2>
          </div>
          <p>Cybersécurité, réseaux et développement web, avec des compétences mises en pratique dans mes projets et mes cours interactifs.</p>
        </div>
        <div className="domains" aria-label="Domaines de compétences">
          {domains.map(({ id, title, mark: Mark, project, href, skills }, index) => (
            <article key={id} id={"skill-" + id} aria-labelledby={"skill-title-" + id}
              className={"domainCard" + (index === 0 ? " skillsFeature" : "")}>
              <div className="domainTitle">
                <Mark size={30} strokeWidth={1.65} aria-hidden="true"/>
                <h3 id={"skill-title-" + id}>{title}</h3>
                <span className="domainIndex">{String(index + 1).padStart(2, "0")} <span aria-hidden="true">/</span> 05</span>
                <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
                  <span>Projet en pratique</span> <span>{project}</span> <ArrowUpRight size={15}/>
                </a>
              </div>
              <ul className="skillList" aria-label={"Compétences " + title} style={{ "--count": skills.length }}>
                {skills.map(([label, Logo, color, motion], index) => (
                  <li key={label} style={{ "--order": index, "--motion": motion }}>
                    <span className={"skillLogo " + color} aria-hidden="true">
                      <Logo size={30}/>
                    </span>
                    <span className="skillName">{label}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
