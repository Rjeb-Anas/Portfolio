import { useLayoutEffect } from "react";
import { ArrowRight } from "lucide-react";
import Brand from "./Brand";

export default function Opening({ finish }) {
  useLayoutEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    for (const event of ["wheel", "keydown", "touchmove", "scroll", "hashchange"]) {
      window.addEventListener(event, finish, { passive: true, signal });
    }
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", finish, { signal });
    // A timer also releases the overlay when animation events are disabled.
    const timer = setTimeout(finish, 2180);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [finish]);

  return (
    <div className="opening">
      <div className="curtain">
        <div className="orbits" aria-hidden="true">
          <svg viewBox="-300 -300 600 600" fill="none">
            <circle className="rim" r="220" strokeDasharray="1 6" />
            {[0, 36, 72, 108, 144].map(angle => (
              <ellipse key={angle} rx="218" ry="107" transform={"rotate(" + angle + ")"} />
            ))}
            <circle className="tracer" r="202" pathLength="1"/>
            <circle className="satellite" cy="-202" r="5" />
          </svg>
          <div className="signature"><Brand/><span>Anass Rjeb</span></div>
        </div>
        <button onClick={finish}>Passer <ArrowRight size={17} /></button>
      </div>
    </div>
  );
}
