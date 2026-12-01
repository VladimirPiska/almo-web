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
  { src: "/img/k/n1.webp", title: "Bílý lesk s kamenem", note: "Lesklá dvířka, černá digestoř, kamenný obklad", alt: "Bílá lesklá kuchyně s kamenným obkladem a černou digestoří" },
  { src: "/img/k/n2.webp", title: "Rohový karusel", note: "Otočné police v rohové skříni", alt: "Detail rohové skříně s otočnými policemi" },
  { src: "/img/k/n3.webp", title: "Bílá s vestavnými spotřebiči", note: "Vysoká skříň, vestavná trouba, lednice", alt: "Bílá kuchyně s vestavnými spotřebiči" },
  { src: "/img/k/n4.webp", title: "Výsuvný odpadkový koš", note: "Třídění odpadu ve výsuvu pod dřezem", alt: "Výsuvný odpadkový koš pod kuchyňskou linkou" },
  { src: "/img/k/n5.webp", title: "Organizér v zásuvce", note: "Bílé přihrádky ve skleněné zásuvce", alt: "Zásuvka s bílými přihrádkami na skleněném dně" },
  { src: "/img/k/n6.webp", title: "Úzká kuchyně u okna", note: "Dubová deska, vestavná trouba, pracovní deska u okna", alt: "Úzká kuchyně s dubovou deskou u okna" },
  { src: "/img/k/n7.webp", title: "Tmavý ostrůvek", note: "Matná antracitová dvířka, dubová deska", alt: "Ostrůvek s tmavými dvířky a dubovou deskou" },
  { src: "/img/k/n8.webp", title: "Výsuvy v ostrůvku", note: "Tři zásuvky s vnitřním členěním", alt: "Ostrůvek s vysunutými zásuvkami" },
  { src: "/img/k/n9.webp", title: "Dub a antracit v L", note: "Tmavé fronty, světlá deska, LED osvětlení", alt: "Kuchyně ve tvaru L s tmavými frontami a dubovou deskou" },
  { src: "/img/k/n10.webp", title: "Šedý kámen", note: "Šedá pracovní deska, tmavá dvířka, LED", alt: "Kuchyně se šedou pracovní deskou a tmavými dvířky" },
  { src: "/img/k/n11.webp", title: "Bílá s ostrůvkem", note: "Dvojitá deska, lesklé fronty, dřevěný obklad", alt: "Bílá kuchyně s ostrůvkem a dřevěným obkladem" },
  { src: "/img/k/n12.webp", title: "Tmavý dub do kuchyně", note: "Dekor tmavého dubu, vestavné spotřebiče", alt: "Kuchyně z tmavého dubu s vestavnými spotřebiči" },
  { src: "/img/k/n13.webp", title: "Světlá L-kuchyně", note: "Dřevěná deska, bílá dvířka, digestoř", alt: "Světlá kuchyně ve tvaru L s dřevěnou deskou" },
  { src: "/img/k/n14.webp", title: "Černá baterie, dub", note: "Dubová deska, černý dřez, bílé fronty", alt: "Kuchyňský kout s dubovou deskou a černým dřezem" },
  { src: "/img/k/n15.webp", title: "Bílý ostrůvek s deskou", note: "Dubová deska, indukce, police", alt: "Bílý ostrůvek s dubovou deskou a indukční varnou deskou" },
  { src: "/img/k/n16.webp", title: "Antracit a dřevo", note: "Antracitové skříně, dubové horní linky", alt: "Antracitová kuchyně s dubovými horními skříňkami" },
  { src: "/img/k/n17.webp", title: "Malá kuchyně u okna", note: "Krémová dvířka, tmavý obklad, dubová deska", alt: "Malá kuchyně u okna s krémovými dvířky" },
  { src: "/img/k/n18.webp", title: "Světlá kuchyně s obkladem", note: "Tmavý obklad, bílé fronty, dubová deska", alt: "Světlá kuchyně s tmavým obkladem a dubovou deskou" },
  { src: "/img/k/n19.webp", title: "Dubová deska u okna", note: "Vestavná myčka, tmavé fronty, černý dřez", alt: "Dubová deska u okna s vestavnou myčkou" },
  { src: "/img/k/n20.webp", title: "Tmavá kuchyně s obkladem", note: "Tmavé fronty, dubová deska, LED pod linkou", alt: "Tmavá kuchyně s dubovou deskou a LED osvětlením" },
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
  const [all, setAll] = useState(false);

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
      if (i >= N && i < 2 * N) return;
      // skok o celou kopii: bez přichytávání, jinak s ním snap bojuje
      const el = row.current!;
      el.style.scrollSnapType = "none";
      el.scrollLeft += (i < N ? N : -N) * stride();
      el.style.scrollSnapType = "";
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
        <button className="pill" aria-expanded={all} aria-controls="vsechny-reference" onClick={() => setAll(!all)}>
          {all ? "Skrýt reference" : `Všechny reference (${N})`} <span aria-hidden className={all ? "flip" : undefined}>↓</span>
        </button>
      </p>

      {/* Všechny reference přímo na stránce, obrázky se načtou až po rozbalení */}
      {all && (
        <ul id="vsechny-reference" className="wrap ref-grid">
          {WORKS.map((w, i) => (
            <li key={w.src} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
              <button
                className="ref-photo"
                aria-label={`Zobrazit v karuselu: ${w.title}`}
                onClick={() => {
                  setPlaying(false);
                  // karusel přepnout hned, plynule posunout jen stránku (dvě plynulá posunutí naráz prohlížeč přeruší)
                  const r = row.current!;
                  r.scrollLeft = (index + i - active) * stride();
                  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  if (window.__lenis) window.__lenis.scrollTo(r, { offset: -(window.innerHeight - r.offsetHeight) / 2, duration: 1.1 });
                  else r.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
                }}
              >
                <Image src={w.src} alt={w.alt} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 320px" />
              </button>
              <p><strong>{w.title}</strong>{w.note}</p>
              <a
                href="#kontakt"
                onClick={() => window.dispatchEvent(new CustomEvent("almo:inspirace", { detail: { title: w.title, src: w.src } }))}
              >
                Chci něco podobného →
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
