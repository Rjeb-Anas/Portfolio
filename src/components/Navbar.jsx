import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Brand from "./Brand";
import Theme from "./Theme";

const links = [
  ["home", "Accueil"], ["projects", "Projets"],
  ["skills", "Compétences"], ["education", "Parcours"],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = [...links.map(([id]) => id), "contact"].map(id => document.getElementById(id));
    const update = () => {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const limit = header.current.offsetHeight + 64;
      const current = sections.filter(section => section.getBoundingClientRect().top <= limit).pop();
      setActive(end ? "contact" : current?.id || "home");
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const escape = event => {
      if (event.key === "Escape") {
        close();
        toggle.current.focus();
      }
    };
    const outside = event => {
      if (!header.current.contains(event.target)) close();
    };
    const mobile = matchMedia("(max-width: 900px)");
    mobile.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      mobile.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className="top" ref={header}>
      <div className="wrap navbar">
        <a className="brand" aria-label="Anass Rjeb — Accueil" href="#home" onClick={close}>
          <Brand />
        </a>
        <button className="menu" ref={toggle} aria-expanded={open} aria-controls="nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav className={open ? "open" : ""} id="nav" aria-label="Navigation principale">
          {links.map(([id,label]) => (
            <a key={id} href={"#" + id} onClick={close}
              aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <Theme />
        <a className="contactLink" href="#contact" onClick={close}
          aria-current={active === "contact" ? "location" : undefined}>
          Me contacter <ArrowUpRight size={17}/>
        </a>
      </div>
    </header>
  );
}
