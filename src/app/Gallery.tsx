"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const WORKS = [
  { src: "/img/k/k3.webp", title: "Ostrůvek s kamenem", note: "Kamenná deska, šedomodrá dvířka, barové sezení", alt: "Ostrůvek s kamennou deskou a modrými barovými židlemi" },
  { src: "/img/k/k2.webp", title: "Antracit a dub", note: "Tmavá matná dvířka, dubová deska, ostrůvek", alt: "Antracitová kuchyně s ostrůvkem" },
  { src: "/img/k/k1.webp", title: "Šedá s vinotékou", note: "Dubový obklad, černá baterie, vinotéka", alt: "Šedá kuchyně s dubovou deskou a vinotékou" },
  { src: "/img/k/k4.webp", title: "Taupe do rohu", note: "Vysoké skříně s vestavěnými spotřebiči", alt: "Kuchyně v odstínu taupe do tvaru L" },
  { src: "/img/k/k5.webp", title: "Bílý ostrůvek", note: "Bílá dvířka, varná deska v ostrůvku", alt: "Bílá kuchyně s ostrůvkem a varnou deskou" },
  { src: "/img/k/k6.webp", title: "Podsvícená linka", note: "Taupe dvířka, světlá deska, okno nad linkou", alt: "Kuchyně taupe s podsvícenou pracovní deskou" },
];

const N = WORKS.length;
// tři kopie za sebou = nekonečná smyčka; po dojetí se tiše vrátíme do prostřední
const SLIDES = [...WORKS, ...WORKS, ...WORKS];

/* Karusel: velký snímek uprostřed, sousední vykukují. Svislé rolování stránky nechává být. */
export default function Gallery() {
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; from: number } | null>(null);
  const settle = useRef(0);
  const [index, setIndex] = useState(N);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  const stride = () => {
    const r = row.current!;
    return r.querySelector("figure")!.offsetWidth + parseFloat(getComputedStyle(r).columnGap);
  };
  const current = () => Math.round(row.current!.scrollLeft / stride());

  function go(i: number) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current!.scrollTo({ left: i * stride(), behavior: calm ? "auto" : "smooth" });
  }

  useEffect(() => {
    const r = row.current!;
    const center = () => { r.scrollLeft = N * stride(); setIndex(N); };
    center();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(() => setPlaying(false));
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(r);
    window.addEventListener("resize", center);
    return () => { io.disconnect(); window.removeEventListener("resize", center); };
  }, []);

  function onScroll() {
    setIndex(current());
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      if (drag.current) return;
      const i = current();
      if (i < N) row.current!.scrollLeft += N * stride();
      else if (i >= 2 * N) row.current!.scrollLeft -= N * stride();
    }, 140);
  }

  function release(x: number) {
    const d = drag.current;
    drag.current = null;
    setHeld(false);
    if (!d) return;
    row.current!.classList.remove("dragging");
    const moved = d.x - x;
    go(Math.abs(moved) > 60 ? d.from + Math.sign(moved) : d.from);
  }

  const active = ((index % N) + N) % N;

  return (
    <div className="carousel" aria-roledescription="karusel">
      <div
        className="walk-row"
        ref={row}
        tabIndex={0}
        role="region"
        aria-label="Fotky realizací"
        onScroll={onScroll}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          go(current() + (e.key === "ArrowRight" ? 1 : -1));
        }}
        // tažení myší; dotyk a trackpad obslouží prohlížeč sám
        onPointerDown={(e) => {
          setHeld(true);
          if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as HTMLElement).closest("a")) return;
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add("dragging");
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, from: current() };
        }}
        onPointerMove={(e) => {
          if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={(e) => release(e.clientX)}
        onPointerCancel={(e) => release(e.clientX)}
      >
        {SLIDES.map((w, i) => (
          <figure key={i} className={i === index ? "on" : undefined} aria-hidden={i !== index}>
            <Image src={w.src} alt={w.alt} fill sizes="(max-width: 760px) 86vw, 1000px" draggable={false} />
            <figcaption>
              <a
                href="#kontakt"
                tabIndex={i === index ? 0 : -1}
                onClick={() => window.dispatchEvent(new CustomEvent("almo:inspirace", { detail: { title: w.title, src: w.src } }))}
              >
                Chci něco podobného
              </a>
              <p><strong>{w.title}.</strong> {w.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="carousel-bar">
        <div className="dots">
          {WORKS.map((w, i) => (
            <button key={w.src} aria-label={w.title} aria-current={i === active} onClick={() => go(index + i - active)}>
              {i === active && (
                <i
                  key={index}
                  style={{ animationPlayState: playing && visible && !held ? "running" : "paused" }}
                  onAnimationEnd={() => go(current() + 1)}
                />
              )}
            </button>
          ))}
        </div>
        <button className="play" aria-label={playing ? "Pozastavit" : "Přehrát"} onClick={() => setPlaying(!playing)}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
          </svg>
        </button>
      </div>
      <p className="wrap carousel-all">
        <a className="pill" href="https://almo-interier.cz/reference">Všechny reference <span aria-hidden>→</span></a>
      </p>
    </div>
  );
}
