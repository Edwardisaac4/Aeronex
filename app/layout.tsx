import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollRefresh } from "@/components/motion/scroll-refresh";
import { Preloader } from "@/components/motion/preloader";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aeronex",
    template: "%s | Aeronex",
  },
  description:
    "Aeronex Integrated Service Ltd handles air cargo, freight forwarding and aviation support from a hangar at Murtala Muhammed International Airport, Lagos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} font-sans h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-card">
        <Preloader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-50 focus:flex focus:h-12 focus:items-center focus:bg-accent focus:px-6 focus:font-display text-label-caps uppercase text-navy"
        >
          Skip to content
        </a>
        <Header />
        {/* The header floats over the hero, so the page starts at the top of the viewport
            and each hero pads itself clear of the bar rather than the layout doing it. */}
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ScrollRefresh />
      </body>
    </html>
  );
}
