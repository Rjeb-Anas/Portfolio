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
  const navigation = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    const update = () => {
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 140);
      setActive(current?.id || "home");
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      progress.current.style.transform = `scaleX(${ratio})`;
    };
    const escape = event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current.focus();
      }
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => {
    const nav = navigation.current;
    const link = nav.querySelector("[aria-current]");
    const align = () => {
      nav.style.setProperty("--indicator", `${link.offsetLeft + link.offsetWidth / 2}px`);
    };
    const resize = new ResizeObserver(align);
    resize.observe(nav);
    align();
    return () => resize.disconnect();
  }, [active]);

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
        <nav ref={navigation} className={open ? "open" : ""} id="nav" aria-label="Navigation principale">
          {links.map(([id,label]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <a className="contactLink" href="#contact" onClick={() => setOpen(false)}>
          Me contacter <ArrowUpRight size={17}/>
        </a>
      </div>
      <div ref={progress} className="readingProgress" aria-hidden="true"/>
    </header>
  );
}
