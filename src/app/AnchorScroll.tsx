"use client";

import { useEffect } from "react";

// Odkazy na kotvy na stránce přeskočí okamžitě na správné místo.
// Nativní skok prohlížeče na mobilu zastavil ~190 px před cílem.
export default function AnchorScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest("a[href^='#']");
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      // „#top“ (logo ALMO INTERIER): plynule zpět nahoru na úvod, bez kotvy v adrese
      if (id === "top") {
        e.preventDefault();
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4, immediate: calm, force: true });
        else window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
        history.pushState(null, "", location.pathname + location.search);
        return;
      }
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY;
      // při plynulém rolování (Polish.tsx) skočit přes Lenis, jinak by ho Lenis „dojížděl“
      if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: "auto" });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
