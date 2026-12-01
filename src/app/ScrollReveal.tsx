"use client";

import { useEffect } from "react";

/* Obsah sekcí se při dorolování jemně vynoří zdola.
   Třídu přidává až JavaScript, takže bez něj je všechno normálně vidět. */
const TARGETS = [
  ".block .sec-head",
  ".contact-band .sec-head",
  ".what-mark",
  ".what-list > li",
  ".process-side",
  ".process .reveal",
  ".carousel",
  ".contact-intro",
  ".contact-grid > .form",
  ".foot-top > *",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)];
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("sr-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => {
      // co už je na obrazovce (nebo nad ní), neschovávat
      if (el.getBoundingClientRect().top < vh) return;
      // sousedé v jednom seznamu se vynoří postupně
      const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--sr-delay", `${Math.min(i, 5) * 70}ms`);
      el.classList.add("sr");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
