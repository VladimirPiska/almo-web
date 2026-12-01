"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const STEPS = [
  { at: 0, tab: "Výkres", title: "Nezávazná konzultace", text: "Vyplňte poptávku nebo zavolejte. Domluvíme termín a projdeme, jak doma vaříte a žijete." },
  { at: 0.5, tab: "Návrh", title: "Návrh na míru", text: "Navrhneme kuchyň přesně podle vašeho prostoru, stylu a rozpočtu." },
  { at: 1, tab: "Hotovo", title: "Výroba a montáž", text: "Kuchyň vyrobíme a namontujeme. Předáme vám ji hotovou a uklizenou." },
];

const LEAD = 0.05, SPAN = 0.85; // rezerva na začátku a konci rolování
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function Process() {
  const [p, setP] = useState(0); // 0 = výkres, 1 = hotová kuchyň
  const value = useRef(0);
  const vel = useRef(0);
  const raf = useRef(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; engaged: boolean } | null>(null);
  const samples = useRef<{ x: number; t: number }[]>([]);

  const set = (v: number) => { value.current = v; setP(v); };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const target = useRef(0);

  // Kriticky tlumená pružina. Smyčka běží dál a jen se jí mění cíl, takže ji
  // časté události (rolování) nerestartují a rychlost zůstane zachovaná.
  const springTo = useCallback((to: number, response = 0.45) => {
    target.current = to;
    if (reduced()) { vel.current = 0; return set(to); }
    if (raf.current) return;
    const k = (2 * Math.PI) / response;
    let last: number | null = null;
    const tick = (now: number) => {
      const dt = last === null ? 1 / 60 : Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const goal = target.current;
      vel.current += (-k * k * (value.current - goal) - 2 * k * vel.current) * dt;
      const x = value.current + vel.current * dt;
      if (Math.abs(x - goal) < 0.001 && Math.abs(vel.current) < 0.01) {
        vel.current = 0;
        raf.current = 0;
        return set(goal);
      }
      set(clamp(x));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  const stop = () => { cancelAnimationFrame(raf.current); raf.current = 0; };

  // Rolování stránky "staví" kuchyň, dokud je sekce přilepená k obrazovce.
  // Hodnota jde 1:1 s polohou stránky, bez zpoždění.
  useEffect(() => {
    if (reduced()) { raf.current = requestAnimationFrame(() => set(0.5)); return; }
    const onScroll = () => {
      const el = track.current;
      if (!el || drag.current?.engaged) return;
      const r = el.getBoundingClientRect();
      const progress = -r.top / (r.height - window.innerHeight);
      const to = clamp((progress - LEAD) / SPAN);
      // velký rozdíl (po ručním tažení) se dorovná plynule, jinak okamžitě
      if (Math.abs(to - value.current) > 0.15) return springTo(to, 0.3);
      stop();
      vel.current = 0;
      set(to);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stop();
    };
  }, [springTo]);

  // Klik na krok posune stránku, aby rolování a obraz zůstaly v souladu
  function goTo(at: number) {
    const el = track.current;
    if (!el || reduced()) return springTo(at);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (LEAD + at * SPAN) * (el.offsetHeight - window.innerHeight);
    // s plynulým rolováním (Polish.tsx) posouvat přes Lenis, ať se s ním nativní posun nepere
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  const pos = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return clamp((e.clientX - r.left) / r.width);
  };

  function down(e: React.PointerEvent<HTMLDivElement>) {
    drag.current = { startX: e.clientX, engaged: false };
    samples.current = [];
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    if (!d.engaged) {
      if (Math.abs(e.clientX - d.startX) < 6) return; // ať svislé rolování prstem neposune táhlo
      d.engaged = true;
      stop();
      vel.current = 0;
    }
    const x = pos(e);
    samples.current = [...samples.current.slice(-4), { x, t: e.timeStamp }];
    set(x);
  }

  function up(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.engaged) return springTo(pos(e)); // obyčejné klepnutí
    const s = samples.current;
    const a = s[0], b = s[s.length - 1];
    const v = a && b && b.t > a.t && e.timeStamp - b.t < 80 ? (b.x - a.x) / ((b.t - a.t) / 1000) : 0;
    vel.current = v;
    springTo(clamp(value.current + v * 0.15)); // dojezd po směru tahu
  }

  const active = p < 0.28 ? 0 : p < 0.8 ? 1 : 2;

  return (
    <div className="process-track" ref={track}>
      <div className="process-stick">
        <div className="wrap process">
      <div
        className="reveal"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => (drag.current = null)}
      >
        <Image src="/img/vykres.svg?v=2" unoptimized alt="Výkres kuchyně s vinotékou" fill sizes="(max-width: 860px) 100vw, 820px" draggable={false} />
        <div className="reveal-photo" style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
          <Image src="/img/c/kuchyne-3.webp" alt="Stejná kuchyně po montáži" fill sizes="(max-width: 860px) 100vw, 820px" draggable={false} />
        </div>
        <div className="reveal-line" style={{ left: `${p * 100}%` }}>
          <button
            className="reveal-knob"
            style={{ translate: `-${p * 100}% -50%` }} // u krajů zůstane celý v obraze
            role="slider"
            aria-label="Od náčrtu po hotovou kuchyň"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(p * 100)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") goTo(clamp(value.current - 0.1));
              if (e.key === "ArrowRight") goTo(clamp(value.current + 0.1));
            }}
          >
            <span aria-hidden>‹ ›</span>
          </button>
        </div>
      </div>

      <div className="process-side">
        <h2 className="h2 process-title">Od prvního náčrtu po montáž.</h2>
        <p className="process-hint">Rolujte, nebo táhněte za obrázek.</p>
      <ol className="process-steps">
        {STEPS.map((s, i) => (
          <li key={s.tab} className={i === active ? "on" : undefined}>
            <button onClick={() => goTo(s.at)} aria-current={i === active ? "step" : undefined}>
              <span className="process-tab">{s.tab}</span>
              <strong>{s.title}</strong>
              <span className="process-text">{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
      </div>
        </div>
      </div>
    </div>
  );
}
