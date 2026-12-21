import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

// Project a rotating fan of elliptical orbits onto the screen. The wave
// passes through the rings in sequence before the entire field opens up.
function draw(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return () => {};
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(w, h));
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.scale(ratio, ratio);
  const start = performance.now(),
    unit = Math.min(w, h);
  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
  let frame;
  const tick = (time) => {
    const t = (time - start) / 1000,
      exit = Math.max(0, (t - 1.42) * 1.45);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(0.62 * t + 0.65 * exit);
    ctx.scale(unit, unit);
    for (let i = 0; i < 80; i++) {
      const f = i / 80,
        a = f * Math.PI * 2;
      if (i % 8 === 0) {
        ctx.beginPath();
        ctx.lineWidth = (0.75 + 0.65 * f) / unit;
        ctx.strokeStyle = "rgba(204,232,255," + (0.26 + 0.59 * f) + ")";
      }
      const k = ease((t - f * 0.46) * 1.24);
      if (k <= 0) {
        ctx.stroke();
        break;
      }
      const r =
        (0.39 + 0.075 * Math.sin(a * 3 - 4 * t) + 0.055 * Math.cos(2 * a + 3 * t)) * k +
        exit * exit * (1.1 + f);
      const cx = 0.35 * r * Math.cos(a),
        cy = 0.35 * r * Math.sin(a);
      const angle = a + Math.sin(3 * t) * 0.55;
      ctx.moveTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.ellipse(cx, cy, r, r * (0.61 + 0.08 * Math.cos(2 * a + t)), angle, 0, Math.PI * 2 * k);
      if (i % 8 === 7) ctx.stroke();
    }
    ctx.restore();
    if (t < 2.4) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

export default function Opening({ finish }) {
  const canvas = useRef(null);
  useLayoutEffect(() => {
    const stop = draw(canvas.current);
    const controller = new AbortController();
    const { signal } = controller;
    for (const event of ["wheel", "keydown", "touchmove", "scroll", "resize"]) {
      window.addEventListener(event, finish, { passive: true, signal });
    }
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", finish, { signal });
    const timer = setTimeout(finish, 2680);
    return () => {
      stop();
      controller.abort();
      clearTimeout(timer);
    };
  }, [finish]);
  return (
    <div className="opening">
      <div className="blinds" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ "--i": i }} />
        ))}
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="signature" aria-hidden="true">
        <img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" />
      </div>
      <button onClick={finish}>
        Passer <ArrowRight size={17} />
      </button>
    </div>
  );
}
