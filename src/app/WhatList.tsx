"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };
type Item = { id: string; label: string; text: string; photos: Photo[] };

const ITEMS: Item[] = [
  {
    id: "kuchyne", label: "Kuchyně na míru",
    text: "Linky do tvaru L i U, přesně na rozměr místnosti. Od matných dvířek po podsvícené pracovní desky.",
    photos: [
      { src: "/img/c/kuchyne-1.webp", alt: "Krémová kuchyně s dubovým obkladem a vestavěnými spotřebiči" },
      { src: "/img/c/kuchyne-2.webp", alt: "Kuchyně v odstínu taupe do tvaru U s podsvícením" },
      { src: "/img/c/kuchyne-3.webp", alt: "Šedá kuchyně s dubovou deskou a vinotékou" },
    ],
  },
  {
    id: "ostrovky", label: "Ostrůvky",
    text: "Ostrůvek jako centrum domova. Na vaření, snídaně u baru i společné večery.",
    photos: [
      { src: "/img/c/ostrovky-1.webp", alt: "Ostrůvek s kamennou deskou a barovými židlemi" },
      { src: "/img/c/ostrovky-2.webp", alt: "Antracitový ostrůvek s dubovou deskou" },
      { src: "/img/c/ostrovky-3.webp", alt: "Ostrůvek z tmavého dekoru s dubovou deskou" },
    ],
  },
  {
    id: "skrine", label: "Vestavné skříně",
    text: "Vysoké sestavy od podlahy ke stropu. Spotřebiče, spíž i úložný prostor tam, kde je potřebujete.",
    photos: [
      { src: "/img/c/skrine-1.webp", alt: "Stěna vysokých skříní s vestavěnými troubami" },
      { src: "/img/c/skrine-2.webp", alt: "Vysoká skříň se spíží a kávovým koutem" },
      { src: "/img/c/skrine-3.webp", alt: "Vestavné skříně v chodbě" },
    ],
  },
  {
    id: "detaily", label: "Chytré detaily",
    text: "Výsuvné rohové systémy, integrované spotřebiče a pečlivě zpracované hrany desek.",
    photos: [
      { src: "/img/c/detaily-1.webp", alt: "Výsuvný rohový systém a zásuvky ve skříňce" },
      { src: "/img/c/detaily-2.webp", alt: "Dřez zapuštěný do dubové desky a vestavná myčka" },
      { src: "/img/c/detaily-3.webp", alt: "Detail kamenné hrany ostrůvku" },
    ],
  },
  {
    id: "interiery", label: "Celé interiéry",
    text: "Kuchyň navazuje na zbytek domova. Navrhujeme ji spolu s jídelnou, chodbou i obývákem.",
    photos: [
      { src: "/img/c/interiery-1.webp", alt: "Průhled do kuchyně v hnědých tónech" },
      { src: "/img/c/interiery-2.webp", alt: "Kuchyně s dubovou stěnou a vestavnými spotřebiči" },
      { src: "/img/c/interiery-3.webp", alt: "Obytný prostor s vestavěnou televizní skříní" },
    ],
  },
];

