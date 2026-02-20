import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/motion/system/LenisProvider";
import PageTransition from "@/components/motion/transitions/PageTransition";
import { TransitionProvider } from "@/components/motion/transitions/TransitionContext";
import Atmosphere from "@/components/motion/system/Atmosphere";

const sans = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TELHA CLARKE | Architecture Portfolio",
  description: "A premium architecture portfolio site inspired by Telha Clarke aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} font-sans antialiased text-foreground bg-background`}>
        <TransitionProvider>
          <LenisProvider>
            <Atmosphere
              grain={true}
              cursor={true}
              blobs={true}
              loader={true}
              aperture={true}
            />
            <Header />
            <PageTransition>
              <main className="min-h-screen">
                {children}
              </main>
            </PageTransition>
            <Footer />
          </LenisProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
