import type { Metadata } from "next";
import {
  Bebas_Neue,
  Bungee,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Shrikhand,
  Space_Mono,
  UnifrakturMaguntia,
} from "next/font/google";
import { ChronoCompanion } from "@/components/chrono/ChronoCompanion";
import { CrtOverlay } from "@/components/layout/CrtOverlay";
import { ShellFooter } from "@/components/layout/ShellFooter";
import { TopBar } from "@/components/layout/TopBar";
import { PortfolioPreferencesProvider } from "@/context/PortfolioPreferencesContext";
import { TemPadProvider } from "@/context/TemPadContext";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

const bungee = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee",
});

const unifraktur = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-unifraktur",
});

const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shrikhand",
});

const playfairDisplay = Playfair_Display({
  weight: ["700"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "AAT Chronicle Terminal | Aprio Adam Triansyah",
  description:
    "AI, Edge Computer Vision, and Full-Stack Systems portfolio of Aprio Adam Triansyah featuring interactive client-side AI demos in TemPad OS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={[
        bebasNeue.variable,
        plusJakartaSans.variable,
        spaceMono.variable,
        bungee.variable,
        unifraktur.variable,
        shrikhand.variable,
        playfairDisplay.variable,
      ].join(" ")}
    >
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
