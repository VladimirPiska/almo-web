"use client";

import { useEffect, useState } from "react";

/* Tenká pevná lišta s logem, odkazy a tlačítkem. Objeví se, až návštěvník odroluje z úvodu
   (úvod má vlastní menu, takže tam lišta není potřeba). */
export default function SiteBar() {
  const [shown, setShown] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setShown(window.scrollY > window.innerHeight * 0.85);
      // jaká sekce je právě pod textem: na hnědém kontaktu a tmavé patičce bude text světlý
      const under = document.elementsFromPoint(window.innerWidth / 2, 34).find((el) => !el.closest(".bar"));
      setTone(under?.closest(".contact-band, .foot, .hero") ? "light" : "dark");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className={`bar ${tone}${shown ? " on" : ""}`} inert={!shown}>
      <div className="bar-in">
        {/* #top obsluhuje AnchorScroll.tsx: plynule nahoru */}
        <a href="#top" className="bar-logo" aria-label="ALMO INTERIER – zpět nahoru">
          <span className="bar-box">ALMO</span><span className="bar-rest">INTERIER</span>
        </a>
        <nav className="bar-nav" aria-label="Menu">
          <a href="#co-delame">Co děláme</a>
          <a href="#postup">Jak pracujeme</a>
          <a href="#realizace">Realizace</a>
        </nav>
        <a href="#kontakt" className="bar-cta">Kontakt</a>
      </div>
    </div>
  );
}
