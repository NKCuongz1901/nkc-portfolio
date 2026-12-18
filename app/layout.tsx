import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import Header from "@/components/header";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({ variable: "--font-jetBrainsMono", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Khac Cuong — Software Engineer & Creative Thinker",
  description: "Khac Cuong (NKCuong), a software engineer based in Ho Chi Minh City. Explore full-stack web projects, thoughtful interfaces and playful digital experiences.",
  openGraph: { title: "Khac Cuong — Software Engineer", description: "Thoughtful code. Playful experiences. Selected projects and a little about the engineer behind them.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${jetBrainsMono.variable} ${manrope.variable}`}><a href="#main-content" className="skip-link">Skip to content</a><Header />{children}</body></html>;
}
