import React, { useEffect } from "react";
// Marigold toran with mango leaves.
export const Toran = () => (
  <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between overflow-hidden">
    {Array.from({ length: 15 }, (_, i) => (
      <div key={i} className="sway flex flex-col items-center" style={{ animationDelay: `${-i * 0.3}s` }}>
        {Array.from({ length: i % 2 ? 3 : 6 }, (_, j) => <i key={j} className={`marigold ${j % 2 ? "yellow" : ""}`} />)}<i className="leaf-mango" />
      </div>
    ))}
  </div>
);
export const Diyas = () => (
  <div aria-hidden className="flex justify-center gap-8 bg-brown pt-8">{[0, 1, 2, 3, 4].map(i => <span key={i} className="diya"><i style={{ animationDelay: `${-i * 0.2}s` }} /></span>)}</div>
);
// Petal burst wherever the guest taps, plus a scroll progress bar.
export function useMagic() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const burst = (e: MouseEvent) => {
      if (still || !e.clientX || !(e.target as HTMLElement).closest("button, a")) return;
      for (let i = 0; i < 8; i++) {
        const p = document.createElement("i"), a = (i / 8) * 6.283;
        p.className = "burst"; p.style.left = `${e.clientX}px`; p.style.top = `${e.clientY}px`;
        document.body.appendChild(p);
        p.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * 70}px,${Math.sin(a) * 70 + 30}px) rotate(300deg)`, opacity: 0 }], { duration: 900, easing: "ease-out" }).onfinish = () => p.remove();
      }
    };
    let frame = 0;
    const bar = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = document.querySelector<HTMLElement>(".progress");
        if (el) el.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
      });
    };
    addEventListener("click", burst); addEventListener("scroll", bar, { passive: true });
    return () => { removeEventListener("click", burst); removeEventListener("scroll", bar); };
  }, []);
}
