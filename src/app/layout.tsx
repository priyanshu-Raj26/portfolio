import type { Metadata, Viewport } from "next";
import {
  Anton,
  Instrument_Serif,
  Inter,
  JetBrains_Mono
} from "next/font/google";
import AnimationProvider from "../components/animation/AnimationProvider";
import { siteUrl } from "../lib/site-url";
import "lenis/dist/lenis.css";
import "../styles/globals.scss";

const description =
  "Priyanshu Raj is a backend-first MERN full-stack developer (B.Tech IT, graduating 2027) who shipped a 12-module platform at Infosys Springboard and is now aiming at full-stack and backend roles.";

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
  metadataBase: siteUrl,
  title: "Portfolio",
  description,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/about.md",
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Portfolio",
    description,
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio",
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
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
