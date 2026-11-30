# ALMO web — plán práce

Web pro ALMO interiér (kuchyně a interiéry na míru, Rudná u Prahy). Next.js 16 (App Router), React 19, Tailwind 4, hosting na Vercelu.

Tento soubor je zadání pro nového přispěvatele a jeho AI asistenta. Přečti si ho celý před první úpravou.

## 1. Stav projektu

- Větev `almo-redesign` obsahuje celý redesign. Vychází z počátečního commitu `bb8fc4c`.
- `main` zatím obsahuje jen výchozí Next.js šablonu. Práci dělejte na větvi a mergujte až po schválení.
- Náhled se nasazuje přes Vercel preview (`npx vercel deploy`). Produkci nasazuje jen vlastník.

## 2. Spuštění

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # kontrola před commitem
npx tsc --noEmit   # typy
npx eslint         # lint
```

Před každou úpravou Next.js kódu si přečtěte `node_modules/next/dist/docs/` (viz `AGENTS.md`). Tato verze Next.js má breaking changes.

## 3. Struktura

| Soubor | Co dělá |
| --- | --- |
| `src/app/page.tsx` | Hlavní stránka: hero, sekce, kontakt, patička |
| `src/app/WhatList.tsx` | „Co děláme“ — rozbalovací seznam s fotkami a lightboxem |
| `src/app/Process.tsx` | „Jak pracujeme“ — kroky s výkresem |
| `src/app/Gallery.tsx` | „Realizace“ — karusel. Data jsou v poli `WORKS` |
| `src/app/InquiryForm.tsx` | Kontaktní formulář |
| `src/app/api/poptavka/route.ts` | API pro příjem poptávky |
| `src/app/ochrana-osobnich-udaju/page.tsx` | Stránka ochrany osobních údajů |
| `src/app/globals.css` | Všechny styly (barvy jsou v `:root`) |
| `public/img/` | Fotky. `k/` = realizace, `c/` = „Co děláme“, `n*.webp` = nové realizace |

## 4. Otevřené úkoly (v pořadí priority)

1. **Odesílání poptávek e-mailem (kritické).** `src/app/api/poptavka/route.ts` zatím jen validuje a loguje. Reálné poptávky se tedy ztrácejí. Doplňte odeslání na `info@almointerier.cz` v místě označeném `TODO`. Doporučeno: Resend přes Vercel Marketplace. Klíče patří do Vercel env (`vercel env`), ne do repozitáře.
2. **Údaje v patičce.** V `src/app/page.tsx` jsou dva zástupné texty: `DIČ [DOPLNIT]` a `Zapsaná v OR [DOPLNIT: spisová značka]`. Doplňte skutečné údaje od vlastníka. Nevymýšlejte je.
3. **Kontrola popisků nových realizací.** Dvacet popisků v `Gallery.tsx` (od `n1.webp` do `n20.webp`) napsala AI podle fotek. Projděte je s vlastníkem a opravte, co nesedí.
4. **Mobilní test.** Ověřte na mobilu (375 px a výš):
   - karusel `Realizace` — slidy musí zapadat celé, bez useknutí,
   - lightbox v „Co děláme“ — rychlost načtení,
   - kotvy v hlavičce a odkaz „Chci něco podobného“ — musí přesně skočit na sekci.
5. **Výkon fotek.** Realizace mají 26 slidů a každý je jeden webp. Zvažte menší varianty nebo lazy loading, pokud bude web pomalý.
6. **Čištění.** Zkontrolujte, které soubory v `public/` se nepoužívají (např. `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` z šablony), a případně je odstraňte.

## 5. Pravidla

- **Obsah je citlivý.** Ceny, údaje o firmě a kontakty měňte jen podle zadání vlastníka.
- **Žádné tajné klíče v gitu.** `.env*` je v `.gitignore`. Nahrávejte jen kód a veřejné fotky.
- **Commity.** Krátké předmětem česky nebo anglicky, jeden logický celek na commit. Každý commit musí projít `npm run build`.
- **Změny v UI ověřujte v prohlížeči.** Desktop i mobil. Typy a build nestačí.
- **Produkci nenasazujte.** Náhledy jsou v pořádku, produkci spouští jen vlastník.
- **Nezávislé úpravy CSS.** Před změnou `globals.css` si ověřte, kde se třída používá (`grep`). Karusel a lightbox mají vlastní třídy (`.walk-row`, `.lightbox`).

## 6. Jak předat hotovou práci

1. Větev pojmenujte podle úkolu, např. `fix/kontaktni-formular`.
2. Otevřete pull request do `almo-redesign` (nebo do `main`, pokud se tak domluvíte).
3. Do popisu PR napište, co se změnilo, jak to ověřit a jestli jste testovali na mobilu.
4. U UI změn přidejte screenshot z desktopu i mobilu.
