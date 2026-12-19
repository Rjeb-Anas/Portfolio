import { useLayoutEffect, useRef, useState } from "react";
import "./opening.css";

function showOpening() {
  return (!location.hash || location.hash === "#home") &&
    !window.scrollY &&
    performance.getEntriesByType("navigation")[0]?.type !== "back_forward" &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

export default function Opening() {
  const [visible, setVisible] = useState(showOpening);
  const [leaving, setLeaving] = useState(false);
  const mark = useRef(null);

  useLayoutEffect(() => {
    if (!visible) return;

    // Le monogramme rejoint l’emplacement exact du logo, y compris sur mobile.
    const target = document.querySelector(".brand img").getBoundingClientRect();
    const start = mark.current.getBoundingClientRect();
    const logo = mark.current.style;
    logo.setProperty("--dx", target.x + target.width / 2 - start.x - start.width / 2 + "px");
    logo.setProperty("--dy", target.y + target.height / 2 - start.y - start.height / 2 + "px");
    logo.setProperty("--ratio", target.width / start.width);

    const finish = () => setVisible(false);
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    for (const event of ["wheel", "scroll", "pointerdown", "keydown", "focusin", "hashchange", "resize"]) {
      window.addEventListener(event, finish, options);
    }
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", finish, options);
    // Filet de sécurité si le navigateur interrompt l’animation.
    const timer = window.setTimeout(finish, 2600);
    return () => {
      events.abort();
      window.clearTimeout(timer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={leaving ? "opening leaving" : "opening"} aria-hidden="true">
      <div className="curtain">
        <svg className="orbit" viewBox="-180 -180 360 360" fill="none" stroke="currentColor">
          <circle r="149" strokeDasharray="1 6.8" strokeWidth="4" opacity=".38"/>
          <circle r="131" opacity=".17"/>
          <circle className="arcs" r="131" pathLength="100" strokeDasharray="18 7"/>
          <circle className="innerRing" r="111" pathLength="100" strokeDasharray="2 31.333" strokeWidth="2"/>
          <path d="M-172 0h43m258 0h43M0-172v43M0 129v43" strokeOpacity=".55"/>
        </svg>
      </div>
      <svg className="monogram" ref={mark} viewBox="0 0 48 40"
        onAnimationStart={event => { if (event.target === mark.current) setLeaving(true); }}
        onAnimationEnd={event => { if (event.target === mark.current) setVisible(false); }}>
        <path pathLength="1" d="M0 35 16 5h7l3 30h-7l-.6-7h-7L8 35zm14.3-13H18l-.6-7z"/>
        <path pathLength="1" d="M26 5h11c13 0 12 15 2 18l6 12h-8l-6-13 .8-5h4c5 0 6-6 1-6H27z"/>
      </svg>
    </div>
  );
}
