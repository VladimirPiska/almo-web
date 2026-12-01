import InquiryForm from "./InquiryForm";
import WhatList from "./WhatList";
import Process from "./Process";
import Gallery from "./Gallery";
import AnchorScroll from "./AnchorScroll";
import HeroSlides from "./HeroSlides";
import ScrollReveal from "./ScrollReveal";
import SiteBar from "./SiteBar";
import Polish from "./Polish";

const PHONE = "+420 605 832 038";
const EMAIL = "info@almointerier.cz";

/* Nadpis sekce: název velkými proloženými písmeny, uprostřed */
function SectionHead({ children }: { children: React.ReactNode }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title">{children}</h2>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <AnchorScroll />
      <ScrollReveal />
      <SiteBar />
      <Polish />
      {/* Hero: fotky přes celou obrazovku jedou doleva, slovo v nadpisu se mění s nimi */}
      <HeroSlides
        top={
          <div className="hero-top">
            <nav className="hero-menu" aria-label="Hlavní navigace">
              <a href="#realizace">Realizace</a>
              <a href="#postup">Jak pracujeme</a>
              <a href="#kontakt">Kontakt</a>
            </nav>
          </div>
        }
        side={
          // velké logo vlevo dole, postavené z textu podle loga ALMO INTERIER
          // odkaz nikam nevede, jen plynule vyjede nahoru (obsluhuje AnchorScroll.tsx)
          <a href="#top" className="brand" aria-label="ALMO INTERIER – zpět na úvod">
            <span className="brand-box">ALMO</span>
            <span className="brand-rest">INTERIER</span>
          </a>
        }
        nav={
          <nav className="hero-nav" aria-label="Rychlé odkazy">
            <a href="#realizace">Prohlédnout realizace <span aria-hidden>→</span></a>
            <a href="#kontakt">Konzultace zdarma <span aria-hidden>→</span></a>
          </nav>
        }
      />

      <main>
        {/* Co děláme */}
        <section id="co-delame" className="what">
          {/* místo čáry s popiskem: značka ALMO uprostřed */}
          <div className="what-mark">
            <span className="what-logo" aria-hidden>ALMO</span>
            <SectionHead>Co děláme</SectionHead>
          </div>
          <WhatList />
        </section>

        {/* Postup */}
        <section id="postup" className="block">
          <div className="wrap"><SectionHead>Jak pracujeme</SectionHead></div>
          <Process />
        </section>

        {/* Realizace */}
        <section id="realizace" className="block">
          <div className="wrap"><SectionHead>Realizace</SectionHead></div>
          <Gallery />
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="contact-band">
          <div className="wrap">
            <SectionHead>Kontakt</SectionHead>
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

      {/* Patička: tmavá, úzká, s malým logem */}
      <footer className="foot">
        <div className="wrap foot-top">
          <div className="foot-brand">
            <span className="foot-logo"><span className="bar-box">ALMO</span><span className="bar-rest">INTERIER</span></span>
            <p className="foot-lead">Nevyrábíme kuchyně z katalogu. Stavíme místa, kde se u stolu sejde celá rodina.</p>
          </div>
          <div>
            <h3 className="foot-h">Kontakt</h3>
            <p><a href="tel:+420605832038">{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
          <div>
            <h3 className="foot-h">Showroom</h3>
            <p>Masarykova 94a<br />252 19 Rudná u Prahy<br />Otevírací doba dle domluvy</p>
          </div>
        </div>
        <div className="wrap foot-bottom">
          <p>© 2026 ALMO interier s.r.o. · IČO 24510564 · DIČ [DOPLNIT] · Zapsaná v OR [DOPLNIT: spisová značka]</p>
          <a href="/ochrana-osobnich-udaju">Ochrana osobních údajů</a>
        </div>
      </footer>
    </>
  );
}
