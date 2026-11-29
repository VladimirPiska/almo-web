import Image from "next/image";
import InquiryForm from "./InquiryForm";
import WhatList from "./WhatList";
import Process from "./Process";
import Gallery from "./Gallery";
import AnchorScroll from "./AnchorScroll";

const PHONE = "+420 605 832 038";
const EMAIL = "info@almointerier.cz";

function Label({ children }: { children: React.ReactNode }) {
  return <div className="label">{children}</div>;
}

export default function Page() {
  return (
    <>
      <AnchorScroll />
      {/* Hero */}
      <header className="hero">
        <Image src="/img/k/hero.webp" alt="" fill priority sizes="100vw" className="hero-img" />
        <div className="hero-shade" />

        <div className="hero-top">
          <a href="https://almo-interier.cz/" className="hero-logo" aria-label="ALMO interiér – úvod">
            <Image src="/img/logo.webp" alt="ALMO interiér" width={140} height={38} priority />
          </a>
        </div>

        <div className="hero-bottom">
          <h1 className="wordmark">
            <span className="kicker">Kuchyně a interiéry na míru</span>
            ALMO
          </h1>
        </div>

        <nav className="hero-nav" aria-label="Hlavní navigace">
          <a href="#realizace">Realizace <span aria-hidden>→</span></a>
          <a href="#postup">Jak pracujeme <span aria-hidden>→</span></a>
          <a href="#kontakt">Kontakt <span aria-hidden>→</span></a>
        </nav>
      </header>

      <main>
        {/* Co děláme */}
        <section className="what">
          <div className="wrap"><Label>Co děláme</Label></div>
          <WhatList />
        </section>

        {/* Postup */}
        <section id="postup" className="block">
          <div className="wrap"><Label>Jak pracujeme</Label></div>
          <Process />
        </section>

        {/* Realizace */}
        <section id="realizace" className="block">
          <div className="wrap"><Label>Realizace</Label></div>
          <Gallery />
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="contact-band">
          <div className="wrap">
            <Label>Kontakt</Label>
            <div className="contact-grid">
              <div className="contact-intro">
                <h2>Pojďme si sednout nad vaší kuchyní.</h2>
                <p>Konzultace je zdarma. Schůzky preferujeme předem domluvené.</p>
                <a className="big-link" href="tel:+420605832038">{PHONE}</a>
                <a className="big-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <dl className="contact">
                  <div><dt>Showroom</dt><dd><a href="https://maps.google.com/?q=Masarykova+94a,+252+19+Rudná" target="_blank" rel="noopener">Masarykova 94a, Rudná u Prahy ↗</a></dd></div>
                  <div><dt>Otevírací doba</dt><dd>Dle domluvy</dd></div>
                </dl>
              </div>
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-mark" aria-hidden>ALMO</div>
        <div className="wrap foot-grid">
          <p className="foot-lead">Nevyrábíme kuchyně z katalogu. Stavíme místa, kde se u stolu sejde celá rodina.</p>
          <p>Masarykova 94a<br />252 19 Rudná u Prahy</p>
          <p><a href="tel:+420605832038">{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p className="small">© 2026 ALMO interier s.r.o. · IČO 24510564 · DIČ [DOPLNIT]<br />Zapsaná v OR [DOPLNIT: spisová značka]<br /><a href="/ochrana-osobnich-udaju">Ochrana osobních údajů</a></p>
        </div>
      </footer>
    </>
  );
}
