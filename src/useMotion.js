import { useLayoutEffect } from "react";

export default function useMotion() {
  useLayoutEffect(() => {
    // Au premier chargement, l’ancre peut précéder le montage de React.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && !window.scrollY && performance.getEntriesByType("navigation")[0]?.type !== "back_forward") {
      target.scrollIntoView({ behavior: "instant" });
    }
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      }
    });
    document.querySelectorAll(".project,.domainTitle,.skillList li,.timeline li,.course,.contactGrid")
      .forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
