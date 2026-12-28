import type { Metadata } from "next";
import {
  Abril_Fatface,
  Audiowide,
  Bebas_Neue,
  Black_Ops_One,
  Bungee,
  Cinzel_Decorative,
  Creepster,
  Lobster,
  Monoton,
  Orbitron,
  Permanent_Marker,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Press_Start_2P,
  Righteous,
  Rubik_Glitch,
  Shrikhand,
  Silkscreen,
  Space_Mono,
  Special_Elite,
  Syne,
  UnifrakturMaguntia,
  VT323,
} from "next/font/google";
import { ChronoCompanion } from "@/components/chrono/ChronoCompanion";
import { CrtOverlay } from "@/components/layout/CrtOverlay";
import { ShellFooter } from "@/components/layout/ShellFooter";
import { TopBar } from "@/components/layout/TopBar";
import { PortfolioPreferencesProvider } from "@/context/PortfolioPreferencesContext";
import { TemPadProvider } from "@/context/TemPadContext";
import "./globals.css";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas-neue" });
const plusJakartaSans = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-plus-jakarta-sans" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });
const bungee = Bungee({ weight: "400", subsets: ["latin"], variable: "--font-bungee" });
const unifraktur = UnifrakturMaguntia({ weight: "400", subsets: ["latin"], variable: "--font-unifraktur" });
const shrikhand = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-shrikhand" });
const playfairDisplay = Playfair_Display({ weight: ["700"], style: ["italic"], subsets: ["latin"], variable: "--font-playfair" });
const monoton = Monoton({ weight: "400", subsets: ["latin"], variable: "--font-monoton" });
const pressStart2p = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press-start" });
const creepster = Creepster({ weight: "400", subsets: ["latin"], variable: "--font-creepster" });
const abrilFatface = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril" });
const permanentMarker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker" });
const rubikGlitch = Rubik_Glitch({ weight: "400", subsets: ["latin"], variable: "--font-glitch" });
const cinzelDeco = Cinzel_Decorative({ weight: ["700"], subsets: ["latin"], variable: "--font-cinzel" });
const vt323 = VT323({ weight: "400", subsets: ["latin"], variable: "--font-vt323" });
const orbitron = Orbitron({ weight: ["700"], subsets: ["latin"], variable: "--font-orbitron" });
const lobster = Lobster({ weight: "400", subsets: ["latin"], variable: "--font-lobster" });
const syne = Syne({ weight: ["800"], subsets: ["latin"], variable: "--font-syne" });
const silkscreen = Silkscreen({ weight: ["700"], subsets: ["latin"], variable: "--font-silkscreen" });
const specialElite = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--font-elite" });
const righteous = Righteous({ weight: "400", subsets: ["latin"], variable: "--font-righteous" });
const blackOpsOne = Black_Ops_One({ weight: "400", subsets: ["latin"], variable: "--font-blackops" });
const audiowide = Audiowide({ weight: "400", subsets: ["latin"], variable: "--font-audiowide" });

export const metadata: Metadata = {
  title: "AAT Chronicle Terminal | Aprio Adam Triansyah",
  description:
    "AI, Edge Computer Vision, and Full-Stack Systems portfolio of Aprio Adam Triansyah featuring interactive client-side AI demos in TemPad OS.",
};

const fontVars = [
  bebasNeue.variable,
  plusJakartaSans.variable,
  spaceMono.variable,
  bungee.variable,
  unifraktur.variable,
  shrikhand.variable,
  playfairDisplay.variable,
  monoton.variable,
  pressStart2p.variable,
  creepster.variable,
  abrilFatface.variable,
  permanentMarker.variable,
  rubikGlitch.variable,
  cinzelDeco.variable,
  vt323.variable,
  orbitron.variable,
  lobster.variable,
  syne.variable,
  silkscreen.variable,
  specialElite.variable,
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
          <TemPadProvider>
            <CrtOverlay />
            <div className="relative flex min-h-dvh flex-col">
              <TopBar />
              <main className="flex-1">{children}</main>
              <ShellFooter />
            </div>
            <ChronoCompanion />
          </TemPadProvider>
        </PortfolioPreferencesProvider>
      </body>
    </html>
  );
}
