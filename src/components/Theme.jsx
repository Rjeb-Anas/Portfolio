import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Theme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  useEffect(() => {
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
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
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.removeProperty("background");
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#131416" : "#f9f8f4";
  }, [theme]);
  const title = theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre";
  return (
    <button className="theme" aria-label={title} title={title} onClick={() => {
      const next = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("ar-theme", next); } catch { /* Le choix reste valable sur la page. */ }
      setTheme(next);
    }}>
      {theme === "light" ? <Moon size={19}/> : <Sun size={20}/>}
    </button>
  );
}
