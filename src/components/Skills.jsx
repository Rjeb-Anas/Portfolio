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
    <section className="section skills" id="skills">
      <div className="wrap">
        <h2>Compétences<span>.</span></h2>
        <div className="domains">
          {domains.map(({ title, mark: Mark, project, href, skills }) => (
            <article key={title}>
              <div className="domainTitle">
                <Mark size={30} strokeWidth={1.65} aria-hidden="true"/>
                <h3>{title}</h3>
                <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
                  {project} <ArrowUpRight size={15}/>
                </a>
              </div>
              <ul className="skillList" style={{ "--count": skills.length }}>
                {skills.map(([label, Logo, color, motion], index) => (
                  <li key={label} style={{ "--order": index, "--motion": motion }}>
                    <span className={"skillLogo " + color} aria-hidden="true">
                      <Logo size={30}/>
                    </span>
                    {label}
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
