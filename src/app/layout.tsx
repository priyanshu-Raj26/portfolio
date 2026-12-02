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

const siteTitle = "Priyanshu Raj | MERN Full-Stack Developer";
const description =
  "Backend-first MERN full-stack developer (B.Tech IT, 2027). Shipped a 12-module platform at Infosys Springboard. Open to internships and fresher roles.";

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
  title: siteTitle,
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
    title: siteTitle,
    description,
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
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
      className={`${anton.variable} ${instrumentSerif.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("portfolio-motion-off")==="true"){document.documentElement.setAttribute("data-motion","off")}else{document.documentElement.removeAttribute("data-motion")}}catch{}',
          }}
        />
      </head>
      <body>
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  );
}
