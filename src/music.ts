import { useRef, useState } from "react";
import { config } from "./config";
// Plays config.music if set; otherwise an original instrumental made in the browser.
function synth() {
  const ctx = new AudioContext(), out = ctx.createGain(), echo = ctx.createDelay(), fb = ctx.createGain();
  out.gain.value = 0.5; echo.delayTime.value = 0.42; fb.gain.value = 0.35;
  out.connect(ctx.destination); out.connect(echo); echo.connect(fb); fb.connect(echo); echo.connect(ctx.destination);
  const note = (f: number, t: number, len: number, vol: number, type: OscillatorType = "sine") => {
    const o = ctx.createOscillator(), g = ctx.createGain(), v = ctx.createOscillator(), d = ctx.createGain();
    o.type = type; o.frequency.value = f; v.frequency.value = 5; d.gain.value = f * 0.006; v.connect(d); d.connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + len * 0.25); g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(g); g.connect(out); o.start(t); v.start(t); o.stop(t + len); v.stop(t + len);
  };
  const sa = 261.63, r = (s: number) => sa * Math.pow(2, s / 12);
  const tune = [-1, 2, 4, 6, 7, 4, 6, 9, 11, 12, 11, 9, 7, 6, 4, 2, 4, -1, 2, 0];
  let next = ctx.currentTime + 0.1, i = 0;
  const fill = () => {
    while (next < ctx.currentTime + 1.5) {
      note(r(tune[i % tune.length]), next, 1.3, 0.16);
      if (i % 4 === 0) [-12, -5, 0].forEach(s => note(r(s), next, 4.2, 0.03, "triangle"));
      next += i % 5 === 4 ? 1.5 : 0.75; i++;
    }
  };
  fill(); setInterval(fill, 500);
  return { play: () => ctx.resume(), pause: () => ctx.suspend() };
}
export function useMusic() {
  const player = useRef<{ play: () => unknown; pause: () => unknown }>();
  const [on, setOn] = useState(false);
  const toggle = () => {
    if (!player.current) {
      if (config.music) { const a = new Audio(config.music); a.loop = true; player.current = a; } else player.current = synth();
    }
    if (on) player.current.pause(); else player.current.play();
    setOn(!on);
  };
  return { on, toggle };
}
