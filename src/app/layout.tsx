import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight, Lato } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: "italic", // používá se jen kurzíva (slovo v nadpisu úvodu)
  display: "swap",
  variable: "--serif",
});

// hlavní písmo webu (texty i velké nadpisy)
const text = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--text",
});

// písmo loga ALMO INTERIER, tlačítek a štítků
const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: "700", // tenké „INTERIER“ je v Inter Tight, ať se nestahují další 2 soubory
  display: "swap",
  variable: "--logo",
});

export const metadata: Metadata = {
  title: "ALMO interiér | Kuchyně a interiéry na míru",
  description:
    "Kuchyně, vestavné skříně a interiéry na míru. Domluvte si nezávaznou konzultaci v Rudné u Prahy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={`${serif.variable} ${lato.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
