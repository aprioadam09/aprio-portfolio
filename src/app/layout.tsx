import type { Metadata } from "next";
import {
  Abril_Fatface,
  Audiowide,
  Bebas_Neue,
  Black_Ops_One,
  Bungee,
  Cinzel,
  Cinzel_Decorative,
  Grenze_Gotisch,
  Monoton,
  Orbitron,
  Pirata_One,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Press_Start_2P,
  Righteous,
  Sigmar_One,
  Space_Mono,
  Syne,
  UnifrakturCook,
  UnifrakturMaguntia,
  Yeseva_One,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SoundtrackDock } from "@/components/audio/SoundtrackDock";
import { ChronoCompanion } from "@/components/chrono/ChronoCompanion";
import { CrtOverlay } from "@/components/layout/CrtOverlay";
import { ShellFooter } from "@/components/layout/ShellFooter";
import { TopBar } from "@/components/layout/TopBar";
import { TemPadShell } from "@/components/tempad/TemPadShell";
import { PortfolioPreferencesProvider } from "@/context/PortfolioPreferencesContext";
import { SoundtrackProvider } from "@/context/SoundtrackContext";
import { TemPadProvider } from "@/context/TemPadContext";
import "./globals.css";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas-neue" });
const plusJakartaSans = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-plus-jakarta-sans" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

// 19 curated Loki/TVA-era display, gothic, carved serif, art-deco, and CRT monospace fonts
const bungee = Bungee({ weight: "400", subsets: ["latin"], variable: "--font-bungee" });
const unifraktur = UnifrakturMaguntia({ weight: "400", subsets: ["latin"], variable: "--font-unifraktur" });
const unifrakturCook = UnifrakturCook({ weight: "700", subsets: ["latin"], variable: "--font-unifraktur-cook" });
const pirataOne = Pirata_One({ weight: "400", subsets: ["latin"], variable: "--font-pirata" });
const grenzeGotisch = Grenze_Gotisch({ weight: ["700"], subsets: ["latin"], variable: "--font-grenze" });
const playfairDisplay = Playfair_Display({ weight: ["700"], style: ["italic"], subsets: ["latin"], variable: "--font-playfair" });
const cinzelDeco = Cinzel_Decorative({ weight: ["700"], subsets: ["latin"], variable: "--font-cinzel-deco" });
const cinzel = Cinzel({ weight: ["700"], subsets: ["latin"], variable: "--font-cinzel" });
const abrilFatface = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril" });
const yesevaOne = Yeseva_One({ weight: "400", subsets: ["latin"], variable: "--font-yeseva" });
const monoton = Monoton({ weight: "400", subsets: ["latin"], variable: "--font-monoton" });
const orbitron = Orbitron({ weight: ["700"], subsets: ["latin"], variable: "--font-orbitron" });
const syne = Syne({ weight: ["800"], subsets: ["latin"], variable: "--font-syne" });
const sigmarOne = Sigmar_One({ weight: "400", subsets: ["latin"], variable: "--font-sigmar-one" });
const pressStart2p = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press-start" });
const righteous = Righteous({ weight: "400", subsets: ["latin"], variable: "--font-righteous" });
const blackOpsOne = Black_Ops_One({ weight: "400", subsets: ["latin"], variable: "--font-blackops" });
const audiowide = Audiowide({ weight: "400", subsets: ["latin"], variable: "--font-audiowide" });

export const metadata: Metadata = {
  title: "Aprio Adam Triansyah - Portfolio",
  description:
    "AI & Automation Engineer portfolio of Aprio Adam Triansyah featuring Edge Computer Vision (ONNX), SIBI MediaPipe, Local RAG, and enterprise automation.",
  openGraph: {
    title: "Aprio Adam Triansyah - Portfolio",
    description:
      "AI & Automation Engineer portfolio featuring live in-browser ONNX & MediaPipe AI demos inside TemPad OS.",
    type: "website",
  },
};

const fontVars = [
  bebasNeue.variable,
  plusJakartaSans.variable,
  spaceMono.variable,
  bungee.variable,
  unifraktur.variable,
  unifrakturCook.variable,
  pirataOne.variable,
  grenzeGotisch.variable,
  playfairDisplay.variable,
  cinzelDeco.variable,
  cinzel.variable,
  abrilFatface.variable,
  yesevaOne.variable,
  monoton.variable,
  orbitron.variable,
  syne.variable,
  sigmarOne.variable,
  pressStart2p.variable,
  righteous.variable,
  blackOpsOne.variable,
  audiowide.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVars}>
      <body className="antialiased">
        <PortfolioPreferencesProvider>
          <SoundtrackProvider>
            <TemPadProvider>
              <CrtOverlay />
              <div className="relative flex min-h-dvh flex-col">
                <TopBar />
                <main className="flex-1">{children}</main>
                <ShellFooter />
              </div>
              <SoundtrackDock />
              <ChronoCompanion />
              <TemPadShell />
            </TemPadProvider>
          </SoundtrackProvider>
        </PortfolioPreferencesProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
