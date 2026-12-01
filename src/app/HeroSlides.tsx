"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Každá fotka má své slovo do nadpisu „Kuchyně, ve které se …“ */
const SLIDES = [
  { src: "/img/k/hero.webp", word: "žije." },
  { src: "/img/k/k3.webp", word: "potkáváte." },
  { src: "/img/k/k2.webp", word: "vaří." },
  { src: "/img/k/k5.webp", word: "slaví." },
  { src: "/img/k/k6.webp", word: "snídá." },
];
const N = SLIDES.length;
const LONGEST = SLIDES.reduce((a, s) => (s.word.length > a.length ? s.word : a), "");
const INTERVAL = 8000; // jak dlouho fotka stojí; délka přechodu je v CSS (--hero-reveal)

/* Úvod přes celou obrazovku. Fotky leží na sobě. Nová se měkce odkryje zprava doleva
   a dosune se na místo, stará přitom pomalu odjíždí doleva a tmavne (paralaxa).
   Slovo v nadpisu se mění spolu s fotkou. */
export default function HeroSlides({ top, side, nav }: { top: ReactNode; side: ReactNode; nav: ReactNode }) {
  // tick = kolikátá výměna; z něj plyne aktuální i předchozí fotka
  const [tick, setTick] = useState(0);
  const hero = useRef<HTMLElement>(null);
  // další fotky stáhnout až po načtení stránky, ať nebrzdí první (hlavní) fotku
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const go = () => setTimeout(() => setRest(true), 600);
    if (document.readyState === "complete") { const t = go(); return () => clearTimeout(t); }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      // nestřídat, když je úvod schovaný pod zbytkem stránky nebo karta není vidět
      if (!document.hidden && window.scrollY < window.innerHeight) setTick((t) => t + 1);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  // opona: jak přes úvod najíždí zbytek stránky, úvod se lehce zmenší a ztmavne (--cover 0 → 1)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = hero.current;
      if (!el) return; // úvod už není na stránce (např. při přenačtení během vývoje)
      const c = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty("--cover", c.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const cur = tick % N;
  const prev = tick === 0 ? -1 : (tick - 1) % N;
  // dvě střídané třídy (a/b) spustí animace znovu i u fotky, která už jednou běžela
  const phase = tick % 2 ? "b" : "a";

  return (
    <header className="hero" ref={hero}>
      <div className="hero-slides" aria-hidden>
        {SLIDES.map((s, k) => {
          const cls =
            k === cur ? (tick === 0 ? "hero-slide is-first" : `hero-slide is-in ${phase}`)
            : k === prev ? `hero-slide is-out ${phase}`
            : "hero-slide";
          return (
            <div key={s.src} className={cls}>
              {(k === 0 || rest) && <Image src={s.src} alt="" fill sizes="100vw" priority={k === 0} />}
            </div>
          );
        })}
      </div>
      <div className="hero-shade" />

      {top}

      <div className="hero-bottom">
        {side}
        <h1 className="headline" aria-label="Kuchyně, ve které se žije.">
          <span className="hl-line" aria-hidden>Kuchyně,</span>
          <span className="hl-line" aria-hidden>ve které se</span>
          <span className="hl-line" aria-hidden>
            <span className="rotator">
              <span className="rotator-sizer">{LONGEST}</span>
              <span key={tick} className="rotator-word">{SLIDES[cur].word}</span>
            </span>
          </span>
        </h1>
      </div>

      <div className="hero-foot">
        <div className="hero-dots" aria-hidden>
          {SLIDES.map((s, k) => (
            <span key={s.src} className={k === cur ? "on" : undefined}>
              {k === cur && <i key={tick} style={{ animationDuration: `${INTERVAL}ms` }} />}
            </span>
          ))}
        </div>
        {nav}
      </div>
    </header>
  );
}
