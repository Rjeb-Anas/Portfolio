import { useLayoutEffect } from "react";
export default function useMotion() {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
    });
    document
      .querySelectorAll(".sectionHead,.project,.domains article,.timeline li,.course,.contactGrid")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
