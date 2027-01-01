import React, { useState } from "react";
import { config as c } from "./config";
import { Photo, btn } from "./ui";
export function Akshata() {
  const [round, setRound] = useState(0);
  return (
    <div className="relative mx-auto max-w-sm overflow-hidden rounded-t-full border-4 border-double border-gold bg-brown">
      <Photo p={c.photos.hands} className="h-[420px] w-full opacity-90" />
      {round > 0 && (
        <div key={round} aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: 70 }, (_, i) => <i key={i} className={`grain ${i % 7 === 0 ? "bloom" : ""}`} style={{ left: `${(i * 53) % 100}%`, rotate: `${i * 47}deg`, animationDelay: `${(i % 14) * 0.08}s` }} />)}
          <p className="mangal absolute inset-x-0 top-1/3 font-mr text-4xl text-ivory">शुभमंगल सावधान!</p>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-4">
        <button onClick={() => setRound(round + 1)} className={btn}>अक्षता टाका</button>
      </div>
      <p role="status" className="sr-only">{round ? "शुभमंगल सावधान" : ""}</p>
    </div>
  );
}
