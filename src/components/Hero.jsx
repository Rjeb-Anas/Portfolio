
import { motion } from "framer-motion";
import {
    ArrowRight,
    Download,
    ShieldCheck,
    Code2,
    Network,
    MapPin,
    Terminal,
    Sparkles,
    LockKeyhole,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const interests = [
    {
        title: "Cybersecurity",
        icon: ShieldCheck,
        color: "text-cyan-700",
        bg: "bg-cyan-50",
    },
    {
        title: "Web Development",
        icon: Code2,
        color: "text-blue-700",
        bg: "bg-blue-50",
    },
    {
        title: "Networking",
        icon: Network,
        color: "text-violet-700",
        bg: "bg-violet-50",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
};

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#f8fafc] pt-20"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-200/30 blur-[100px]" />
                <div className="absolute -right-32 top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-[100px]" />
                <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-100/40 blur-[100px]" />
            </div>

            <div className="site-container relative z-10 mx-auto grid min-h-[calc(100vh-80px)] items-center gap-16 py-16 lg:grid-cols-2 lg:gap-20">
                {/* LEFT SIDE */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                    className="flex flex-col items-start"
                >
                    {/* Status badge */}
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 shadow-sm"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-50" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-600" />
                        </span>
                        <span className="text-xs font-bold tracking-wide text-slate-700">
                            Étudiant en cybersécurité
                        </span>
                    </motion.div>

                    {/* Name */}
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="mb-2 text-lg font-semibold text-slate-500">
                            Bonjour, je suis
                        </p>

                        <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl xl:text-7xl">
                            Anass
                            <br />
                            <span className="text-cyan-600">RJEB.</span>
                        </h1>
                    </motion.div>

                    {/* Main title */}
                    <motion.h2
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mt-6 max-w-xl text-2xl font-bold leading-tight text-slate-800 sm:text-3xl"
                    >
                        Cybersécurité
                        <span className="text-cyan-600"> & </span>
                        Développement Web
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mt-5 max-w-lg text-base leading-8 text-slate-600"
                    >
                        Étudiant en cybersécurité à la Faculté des Sciences et Techniques
                        de Fès. Passionné par la sécurité informatique, les réseaux et
                        la création d'applications web modernes.
                    </motion.p>

                    {/* Location */}
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500"
                    >
                        <MapPin size={17} className="text-cyan-600" />
                        Fès, Maroc
                    </motion.div>

                    {/* Buttons */}
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mt-8 flex flex-wrap gap-4"
                    >
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-700 hover:shadow-cyan-700/30"
                        >
                            Découvrir mes projets
                            <ArrowRight size={18} />
                        </a>

                        <a
  href="/Portfolio/CV_Anass_Rjeb.pdf"
  download="CV_Anass_Rjeb.pdf"
  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 !text-slate-800 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:!text-cyan-700"
>
  <Download size={18} className="text-slate-800" />
  <span>Télécharger CV</span>
</a>
                    </motion.div>

                    {/* Social links */}
                    <motion.div
                        variants={fadeUp}
                        transition={{ duration: 0.6 }}
                        className="mt-9 flex items-center gap-5"
                    >
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                            Me retrouver
                        </span>

                        <a
                            href="https://github.com/Rjeb-Anas"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-slate-500 transition hover:-translate-y-1 hover:text-slate-950"
                        >
                            <FaGithub size={23} />
                        </a>

                        <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-slate-500 transition hover:-translate-y-1 hover:text-blue-700"
                        >
                            <FaLinkedin size={23} />
                        </a>
                    </motion.div>
                </motion.div>

                {/* RIGHT SIDE */}
                <motion.div
                    initial={{ opacity: 0, x: 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    {/* Floating security icon */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-4 -top-5 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white shadow-xl shadow-slate-200/60 sm:-right-5"
                    >
                        <ShieldCheck size={30} className="text-cyan-700" />
                    </motion.div>

                    {/* Profile card */}
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
                        {/* Card header */}
                        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50">
                                    <Terminal size={23} className="text-cyan-700" />
                                </div>

                                <div>
                                    <h3 className="font-bold text-slate-900">
                                        Developer Profile
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        Personal information
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </div>
                        </div>

                        {/* Code content */}
                        <div className="px-6 py-10 sm:px-9 sm:py-12">
                            <p className="mb-8 font-mono text-sm text-slate-400">
                // Get to know me
                            </p>

                            <div className="space-y-5 font-mono text-sm sm:text-base">
                                <p>
                                    <span className="text-fuchsia-600">const</span>{" "}
                                    <span className="text-cyan-700">profile</span>{" "}
                                    <span className="text-slate-500">=</span>
                                </p>

                                <div className="space-y-4 pl-5 sm:pl-7">
                                    <p>
                                        <span className="text-slate-500">name:</span>{" "}
                                        <span className="text-green-700">"Anass Rjeb"</span>
                                    </p>

                                    <p>
                                        <span className="text-slate-500">degree:</span>{" "}
                                        <span className="text-green-700">"Cybersecurity"</span>
                                    </p>

                                    <p>
                                        <span className="text-slate-500">university:</span>{" "}
                                        <span className="text-green-700">"FST Fès"</span>
                                    </p>

                                    <p>
                                        <span className="text-slate-500">country:</span>{" "}
                                        <span className="text-green-700">"Morocco"</span>
                                    </p>
                                </div>
                            </div>

                            {/* Interests */}
                            <div className="mt-16 border-t border-slate-100 pt-7">
                                <div className="mb-5 flex items-center justify-between">
                                    <h4 className="text-xs font-extrabold tracking-[0.2em] text-slate-500">
                                        AREAS OF INTEREST
                                    </h4>
                                    <Sparkles size={18} className="text-cyan-600" />
                                </div>

                                <div className="grid grid-cols-3 gap-3">
                                    {interests.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={item.title}
                                                className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-white hover:shadow-md"
                                            >
                                                <Icon
                                                    size={22}
                                                    className={`${item.color} mb-4`}
                                                />
                                                <p className="text-xs font-semibold leading-5 text-slate-700">
                                                    {item.title}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Card footer */}
                        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-6 py-4 sm:px-9">
                            <div className="flex items-center gap-2">
                                <LockKeyhole size={14} className="text-cyan-700" />
                                <span className="text-xs font-medium text-slate-500">
                                    Always learning, always building
                                </span>
                            </div>

                            <span className="text-xs font-bold text-cyan-700">
                                2026
                            </span>
                        </div>
                    </div>

                    {/* Decorative label */}
                    <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                            <ShieldCheck size={20} className="text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-800">
                                Security mindset
                            </p>
                            <p className="text-[10px] text-slate-500">
                                Build · Protect · Improve
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
