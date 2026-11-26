
import { motion } from "framer-motion";
import {
  UserRound,
  ShieldCheck,
  Code2,
  Network,
  GraduationCap,
  Target,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const interests = [
  {
    icon: ShieldCheck,
    title: "Cybersécurité",
    description:
      "Sécurité des systèmes, protection des données et analyse des vulnérabilités.",
    color: "text-cyan-700",
    background: "bg-cyan-50",
  },
  {
    icon: Code2,
    title: "Développement Web",
    description:
      "Conception d'applications web modernes, fonctionnelles et responsives.",
    color: "text-blue-700",
    background: "bg-blue-50",
  },
  {
    icon: Network,
    title: "Réseaux informatiques",
    description:
      "Architecture réseau, configuration, protocoles et administration.",
    color: "text-violet-700",
    background: "bg-violet-50",
  },
  {
    icon: Lightbulb,
    title: "Apprentissage continu",
    description:
      "Découverte de nouvelles technologies et amélioration de mes compétences.",
    color: "text-amber-700",
    background: "bg-amber-50",
  },
];

const objectives = [
  "Approfondir mes connaissances en cybersécurité.",
  "Développer des solutions informatiques concrètes.",
  "Mettre en pratique mes compétences à travers des projets.",
  "Évoluer dans un environnement technique et collaboratif.",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-cyan-100/50 blur-[100px]" />

      <div className="site-container relative z-10 mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <UserRound size={15} />
            À propos
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            À propos de <span className="text-cyan-600">moi</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Découvrez mon parcours, mes domaines d'intérêt et mes objectifs
            dans le domaine de l'informatique et de la cybersécurité.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Biography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50">
                <GraduationCap className="text-cyan-700" size={23} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Mon parcours
              </h3>
            </div>

            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                Je suis <strong className="text-slate-900">Anass Rjeb</strong>,
                étudiant en cybersécurité à la Faculté des Sciences et
                Techniques de Fès (FST Fès).
              </p>

              <p>
                Après l'obtention de mon DEUST en génie informatique avec
                mention Bien, j'ai poursuivi mon parcours universitaire
                dans le domaine de la cybersécurité.
              </p>

              <p>
                Je m'intéresse particulièrement à la sécurité informatique,
                aux réseaux et au développement web. J'aime apprendre en
                réalisant des projets pratiques et en explorant de nouvelles
                technologies.
              </p>
            </div>

            {/* Objective card */}
            <div className="mt-9 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                  <Target size={21} className="text-cyan-700" />
                </div>

                <h4 className="font-bold text-slate-900">
                  Mon objectif
                </h4>
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Développer une expertise solide en cybersécurité et en
                informatique, tout en participant à la réalisation de
                solutions technologiques utiles et sécurisées.
              </p>
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Mes domaines d'intérêt
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Les domaines dans lesquels je développe mes connaissances.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {interests.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-slate-200/50"
                  >
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${item.background}`}
                    >
                      <Icon size={24} className={item.color} />
                    </div>

                    <h4 className="mb-2 font-bold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>

                    <ArrowUpRight
                      size={18}
                      className="mt-4 text-slate-300 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-600"
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Professional objectives */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-10"
        >
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
                Ma vision
              </span>

              <h3 className="mt-3 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
                Apprendre,
                <br />
                construire et
                <br />
                <span className="text-cyan-600">progresser.</span>
              </h3>
            </div>

            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-100">
                    <span className="text-xs font-bold text-cyan-700">
                      {index + 1}
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-slate-700">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
