import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALMO interiér | Kuchyně a interiéry na míru",
  description:
    "Kuchyně, vestavné skříně a interiéry na míru. Domluvte si nezávaznou konzultaci v Rudné u Prahy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs">
      <body>{children}</body>
    </html>
  );
}
