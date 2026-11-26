
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  CalendarDays,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const education = [
  {
    number: "01",
    period: "2026 — 2027",
    degree: "Licence en Cybersécurité",
    school: "Faculté des Sciences et Techniques de Fès",
    location: "Fès, Maroc",
    description:
      "Formation spécialisée dans la cybersécurité, la sécurité des systèmes informatiques et la protection des réseaux.",
    status: "En cours",
    mention: null,
    icon: ShieldCheck,
    current: true,
  },
  {
    number: "02",
    period: "2024 — 2026",
    degree: "DEUST en Génie Informatique",
    school: "Faculté des Sciences et Techniques de Fès",
    location: "Fès, Maroc",
    description:
      "Formation fondamentale en informatique couvrant la programmation, les bases de données, les systèmes et les réseaux informatiques.",
    status: "Diplôme obtenu",
    mention: "Mention Bien",
    icon: BookOpen,
    current: false,
  },
  {
    number: "03",
    period: "2023 — 2024",
    degree: "Baccalauréat",
    school: "Lycée Mazarin",
    location: "Maroc",
    description:
      "Obtention du baccalauréat, première étape de mon parcours académique avant mon orientation vers l'informatique.",
    status: "Diplôme obtenu",
    mention: "Mention Bien",
    icon: Award,
    current: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden bg-slate-50"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-cyan-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-100/40 blur-[100px]" />

      <div className="site-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-600" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">
              Parcours / Formation
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Mon parcours{" "}
                <span className="text-cyan-600">académique.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
                Un parcours construit autour de l'informatique, des réseaux
                et de la cybersécurité, avec une volonté constante
                d'approfondir mes connaissances.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <GraduationCap size={23} />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">03</p>
                <p className="text-xs font-medium text-slate-500">
                  Étapes académiques
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Timeline line */}
          <div className="absolute bottom-12 left-[23px] top-12 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {education.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className="relative grid grid-cols-[48px_1fr] gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-5"
                >
                  {/* Left side */}
                  <div className="hidden md:block">
                    {isLeft && (
                      <EducationCard
                        item={item}
                        Icon={Icon}
                        align="right"
                      />
                    )}
                  </div>

                  {/* Timeline marker */}
                  <div className="relative z-10 flex justify-center">
                    <div
                      className={`mt-7 flex h-12 w-12 items-center justify-center rounded-2xl border-4 border-slate-50 shadow-sm ${
                        item.current
                          ? "bg-cyan-600 text-white shadow-cyan-200"
                          : "bg-white text-slate-500"
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                  </div>

                  {/* Right side / Mobile card */}
                  <div className="md:hidden">
                    <EducationCard item={item} Icon={Icon} />
                  </div>

                  <div className="hidden md:block">
                    {!isLeft && <EducationCard item={item} Icon={Icon} />}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col justify-between gap-6 rounded-2xl border border-cyan-100 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <BookOpen size={23} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Apprentissage continu
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                Développer mes compétences, découvrir de nouvelles
                technologies et approfondir mes connaissances techniques.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-700">
            <span>Learning & Growing</span>
            <ArrowUpRight size={17} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function EducationCard({ item, Icon, align = "left" }) {
  return (
    <div
      className={`group relative rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 ${
        item.current
          ? "border-cyan-200"
          : "border-slate-200 hover:border-cyan-200"
      } ${align === "right" ? "md:text-right" : ""}`}
    >
      {/* Number */}
      <span className="absolute right-5 top-5 text-4xl font-black text-slate-100">
        {item.number}
      </span>

      <div className="relative z-10">
        <div
          className={`mb-5 flex flex-wrap items-center gap-2 ${
            align === "right" ? "md:justify-end" : ""
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">
            <CalendarDays size={13} />
            {item.period}
          </span>

          {item.current ? (
            <span className="rounded-lg bg-cyan-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-cyan-700">
              En cours
            </span>
          ) : (
            <span className="rounded-lg bg-emerald-50 px-3 py-2 text-[10px] font-bold text-emerald-700">
              <CheckCircle2 size={12} className="mr-1 inline" />
              Obtenu
            </span>
          )}
        </div>

        <h3 className="text-xl font-extrabold leading-snug text-slate-900">
          {item.degree}
        </h3>

        <p className="mt-3 text-sm font-semibold leading-6 text-cyan-700">
          {item.school}
        </p>

        <p className="mt-4 text-sm leading-7 text-slate-500">
          {item.description}
        </p>

        <div
          className={`mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 ${
            align === "right" ? "md:justify-end" : ""
          }`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <MapPin size={13} />
            {item.location}
          </span>

          {item.mention && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-700">
              <Award size={13} />
              {item.mention}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
