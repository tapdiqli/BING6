import type { Metadata } from "next";
import { Cinzel, Manrope } from "next/font/google";
import { AdvertorialBar } from "@/components/AdvertorialBar";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "topukcasinodesk.com — Premier UK Casino Desk",
    template: "%s | topukcasinodesk.com",
  },
  description:
    "Compare trusted UK-licensed online casinos, welcome offers and safer-gambling resources on topukcasinodesk.com. 18+ only. Play responsibly.",
  metadataBase: new URL("https://topukcasinodesk.com"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${cinzel.variable} h-full antialiased`}>
      <body className="site-bg flex min-h-full w-full max-w-[100vw] flex-col overflow-x-clip font-sans">
        <AdvertorialBar />
        <Navbar />
        <div className="w-full flex-1">{children}</div>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
