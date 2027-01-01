import React, { useEffect, useRef, useState } from "react";
import { config as c } from "./config";
import { btn } from "./ui";
export function Scratch() {
  const ref = useRef<HTMLCanvasElement>(null), [done, setDone] = useState(false), moves = useRef(0);
  useEffect(() => {
    const cv = ref.current!, x = cv.getContext("2d")!, g = x.createLinearGradient(0, 0, 600, 320);
    ["#8a6a2c", "#fff0b8", "#C6A15B", "#f3d48a", "#8a6a2c"].forEach((col, i) => g.addColorStop(i / 4, col));
    x.fillStyle = g; x.fillRect(0, 0, 600, 320);
    x.fillStyle = "#800020"; x.textAlign = "center"; x.font = "40px serif"; x.fillText("✦ इथे घासा ✦", 300, 175);
    x.globalCompositeOperation = "destination-out";
  }, []);
  const scratch = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && !e.buttons) return;
    const cv = ref.current!, b = cv.getBoundingClientRect(), x = cv.getContext("2d")!;
    x.beginPath(); x.arc((e.clientX - b.left) * 600 / b.width, (e.clientY - b.top) * 320 / b.height, 45, 0, 7); x.fill();
    if (++moves.current % 10) return;
    const d = x.getImageData(0, 0, 600, 320).data; let clear = 0;
    for (let i = 3; i < d.length; i += 400) if (!d[i]) clear++;
    if (clear > d.length / 400 * 0.45) setDone(true);
  };
  return (<>
    <div className="relative mx-auto h-40 max-w-xs overflow-hidden rounded-2xl border-4 border-double border-gold bg-white">
      <div className="flex h-full flex-col items-center justify-center" aria-hidden={!done}>
        <p className="font-mr text-xl text-maroon">शुभ मुहूर्त</p><p className="font-serif text-2xl font-semibold">{c.dateText}</p>
      </div>
      <canvas ref={ref} width={600} height={320} onPointerMove={scratch} onPointerDown={scratch} className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${done ? "pointer-events-none opacity-0" : ""}`} />
    </div>
    {done ? Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden className="firework" style={{ left: `${10 + i * 19}%`, top: `${20 + (i % 2) * 40}%`, animationDelay: `${i * 0.35}s` }} />)
      : <button onClick={() => setDone(true)} className={`${btn} mt-5`}>Show the date</button>}
  </>);
}
