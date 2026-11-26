
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
    { name: "Accueil", href: "#home" },
    { name: "À propos", href: "#about" },
    { name: "Compétences", href: "#skills" },
    { name: "Projets", href: "#projects" },
    { name: "Formation", href: "#education" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            let currentSection = "home";

            navLinks.forEach(({ href }) => {
                const section = document.querySelector(href);

                if (section && window.scrollY >= section.offsetTop - 160) {
                    currentSection = section.id;
                }
            });

            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header
            className={`fixed left-0 top-0 z-50 w-full border-b border-slate-200 transition-all duration-300 ${scrolled
                    ? "bg-white shadow-md"
                    : "bg-white"
                }`}
        >
            <nav className="site-container mx-auto flex h-20 items-center justify-between">

                {/* LOGO */}
                <a
                    href="#home"
                    onClick={closeMenu}
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-lg shadow-cyan-600/20">
                        <Code2 size={23} strokeWidth={2.2} />
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xl font-extrabold tracking-tight text-slate-950">
                            ANASS<span className="text-cyan-600">.</span>
                        </span>

                        <span className="text-[9px] font-semibold tracking-[0.2em] text-slate-500">
                            CYBERSECURITY & DEVELOPER
                        </span>
                    </div>
                </a>

                {/* DESKTOP LINKS */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => {
                        const sectionId = link.href.replace("#", "");
                        const isActive = activeSection === sectionId;

                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                style={{
                                    color: isActive ? "#0e7490" : "#334155",
                                }}
                                className="relative py-2 text-sm font-bold transition-colors duration-200 hover:!text-cyan-700"
                            >
                                {link.name}

                                {isActive && (
                                    <motion.span
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-cyan-600"
                                    />
                                )}
                            </a>
                        );
                    })}
                </div>

                {/* CONTACT BUTTON */}
                <a
                    href="#contact"
                    className="hidden items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-700 hover:shadow-lg hover:shadow-cyan-700/20 lg:flex"
                >
                    Me contacter
                    <ArrowUpRight size={17} />
                </a>

                {/* MOBILE BUTTON */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((previous) => !previous)}
                    aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                    aria-expanded={menuOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:border-cyan-500 hover:text-cyan-700 lg:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
                    >
                        <div className="site-container mx-auto flex flex-col gap-1 py-4">
                            {navLinks.map((link) => {
                                const sectionId = link.href.replace("#", "");
                                const isActive = activeSection === sectionId;

                                return (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={closeMenu}
                                        className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${isActive
                                                ? "bg-cyan-50 text-cyan-700"
                                                : "text-slate-700 hover:bg-slate-50 hover:text-cyan-700"
                                            }`}
                                    >
                                        {link.name}
                                    </a>
                                );
                            })}

                            <a
                                href="#contact"
                                onClick={closeMenu}
                                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cyan-700"
                            >
                                Me contacter
                                <ArrowUpRight size={17} />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
