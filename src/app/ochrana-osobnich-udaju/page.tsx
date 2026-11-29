import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů | ALMO interiér",
  description: "Jak zpracováváme osobní údaje z poptávkového formuláře.",
};

const D = (t: string) => <mark className="todo">[DOPLNIT: {t}]</mark>;

export default function Privacy() {
  return (
    <main className="legal wrap">
      <p className="small"><Link href="/">← Zpět na úvod</Link></p>
      <h1 className="h2">Ochrana osobních údajů</h1>
      <p className="sub">Koncept. Před zveřejněním ho musí zkontrolovat provozovatel.</p>

      <h2>Správce údajů</h2>
      <p>
        ALMO interier s.r.o., Masarykova 94a, 252 19 Rudná u Prahy, IČO 24510564, {D("spisová značka v OR")}.<br />
        E-mail: info@almointerier.cz, telefon: +420 605 832 038.
      </p>

      <h2>Jaké údaje zpracováváme</h2>
      <p>Údaje, které nám vyplníte v poptávkovém formuláři: jméno, telefon, e-mail, typ kuchyně nebo interiéru, rozpočet a volný text. Pokud vyberete fotku z realizací, uložíme i její název.</p>

      <h2>Proč a na základě čeho</h2>
      <p>Abychom mohli vaši poptávku vyřídit a domluvit konzultaci, tedy kvůli jednání o smlouvě na vaši žádost. Údaje nevyužíváme k marketingu ani je neposíláme dál.</p>

      <h2>Jak dlouho je uchováváme</h2>
      <p>Poptávku uchováme 1 rok od posledního kontaktu. Pokud se z konzultace stane zakázka, údaje zůstanou po dobu danou účetními a daňovými předpisy.</p>

      <h2>Kdo má údaje k dispozici</h2>
      <p>Zpracovatelé: poskytovatel hostingu {D("např. Vercel")} a poskytovatel e-mailu {D("doplnit, až bude zapojen")}. Údaje se mohou zpracovávat mimo EU, pouze pokud to poskytovatel umožňuje na základě EU-US Data Privacy Framework nebo standardních smluvních doložek.</p>

      <h2>Vaše práva</h2>
      <p>Máte právo na přístup k údajům, na jejich opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku. Stížnost můžete podat u Úřadu pro ochranu osobních údajů, <a href="https://uoou.gov.cz">uoou.gov.cz</a>.</p>

      <h2>Cookies</h2>
      <p>Tento web nepoužívá analytické ani marketingové cookies a žádné skripty třetích stran.</p>
    </main>
  );
}
