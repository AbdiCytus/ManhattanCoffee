import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import MusicPlayer from "./components/MusicPlayer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manhattan Coffee - Taste The Moment",
  description:
    "Manhattan Coffee menghadirkan pengalaman kopi premium dengan suasana elegan. Menu spesial, sajian autentik, dan momen tak terlupakan.",
  keywords: ["manhattan cafe", "coffee", "cafe kalimantan", "umamusume", "kopi premium"],
  openGraph: {
    title: "Manhattan Coffee - Taste The Moment",
    description: "Pengalaman kopi premium dengan suasana elegan dan sajian autentik.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen">
        <ThemeProvider>
          {children}
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
