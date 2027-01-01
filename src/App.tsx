import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { CalendarHeart, CalendarDays, Images, MapPin, Mail, Phone, MessageCircle, Navigation, Volume2, VolumeX, X, ChevronLeft, ChevronRight } from "lucide-react";
import { config as c } from "./config";
import { useTilt, Coverflow } from "./fx";
import { Leaf } from "./Door";
import { Toran, Diyas, useMagic } from "./extras";
import { Scratch } from "./Scratch";
import { Akshata } from "./Akshata";
import { Developer } from "./Developer";
import { useMusic } from "./music";
import { Photo, Section, Divider, btn } from "./ui";

const wa = (n: string, t: string) => `https://wa.me/${n}?text=${encodeURIComponent(t)}`;

// Guest name from the link: ?to=Rahul+Patil or #Rahul-Patil
const guest = (new URLSearchParams(location.search).get("to") || location.hash.slice(1).replace(/-/g, " ")).trim().slice(0, 40);

function Splash({ start, done }: { start: () => void; done: () => void }) {
  const [open, setOpen] = useState(false);
  const go = () => { setOpen(true); start(); setTimeout(done, 2900); };
  return (
    <div className={`gate fixed inset-0 z-50 overflow-hidden ${open ? "open" : ""}`}>
      <div className="zoomin flex h-full flex-col items-center justify-center">
        <div className="doorway">
          <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "inherit", perspective: 900 }}>
            <div aria-hidden className="leaf leaf-l"><Leaf /></div>
            <div aria-hidden className="leaf leaf-r"><div className="h-full -scale-x-100"><Leaf /></div></div>
          </div>
          <button onClick={go} className={`${btn} seal whitespace-nowrap`}><Mail size={18} />Open invitation</button>
          <div className="greet absolute inset-x-0 bottom-full mb-6 text-center text-maroon">
            <img src={c.photos.ganesh.src} alt={c.photos.ganesh.alt} onError={e => (e.currentTarget.style.display = "none")} className="mx-auto mb-1 h-14 w-14 rounded-full border-2 border-gold object-cover" />
            <p className="font-mr text-lg">॥ श्री गणेशाय नमः ॥</p>
            {guest && <p className="font-mr text-base text-brown">प्रिय {guest}, सस्नेह निमंत्रण</p>}
            <p className="font-mr text-2xl">{c.brideMr} आणि {c.groomMr}</p>
          </div>
          <div aria-hidden className="step" />
        </div>
      </div>
    </div>
  );
}

function Scene({ p, line }: { p: typeof c.photos.hero; line: string }) {
  return (
    <div className="relative h-[75svh] overflow-hidden bg-brown">
      <Photo p={p} className="zoom absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-brown via-transparent to-brown" />
      <p className="absolute inset-x-6 bottom-12 text-center font-mr text-3xl leading-relaxed text-ivory">{line}</p>
    </div>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((+new Date(c.date) - now) / 1000));
  const parts: [string, number][] = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s / 3600) % 24], ["Minutes", Math.floor(s / 60) % 60], ["Seconds", s % 60]];
  return <div className="grid grid-cols-4 divide-x divide-gold/40">{parts.map(([l, v]) => <div key={l} className="px-1"><b key={v} className="flip block font-serif text-4xl font-medium tabular-nums text-gold sm:text-6xl">{v}</b><span className="text-xs">{l}</span></div>)}</div>;
}

