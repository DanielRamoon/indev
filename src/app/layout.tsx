import type { Metadata } from "next";
import { Manrope, Outfit } from "next/font/google";
import { ScrollScene } from "@/components/scroll-scene";
import { SiteIntro } from "@/components/site-intro";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "inDev | Soluções tecnológicas",
  description:
    "A inDev desenvolve softwares, sistemas e plataformas digitais sob medida para empresas que buscam inovação, eficiência e crescimento.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <ScrollScene />
        <div className="relative z-10">{children}</div>
        <SiteIntro />
      </body>
    </html>
  );
}
