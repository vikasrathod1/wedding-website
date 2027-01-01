import React, { useEffect, useRef, useState } from "react";
import { Photo, Pic } from "./ui";
// 3D tilt: any element with class "tilt" follows the finger or mouse.
export function useTilt() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let last: HTMLElement | null = null;
    const reset = () => { if (last) last.style.transform = ""; last = null; };
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".tilt");
      if (el !== last) reset();
      if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      el.style.transform = `perspective(700px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.03)`; last = el;
    };
    const on = ["pointermove", "pointerdown"] as const, off = ["pointerup", "pointercancel", "scroll"] as const;
    on.forEach(n => addEventListener(n, move)); off.forEach(n => addEventListener(n, reset));
    return () => { on.forEach(n => removeEventListener(n, move)); off.forEach(n => removeEventListener(n, reset)); };
  }, []);
}
export function Coverflow({ pics, paused, open }: { pics: Pic[]; paused: boolean; open: (i: number) => void }) {
  const [at, setAt] = useState(0), x = useRef(0), n = pics.length;
  const go = (d: number) => setAt(v => (v + d + n) % n);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), 3500); return () => clearTimeout(t);
  }, [at, paused]);
  return (
    <div className="flow relative h-[420px] overflow-hidden" style={{ perspective: 1000, touchAction: "pan-y" }}
      onPointerDown={e => (x.current = e.clientX)} onPointerUp={e => { const d = e.clientX - x.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); }}>
      {pics.map((p, i) => {
        let d = (i - at + n) % n; if (d > n / 2) d -= n;
        return (
          <button key={i} onClick={() => (d ? setAt(i) : open(i))} aria-label={`View: ${p.alt}`} className="cover absolute left-1/2 top-4 h-[370px] w-60 overflow-hidden rounded-2xl border-2 border-gold bg-brown"
            style={{ transform: `translateX(calc(-50% + ${d * 60}%)) translateZ(${-Math.abs(d) * 160}px) rotateY(${-d * 38}deg)`, zIndex: 10 - Math.abs(d), opacity: Math.abs(d) > 1 ? 0.35 : 1 }}>
            <Photo p={p} className="pointer-events-none h-full w-full" />
          </button>
        );
      })}
    </div>
  );
}
