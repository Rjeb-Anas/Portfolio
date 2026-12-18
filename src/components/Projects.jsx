
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Globe,
  Code2,
  Landmark,
  GraduationCap,
  Users,
  Monitor,
  ShieldCheck,
  Layers3,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Patrimoine",
    subtitle: "Cultural Heritage Platform",
    description:
      "Plateforme web consacrée à la découverte et à la valorisation du patrimoine culturel. Elle permet de consulter et de gérer les monuments, les villes, les pays, les catégories et les images.",
    technologies: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    icon: Landmark,
    theme: "amber",
    status: "En ligne",
    demo: "https://patrimoine.ct.ws/",
    github: null,
    featured: true,
  },
  {
    number: "02",
    title: "ESC",
    subtitle: "Electronic Science Conference",
    description:
      "Portail web pour une conférence scientifique. Il présente les informations de l'événement, le programme, les intervenants, les sessions et les actualités.",
    technologies: ["WordPress", "Elementor", "Smart Slider 3"],
    icon: GraduationCap,
    theme: "blue",
    status: "En ligne",
    demo: "https://studora.site.je/",
    github: null,
    featured: false,
  },
  {
    number: "03",
    title: "ClubConnect",
    subtitle: "Club Management Platform",
    description:
      "Application web dédiée à la gestion et à la mise en relation des clubs et de leurs membres. Consultez le site et le dépôt pour découvrir le projet.",
    technologies: ["JavaScript", "Web Development"],
    icon: Users,
    theme: "violet",
    status: "En ligne",
    demo: "https://clubconnect.site.je/",
    github: "https://github.com/Rjeb-Anas/ClubConnect",
    featured: false,
  },
  {
    number: "04",
    title: "Portfolio",
    subtitle: "Personal Portfolio",
    description:
      "Site personnel présentant mon parcours académique, mes compétences techniques, mes réalisations et mon évolution en cybersécurité et développement web.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    icon: Monitor,
    theme: "cyan",
    status: "En développement",
    demo: "https://rjeb-anas.github.io/Portfolio/",
    github: "https://github.com/Rjeb-Anas/Portfolio",
    featured: false,
  },
  {
    number: "05",
    title: "File Integrity Checker",
    subtitle: "Cybersécurité",
    description:
      "Cet outil détecte les différences entre deux fichiers, même si un seul octet a changé. PHP calcule et compare leurs empreintes SHA-256, puis affiche le résultat sans conserver les fichiers.",
    technologies: ["PHP", "JavaScript", "HTML", "CSS", "SHA-256"],
    icon: ShieldCheck,
    theme: "emerald",
    status: "En ligne",
    demo: "https://fic.ct.ws/",
    github: "https://github.com/Rjeb-Anas/FIC",
  },
];

const themes = {
  emerald: {
    background: "bg-emerald-50",
    color: "text-emerald-700",
    accent: "from-emerald-500/15 to-teal-400/5",
    border: "group-hover:border-emerald-200",
  },
  amber: {
    background: "bg-amber-50",
    color: "text-amber-700",
    accent: "from-amber-500/15 to-orange-400/5",
    border: "group-hover:border-amber-200",
  },
  blue: {
    background: "bg-blue-50",
    color: "text-blue-700",
    accent: "from-blue-500/15 to-indigo-400/5",
    border: "group-hover:border-blue-200",
  },
  violet: {
    background: "bg-violet-50",
    color: "text-violet-700",
    accent: "from-violet-500/15 to-purple-400/5",
    border: "group-hover:border-violet-200",
  },
  cyan: {
    background: "bg-cyan-50",
    color: "text-cyan-700",
    accent: "from-cyan-500/15 to-teal-400/5",
    border: "group-hover:border-cyan-200",
  },
};

function ProjectCard({ project, index }) {
  const Icon = project.icon;
  const theme = themes[project.theme];
  const wide = projects.length % 2 === 1 && index === projects.length - 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 ${theme.border} ${wide ? "md:col-span-2 md:flex-row" : ""}`}
    >
      {/* Visual header */}
      <div
        className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${theme.accent} bg-slate-50 ${wide ? "md:h-auto md:w-1/3" : ""}`}
      >
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-slate-300/70" />
          <div className="absolute -right-2 -top-10 h-44 w-44 rounded-full border border-slate-300/70" />
          <div className="absolute -bottom-28 -left-12 h-64 w-64 rounded-full border border-slate-300/50" />
        </div>

        <span className="absolute left-6 top-6 text-xs font-bold tracking-[0.2em] text-slate-400">
          PROJECT / {project.number}
        </span>

        <div
          className={`relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white bg-white/80 shadow-lg shadow-slate-200/40 backdrop-blur transition duration-500 group-hover:scale-110 group-hover:-rotate-3`}
        >
          <Icon size={42} strokeWidth={1.5} className={theme.color} />
        </div>

        <span className="absolute bottom-5 right-5 rounded-full border border-white bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {project.status}
        </span>
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col p-7">
        <div>
          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${theme.color}`}>
            {project.subtitle}
          </p>

          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-700">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-slate-500">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div className={wide ? "my-7" : "mt-7"}>
          <div className="mb-3 flex items-center gap-2">
            <Layers3 size={14} className="text-slate-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Stack technique
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 mt-7">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-xs font-bold !text-white transition hover:bg-cyan-700"
          >
            <Globe size={15} />
            Voir le projet
            <ArrowUpRight size={14} />
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-bold !text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              <FaGithub size={16} />
              Code source
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-100/40 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-100/40 blur-[100px]" />

      <div className="site-container relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-600" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">
              Portfolio / Réalisations
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Projets <span className="text-cyan-600">sélectionnés.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
                Une sélection de réalisations qui reflètent mon parcours,
                mes compétences techniques et mon intérêt pour les technologies.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm font-semibold text-slate-400">
              <FolderGit2 size={18} />
              <span>{String(projects.length).padStart(2, "0")} projets présentés</span>
            </div>
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* GitHub banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-2xl bg-slate-950 p-8 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-2 text-cyan-400">
                <Code2 size={17} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Open source & Development
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Découvrir mes autres réalisations.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Retrouvez mes dépôts, mes expérimentations et mes projets
                de développement sur GitHub.
              </p>
            </div>

            <a
              href="https://github.com/Rjeb-Anas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-bold !text-slate-900 transition hover:-translate-y-1 hover:bg-cyan-50"
            >
              <FaGithub size={19} />
              Visiter mon GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
