import type { Metadata } from "next";
import "./globals.css";
import { OutfitFont, SourceCodeProFont } from "../lib/font";


export const metadata: Metadata = {
  title: "RABE Marcellin — Développeur full stack",
  description:
    "J’aide les équipes qui ont déjà un produit web à faire avancer l’interface, afin de livrer sans repartir de zéro.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${SourceCodeProFont.variable} ${OutfitFont.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-text">{children}</body>
    </html>
  );
}