export default function WhatList() {
  const [open, setOpen] = useState<string | null>(null);
  const [lb, setLb] = useState<{ photos: Photo[]; i: number } | null>(null);
  // fotky položky se stahují až při najetí myší nebo prvním otevření (dřív se jich hned stahovalo 15)
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set());
  const see = (id: string) => setSeen((s) => (s.has(id) ? s : new Set(s).add(id)));
  const dlg = useRef<HTMLDialogElement>(null);

  /* Po otevření položky plynule posunout stránku tak, aby byl nadpis položky kousek pod
     horním textem a pod ním celé fotky.

     Vlastní animace (1,3 s, měkký rozjezd i dojezd) startuje hned po kliknutí, souběžně
     s rozbalováním panelu. Cíl se každý snímek přepočítá podle aktuálního rozložení, ale
     postup drží jednu křivku, takže na konci není co dorovnávat a nic necukne.
     Posun položky způsobený rozložením nad ní (zavírání jiné položky, přecentrování sekce)
     se odečítá zvlášť, takže se položka na obrazovce hýbe jen podle hladké křivky. */
  const scrollAnim = useRef<() => void>(undefined);
  function scrollToItem(li: HTMLElement) {
    scrollAnim.current?.(); // předchozí animace (rychlé klikání za sebou) skončí
    const gap = window.innerWidth < 760 ? 72 : 96; // místo pro horní text s logem a menu
    const DURATION = 1300;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // ease-in-out
    // poloha položky v dokumentu z rozložení stránky, bez vlivu animací (translate z ScrollReveal)
    const docTop = () => {
      let y = 0;
      for (let el: HTMLElement | null = li; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
      return y;
    };
    const getY = () => window.__lenis?.animatedScroll ?? window.scrollY;
    const setY = (y: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const v = Math.max(0, Math.min(max, y));
      if (window.__lenis) window.__lenis.scrollTo(v, { immediate: true, force: true });
      else window.scrollTo({ top: v, behavior: "instant" });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimeout(() => setY(docTop() - gap), 50); // vypnuté animace: rovnou skočit
      return;
    }

    // o kolik se položka v dokumentu posunula kvůli změnám nad ní (od začátku animace)
    const top0 = docTop();
    const shift = () => top0 - docTop();

    const start = getY();
    let t0 = -1; // čas začátku = první animační snímek
    let raf = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      ["wheel", "touchstart", "keydown"].forEach((t) => window.removeEventListener(t, onUser, true));
      scrollAnim.current = undefined;
    };
    // když návštěvník sám zatočí kolečkem, sáhne na displej nebo zmáčkne klávesu, pustit ho
    const onUser = (e: Event) => { if (e.isTrusted) stop(); };
    ["wheel", "touchstart", "keydown"].forEach((t) => window.addEventListener(t, onUser, { capture: true, passive: true }));
    scrollAnim.current = stop;

    const step = (now: number) => {
      if (t0 < 0) t0 = now;
      const p = Math.min(1, (now - t0) / DURATION);
      // hladká křivka k cíli + vyrovnání posunu rozložení nad položkou
      setY(start + (top0 - gap - start) * ease(p) - shift());
      if (p < 1) raf = requestAnimationFrame(step);
      else stop();
    };
    raf = requestAnimationFrame(step);
  }

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (lb && !d.open) d.showModal();
    if (!lb && d.open) d.close();
  }, [lb]);

  useEffect(() => {
    if (!lb) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setLb((s) => s && { ...s, i: (s.i + 1) % s.photos.length });
      if (e.key === "ArrowLeft") setLb((s) => s && { ...s, i: (s.i - 1 + s.photos.length) % s.photos.length });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lb]);

  return (
    <>
      <ul className="what-list">
        {ITEMS.map((it) => {
          const isOpen = open === it.id;
          return (
            <li key={it.id} className={isOpen ? "open" : undefined}>
              <button
                className="what-btn"
                aria-expanded={isOpen}
                aria-controls={`panel-${it.id}`}
                onPointerEnter={() => see(it.id)}
                onFocus={() => see(it.id)}
                onClick={(e) => {
                  see(it.id);
                  setOpen(isOpen ? null : it.id);
                  if (!isOpen) scrollToItem(e.currentTarget.closest("li")!);
                }}
              >
                <span className="what-label">{it.label}</span>
                <span className="what-plus" aria-hidden>+</span>
              </button>
              <div className="what-panel" id={`panel-${it.id}`} role="region" aria-label={it.label} inert={!isOpen}>
                <div className="what-panel-inner">
                  <p className="what-text">{it.text}</p>
                  <div className="what-photos">
                    {it.photos.map((p, i) => (
                      <button key={p.src} className="what-photo" onClick={() => setLb({ photos: it.photos, i })} aria-label={`Zvětšit: ${p.alt}`}>
                        {(seen.has(it.id) || isOpen) && <Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 80vw, 33vw" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dlg}
        className="lightbox"
        data-lenis-prevent
        onClose={() => setLb(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setLb(null); }}
      >
        {lb && (
          <>
            <figure key={lb.photos[lb.i].src}>
              <Image src={lb.photos[lb.i].src} alt={lb.photos[lb.i].alt} fill priority sizes="(max-width: 1600px) 92vw, 1400px" />
            </figure>
            <p className="lb-cap">{lb.photos[lb.i].alt} <span>{lb.i + 1} / {lb.photos.length}</span></p>
            <button className="lb-btn lb-close" onClick={() => setLb(null)} aria-label="Zavřít">✕</button>
            <button className="lb-btn lb-prev" onClick={() => setLb({ ...lb, i: (lb.i - 1 + lb.photos.length) % lb.photos.length })} aria-label="Předchozí">←</button>
            <button className="lb-btn lb-next" onClick={() => setLb({ ...lb, i: (lb.i + 1) % lb.photos.length })} aria-label="Další">→</button>
          </>
        )}
      </dialog>
    </>
  );
}
