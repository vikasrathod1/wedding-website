import React, { useState } from "react";
export type Pic = { src: string; alt: string; by: string; pos?: string };
export function Photo({ p, className = "", eager = false }: { p: Pic; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div role="img" aria-label={p.alt} className={`flex items-end justify-center bg-gradient-to-b from-maroon to-brown p-3 text-center text-xs text-ivory/70 ${className}`}>Photo by {p.by} loads in the browser version</div>
  ) : (
    <img src={p.src} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} style={{ objectPosition: p.pos }} className={`object-cover ${className}`} />
  );
}
export const Divider = () => <div aria-hidden className="mx-auto my-4 flex w-40 items-center gap-3"><i className="h-px flex-1 bg-gold" /><i className="h-2 w-2 rotate-45 border border-gold" /><i className="h-px flex-1 bg-gold" /></div>;
export function Section({ id, title, mr, dark, children }: { id: string; title: string; mr: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-4 px-6 py-16 ${dark ? "bg-maroon text-ivory" : ""}`}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mr text-lg text-gold">{mr}</p>
        <h2 className={`font-serif text-4xl font-medium ${dark ? "" : "text-maroon"}`}>{title}</h2>
        <Divider />
        {children}
      </div>
    </section>
  );
}
export const btn = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-maroon bg-gold px-6 font-semibold text-brown transition hover:brightness-110 active:scale-95";
