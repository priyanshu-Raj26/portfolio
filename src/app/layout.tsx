import type { Metadata, Viewport } from "next";
import {
  Anton,
  Instrument_Serif,
  Inter,
  JetBrains_Mono
} from "next/font/google";
import AnimationProvider from "../components/animation/AnimationProvider";
import "lenis/dist/lenis.css";
import "../styles/globals.scss";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  preload: true
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: "italic",
  preload: false
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: false
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  preload: false
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio.",
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#D9482B"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-motion="off"
      className={`${anton.variable} ${instrumentSerif.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  );
}
