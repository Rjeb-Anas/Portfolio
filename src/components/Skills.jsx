
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  Network,
  Database,
  Terminal,
  Wrench,
  Lock,
  Globe,
  Server,
  GitBranch,
  Monitor,
  Cpu,
} from "lucide-react";

const skillCategories = [
  {
    title: "Cybersécurité",
    subtitle: "Security & Protection",
    icon: ShieldCheck,
    color: "text-cyan-700",
    background: "bg-cyan-50",
    skills: [
      "Fondamentaux de la cybersécurité",
      "Sécurité des systèmes",
      "Analyse des vulnérabilités",
      "Contrôle des accès",
    ],
  },
  {
    title: "Développement Web",
    subtitle: "Frontend & Backend",
    icon: Code2,
    color: "text-blue-700",
    background: "bg-blue-50",
    skills: [
      "HTML / CSS",
      "JavaScript",
      "React.js",
      "PHP",
      "Tailwind CSS",
    ],
  },
  {
    title: "Réseaux informatiques",
    subtitle: "Networking & Infrastructure",
    icon: Network,
    color: "text-violet-700",
    background: "bg-violet-50",
    skills: [
      "Adressage IPv4",
      "VLAN",
      "STP",
      "Routage",
      "Configuration réseau",
    ],
  },
  {
    title: "Bases de données",
    subtitle: "Database Management",
    icon: Database,
    color: "text-emerald-700",
    background: "bg-emerald-50",
    skills: [
      "MySQL",
      "SQL",
      "Modélisation des données",
      "Requêtes SQL",
    ],
  },
];

const tools = [
  { name: "VS Code", icon: Monitor },
  { name: "Git & GitHub", icon: GitBranch },
  { name: "Linux", icon: Terminal },
  { name: "Cisco Packet Tracer", icon: Network },
  { name: "XAMPP", icon: Server },
  { name: "Windows", icon: Cpu },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden bg-[#f8fafc]"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-100/50 blur-[100px]" />

      <div className="site-container relative z-10 mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <Wrench size={15} />
            Mes compétences
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Mon expertise <span className="text-cyan-600">technique</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Les technologies, concepts et outils que j'utilise et que je
            développe au fil de mon parcours académique et de mes projets.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-8"
              >
                {/* Category header */}
                <div className="mb-7 flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.background}`}
                  >
                    <Icon size={27} className={category.color} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-black text-slate-900">
              Outils & <span className="text-cyan-600">technologies</span>
            </h3>

            <p className="mt-3 text-sm text-slate-500">
              Environnements et outils utilisés dans mes projets.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
                >
                  <Icon size={27} className="text-cyan-700" />

                  <span className="text-center text-xs font-bold text-slate-700">
                    {tool.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Learning note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-cyan-100 bg-cyan-50/70 px-6 py-6 text-center sm:flex-row sm:text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
            <Lock size={22} className="text-cyan-700" />
          </div>

          <div>
            <h4 className="font-bold text-slate-900">
              En constante évolution
            </h4>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Je continue à approfondir mes connaissances et à découvrir de
              nouvelles technologies à travers la pratique.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
