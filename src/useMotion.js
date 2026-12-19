import { useLayoutEffect } from "react";

// Les contenus restent visibles si les animations ou les observateurs sont indisponibles.
export default function useMotion() {
  useLayoutEffect(() => {
    const hero = document.querySelector(".hero");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const controller = new AbortController();
    const { signal } = controller;

    let visible = true;
    const updatePlayback = () => {
      hero.classList.toggle("paused", !visible || document.hidden);
    };
    document.addEventListener("visibilitychange", updatePlayback, { signal });

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.target === hero) {
            visible = entry.isIntersecting;
            updatePlayback();
          } else if (entry.isIntersecting) {
            // Ne rejouer ni au retour en haut ni lors d’un changement de focus.
            observer.unobserve(entry.target);
            if (motion.matches && !entry.target.matches(":focus-within, :target")) {
              entry.target.classList.add("revealed");
            }
          }
        }
      });
      observer.observe(hero);
      const targets = ".sectionHead, .project, .skills h2, .domains article, .tools, #education h2, .timeline li, .course, .contactGrid";
      document.querySelectorAll(targets).forEach(node => {
        const box = node.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) {
          if (motion.matches && !location.hash) node.classList.add("revealed");
        } else {
          observer.observe(node);
        }
      });
    }

    // Une seule mise à jour par image, sans rendu React pendant le mouvement.
    const surfaces = [hero, ...document.querySelectorAll(".preview")];
    const stopTracking = surfaces.map(surface => {
      let frame = 0;
      const reset = () => {
        cancelAnimationFrame(frame);
        surface.style.removeProperty("--mx");
        surface.style.removeProperty("--my");
      };
      surface.addEventListener("pointermove", event => {
        if (!motion.matches || !pointer.matches || event.pointerType !== "mouse" || surface.dataset.still === "true") return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const box = surface.getBoundingClientRect();
          surface.style.setProperty("--mx", (event.clientX - box.left) / box.width - 0.5);
          surface.style.setProperty("--my", (event.clientY - box.top) / box.height - 0.5);
        });
      }, { signal, passive: true });
      surface.addEventListener("pointerleave", reset, { signal });
      surface.addEventListener("pointercancel", reset, { signal });
      motion.addEventListener("change", reset, { signal });
      return reset;
    });

    return () => {
      controller.abort();
      observer?.disconnect();
      stopTracking.forEach(reset => reset());
    };
  }, []);
}
