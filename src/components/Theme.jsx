import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Sun, Moon } from "lucide-react";

export default function Theme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const pending = useRef(null);
  useEffect(() => {
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      pending.current?.cancel();
      let stored;
      try { stored = localStorage.getItem("ar-theme"); } catch { /* Navigation privée. */ }
      setTheme(stored === "light" || stored === "dark" ? stored : preference.matches ? "dark" : "light");
    };
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.removeProperty("background");
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#131416" : "#f9f8f4";
  }, [theme]);

  function toggle({ currentTarget }) {
    // Deux clics peuvent se suivre avant la première image de la transition.
    const current = pending.current?.theme ?? theme;
    const next = current === "dark" ? "light" : "dark";
    try { localStorage.setItem("ar-theme", next); } catch { /* Le choix reste valable sur la page. */ }

    pending.current?.cancel();
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    const rect = currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;
    root.style.setProperty("--theme-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-radius", `${Math.ceil(radius) + 1}px`);
    root.classList.add("themeReveal");

    const view = document.startViewTransition(() => {
      if (pending.current?.view === view) flushSync(() => setTheme(next));
    });
    const clear = () => {
      if (pending.current?.view !== view) return;
      pending.current = null;
      root.classList.remove("themeReveal");
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
    };
    pending.current = {
      view, theme: next,
      cancel() {
        view.skipTransition();
        clear();
      },
    };
    // Une transition interrompue rejette ready, mais appelle tout de même finished.
    view.ready.catch(() => {});
    view.finished.then(clear);
  }

  const title = theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre";
  return (
    <button className="theme" aria-label={title} title={title} onClick={toggle}>
      <Moon size={19} aria-hidden="true" />
      <Sun size={20} aria-hidden="true" />
    </button>
  );
}
