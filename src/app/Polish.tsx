"use client";

import type Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window { __lenis?: Lenis }
}

/* Prémiové detaily, které nejsou vidět jako samostatný prvek:
   1) plynulé rolování kolečkem myši (Lenis), jen na počítači a bez omezených animací,
   2) vlastní kurzor nad fotkami s popiskem „Zobrazit“ (jen u fotek, které jdou zvětšit/otevřít). */
const CURSOR_TARGETS: [string, string][] = [
  [".what-photo, .ref-photo", "Zobrazit"],
];

export default function Polish() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  // plynulé rolování
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(pointer: fine)").matches;
    if (calm || !mouse) return;
    // knihovnu stáhnout až tady: mobil ani lidé s vypnutými animacemi ji vůbec nenačtou
    let lenis: Lenis | undefined;
    let dead = false;
    import("lenis").then(({ default: L }) => {
      if (dead) return;
      lenis = new L({
        lerp: 0.1,
        autoRaf: true,
        // Vodorovný pohyb touchpadem nad karuselem nechat prohlížeči (posune karusel).
        // Svislé rolování zůstává plynulé i nad karuselem: dřív se tam přepínalo na nativní
        // a stránka se u kontaktu „prala“ sama se sebou.
        virtualScroll: ({ deltaX, deltaY, event }) =>
          !(Math.abs(deltaX) > Math.abs(deltaY) && (event.target as Element | null)?.closest?.(".walk-row")),
      });
      window.__lenis = lenis;
    });
    return () => { dead = true; lenis?.destroy(); window.__lenis = undefined; };
  }, []);

  // kurzor nad fotkami
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = dot.current!;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as Element;
      const hit = CURSOR_TARGETS.find(([sel]) => t.closest?.(sel));
      setLabel(hit ? hit[1] : null);
    };
    const onLeave = () => setLabel(null);
    document.documentElement.classList.add("has-cursor");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={dot} className={label ? "cursor on" : "cursor"} aria-hidden>
      <span>{label}</span>
    </div>
  );
}
