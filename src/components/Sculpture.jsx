import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const labels = ["Nœud de trèfle", "Infini", "Onde"];
export default function Sculpture() {
  const canvas = useRef(null);
  const api = useRef(null);
  const [index, setIndex] = useState(0);
  const [motion, setMotion] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [play, setPlay] = useState(motion);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    function change() {
      setMotion(!pref.matches);
      setPlay(!pref.matches);
    }
    function failed() {
      if (active) setStatus("static");
    }
    pref.addEventListener("change", change);
    // Show the pre-rendered first frame while the opening runs. Creating a
    // graphics context or compiling shaders here would interrupt its timing.
    const load = () =>
      import("../sculpture")
        .then(({ mount }) => {
          if (!active) return;
          const node = canvas.current;
          if (!node.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" }))
            return failed();
          api.current = mount(node, 0, failed);
          setStatus("ready");
        })
        .catch(failed);
    const timer = setTimeout(load, document.querySelector(".opening") ? 2750 : 0);
    return () => {
      clearTimeout(timer);
      active = false;
      api.current?.destroy();
      api.current = null;
      pref.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    if (status === "ready") api.current.set(index, play, motion);
    if (status === "static") {
      api.current?.destroy();
      api.current = null;
    }
  }, [index, play, motion, status]);

  return (
    <figure className="art" aria-label="Sculptures numériques">
      <div className="studio">
        <i />
        <i />
        <i />
        <i />
        {status !== "ready" && <img alt="" src={import.meta.env.BASE_URL + "form-" + index + ".webp"} />}
        <canvas
          ref={canvas}
          className={status}
          aria-label={labels[index] + " en relief bleu cobalt"}
          role="img"
        />
      </div>
      <figcaption>
        <button aria-label="Sculpture précédente" onClick={() => setIndex((index + 2) % 3)}>
          <ArrowLeft size={17} />
        </button>
        <span aria-live="polite">
          <span className="sr">{labels[index]} </span>0{index + 1} <b>/</b> 03
        </span>
        <button aria-label="Sculpture suivante" onClick={() => setIndex((index + 1) % 3)}>
          <ArrowRight size={17} />
        </button>
        {status === "ready" && (
          <button
            className="play"
            aria-label={play ? "Suspendre la rotation" : "Animer la sculpture"}
            onClick={() => setPlay(!play)}
          >
            {play ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