function Gallery() {
  const pics = [c.photos.bride, c.photos.hands, c.photos.groom, c.photos.brideBack, c.photos.groomPooja];
  const [i, setI] = useState<number | null>(null);
  const move = (d: number) => setI(v => v === null ? v : (v + d + pics.length) % pics.length);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setI(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const b = "grid h-12 w-12 place-items-center rounded-full border border-gold text-ivory";
  return (<>
    <Coverflow pics={pics} paused={i !== null} open={setI} />
    <p className="my-2 text-sm">Swipe to turn. Tap the front photo to view it full screen.</p>
    {i !== null && (
      <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-brown/95 p-4">
        <Photo key={i} p={pics[i]} className="fade max-h-[75vh] min-h-[40vh] w-full !object-contain" />
        <div className="flex gap-4">
          <button className={b} onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
          <button className={b} onClick={() => setI(null)} aria-label="Close" autoFocus><X /></button>
          <button className={b} onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button>
        </div>
      </div>)}
  </>);
}

function Rsvp() {
  const [name, setName] = useState(""), [guests, setGuests] = useState("2"), [going, setGoing] = useState("Yes, we will attend");
  const field = "min-h-[48px] w-full rounded-lg border border-gold bg-white px-4 text-brown";
  const text = `RSVP for ${c.bride} & ${c.groom}\nName: ${name}\nGuests: ${going.startsWith("Yes") ? guests : 0}\nAttendance: ${going}`;
  return (
    <form className="mx-auto max-w-md space-y-4 text-left" onSubmit={e => { e.preventDefault(); window.open(wa(c.whatsapp, text), "_blank", "noopener"); }}>
      <label className="block">Your name<input required value={name} onChange={e => setName(e.target.value)} className={field} /></label>
      <label className="block">Will you attend?<select value={going} onChange={e => setGoing(e.target.value)} className={field}><option>Yes, we will attend</option><option>Sorry, we cannot attend</option></select></label>
      {going.startsWith("Yes") && <label className="block">Number of guests<input type="number" min="1" max="10" required value={guests} onChange={e => setGuests(e.target.value)} className={field} /></label>}
      <button className={`${btn} w-full`}><MessageCircle size={18} />Send RSVP on WhatsApp</button>
    </form>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [gate, setGate] = useState(true);
  const music = useMusic();
  useTilt();
  useMagic();
  const slides = [c.photos.hands, c.photos.bride, c.photos.groom, c.photos.brideBack];
  const q = encodeURIComponent(`${c.venue.name}, ${c.venue.address}`);
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: 0.05 });
    document.querySelectorAll("section:not(#home)").forEach(s => { s.classList.add("reveal"); o.observe(s); });
    return () => o.disconnect();
  }, [opened]);
  const nav = [["story", "Story", CalendarHeart], ["events", "Events", CalendarDays], ["gallery", "Photos", Images], ["venue", "Venue", MapPin], ["rsvp", "RSVP", Mail]] as const;
  return (<>
    {gate && <Splash start={() => { setOpened(true); music.toggle(); }} done={() => setGate(false)} />}
    {opened && <button onClick={music.toggle} aria-pressed={music.on} aria-label={music.on ? "Pause music" : "Play music"} className="fixed right-4 top-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold bg-brown/70 text-gold">{music.on ? <Volume2 /> : <VolumeX />}</button>}
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">{Array.from({ length: 10 }, (_, i) => <i key={i} className="petal" style={{ left: `${i * 10 + 3}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${11 + i % 4 * 2}s` }} />)}</div>
    <div aria-hidden className="progress" />
    <main className="pb-16">
      <section id="home" className="relative flex h-[100svh] min-h-[560px] items-end justify-center overflow-hidden text-center text-ivory">
        {slides.map((p, i) => <div key={i} className="slide absolute inset-0" style={{ animationDelay: `${i * 6}s` }}><Photo eager={i === 0} p={p} className="zoom absolute inset-0 h-full w-full" /></div>)}
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/40 to-transparent" />
        <Toran />
        <div aria-hidden className="sparks" /><div key={String(opened)} className="cine relative px-6 pb-24">
          <p className="font-mr text-4xl text-gold">शुभविवाह</p>
          <h1 className="shine font-serif text-6xl leading-tight sm:text-8xl">{c.bride}<span className="block text-3xl text-gold">&amp;</span>{c.groom}</h1>
          <Divider />
          <p className="font-serif text-2xl italic">Together Forever</p>
          
        </div>
      </section>
      {guest && <p className="px-6 pt-14 text-center font-mr text-2xl leading-loose text-maroon">प्रिय {guest},<br />आमच्या आनंदसोहळ्यात आपले मनःपूर्वक स्वागत!</p>}
      <Section id="family" mr="निमंत्रक" title="राठोड आणि जाधव परिवार">
        <p className="font-mr text-lg leading-loose">आमच्या येथे श्री सेवालाल महाराज कृपेने शुभविवाह आयोजित केला आहे.</p>
        {c.family.map((f, i) => (<div key={f.side} className="tilt mx-auto mt-6 max-w-md rounded-2xl border-2 border-double border-gold p-5 font-mr">
          <p className="text-sm text-maroon">{f.side}</p><p className="text-4xl text-maroon">{i ? c.groomMr : c.brideMr}</p><p className="mt-2 text-lg">{f.parents}</p><p>{f.of}</p></div>))}
        {/* <p className="mt-6 font-mr text-maroon">आशीर्वाद</p><p className="font-mr">{c.elders}</p> */}
      </Section>
      <Section id="savedate" mr="तारीख ओळखा" title="Scratch to reveal"><Scratch /></Section>
      <Section id="couple" mr="चि. सौ. का. आणि चि." title="The couple">
        <div className="grid grid-cols-2 gap-4">{([[c.photos.bride, "चि. सौ. का.", c.brideMr, c.bride], [c.photos.groom, "चि.", c.groomMr, c.groom]] as const).map(([p, role, mr, en]) => (
          <figure key={en} className="tilt"><div className="ring-gold"><Photo p={p} className="h-64 w-full rounded-t-full sm:h-96" /></div><figcaption className="mt-3"><p className="text-sm text-maroon">{role}</p><p className="font-mr text-3xl text-maroon">{mr}</p><p className="font-serif text-xl">{en}</p></figcaption></figure>))}</div>
      </Section>
      <Section id="story" mr="आमची गोष्ट" title="Our story">
        <div className="tilt float mx-auto max-w-xs"><Photo p={c.photos.hands} className="deep h-96 w-full rounded-t-full border-4 border-double border-gold" /></div>
        <ol className="mx-auto mt-10 max-w-md border-l border-gold text-left">{c.story.map(([y, t, d]) => (
          <li key={y} className="relative pb-8 pl-6"><i className="absolute -left-[5px] top-2 h-2.5 w-2.5 rotate-45 bg-maroon" /><p className="text-sm text-maroon">{y}</p><h3 className="font-serif font-mr text-2xl">{t}</h3><p>{d}</p></li>))}</ol>
      </Section>
      <Scene p={c.photos.brideBack} line="दोन जीव, दोन कुटुंबे, एक नवे नाते" />
      {/* <Section id="events" mr="मंगल कार्यक्रम" title="Wedding events" dark>
        <div className="grid gap-x-8 sm:grid-cols-2">{c.events.map(e => (
          <article key={e.name} className="tilt card3d my-3 rounded-2xl border border-gold/60 p-6"><p className="font-mr text-3xl text-gold">{e.mr}</p><h3 className="font-serif text-2xl">{e.name}</h3><p className="mt-1">{e.when}</p><p className="text-sm opacity-80">{e.where}</p></article>))}</div>
      </Section> */}


<Section id="events" mr="मंगल कार्यक्रम" title="Wedding celebrations" dark>
  <div className="event-grid mx-auto grid max-w-5xl gap-7 md:grid-cols-2">
    {c.events.map((e, i) => {
      const isHaldi = e.name.toLowerCase().includes("haldi");
      // const image = isHaldi
      //   ? c.photos.bride.src
      //   : c.photos.groomPooja.src;
      const image = isHaldi
  ? "https://sagarmonika.com/images/haldi_1.png"
  : "https://www.weddingstoryinvites.com/themes/hindu/mandap-flux-desktop.jpg";

      const destination = encodeURIComponent(
        `${e.where}, Jalna, Maharashtra, India`
      );

      const directions =
        `https://www.google.com/maps/dir/?api=1&destination=${destination}`;

      return (
        <article
          key={e.name}
          className={`event-card ${isHaldi ? "haldi-card" : "wedding-card"}`}
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(25,10,5,.12), rgba(25,10,5,.88)), url("${image}")`
          }}
        >
          <div className="event-decoration" aria-hidden="true">
            <span>❋</span>
            <span>✺</span>
            <span>❋</span>
          </div>

          <div className="event-content">
            <div className="event-symbol">
              {isHaldi ? "🌼" : "🪔"}
            </div>

            <p className="font-mr text-3xl text-gold">
              {e.mr}
            </p>

            <h3 className="mt-2 font-serif text-3xl text-white">
              {e.name}
            </h3>

            <div className="event-divider">✦ ❋ ✦</div>

            <p className="event-detail">
              <CalendarDays size={19} />
              {e.when}
            </p>

            <p className="event-detail">
              <MapPin size={19} />
              {e.where}
            </p>

            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="event-directions"
            >
              <Navigation size={19} />
              Get Directions
            </a>
          </div>
        </article>
      );
    })}
  </div>
</Section>


      <Section id="gallery" mr="आठवणी" title="Photo gallery"><Gallery /></Section>
      <Scene p={c.photos.groomPooja} line="या आनंदसोहळ्यात आपण सहभागी व्हावे" />
      <Section id="countdown" mr="शुभ मुहूर्ताला" title="Counting the moments" dark><Countdown /><a className={`${btn} mt-8`} target="_blank" rel="noopener" href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${c.bride} & ${c.groom} wedding`)}&dates=20270212T064500Z/20270212T093000Z&location=${q}`}><CalendarDays size={18} />Calendar madhe add kara</a></Section>
      <Section id="blessing" mr="आशीर्वाद" title="Shower your blessings"><Akshata /></Section>
      <Section id="venue" mr="विवाह स्थळ" title="Venue">
        <h3 className="font-serif text-2xl">{c.venue.name}</h3><p>{c.venue.address}</p>
        <div className="relative my-6 h-64 overflow-hidden rounded-lg border border-gold"><p className="absolute inset-0 grid place-items-center p-4 text-sm">Use “Get directions” to open the map.</p><iframe title="Venue map" loading="lazy" className="relative h-full w-full" src={`https://maps.google.com/maps?q=${q}&output=embed`} /></div>
        <a className={btn} target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}><Navigation size={18} />Get directions</a>
      </Section>
      <Section id="rsvp" mr="आपली उपस्थिती" title="RSVP"><Rsvp /></Section>
      <Section id="contact" mr="संपर्क" title="Have Any Questions?">
        <h3 className="font-semibold text-maroon">For Any Queries &amp; Assistance</h3>
        <p className="mx-auto mt-2 max-w-md">For any queries, assistance or further information regarding the wedding celebration, please feel free to contact us.</p>
        <div className="mx-auto my-6 flex max-w-xs flex-col gap-3">
          {c.contacts.map(n => <a key={n} href={`tel:+91${n}`} className={`${btn} text-xl tracking-wide`}><Phone size={18} />{n}</a>)}
          <a className={`${btn} !bg-maroon !text-ivory !border-gold`} target="_blank" rel="noopener" href={wa(c.whatsapp, `Namaskar! I have a question about ${c.bride} and ${c.groom}’s wedding.`)}><MessageCircle size={18} />Chat on WhatsApp</a>
        </div>
      </Section>
      <Diyas />
      <footer className="bg-brown px-6 py-14 text-center text-ivory">
        <p className="font-mr text-xl leading-loose text-gold">आपली उपस्थिती हेच आमच्यासाठी अनमोल आशीर्वाद आहेत.</p>
        <Divider />
        <p className="font-serif text-3xl">{c.bride} &amp; {c.groom}</p>
              </footer>
      <Developer />
    </main>
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-gold bg-ivory" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      {nav.map(([id, label, Icon]) => <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className="flex min-h-[56px] max-w-[96px] flex-1 flex-col items-center justify-center text-xs text-maroon"><Icon size={18} />{label}</button>)}
    </nav>
  </>);
}
createRoot(document.getElementById("root")!).render(<App />);
