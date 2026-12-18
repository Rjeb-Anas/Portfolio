import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["home", "Accueil"], ["projects", "Projets"],
  ["skills", "Compétences"], ["education", "Parcours"],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const update = () => {
      const section = links.filter(([id]) => document.getElementById(id).getBoundingClientRect().top <= 140);
      setActive(section.at(-1)?.[0] || "home");
    };
    const escape = event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current.focus();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="top" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap navbar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src={import.meta.env.BASE_URL + "favicon.svg"} width="39" height="34" alt="" />
          Anass Rjeb
        </a>
        <button className="menu" ref={toggle} aria-expanded={open} aria-controls="nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav className={open ? "open" : ""} id="nav" aria-label="Navigation principale">
          {links.map(([id,label]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <a className="contactLink" href="#contact" onClick={() => setOpen(false)}>
          Me contacter <ArrowUpRight size={17}/>
        </a>
      </div>
    </header>
  );
}
