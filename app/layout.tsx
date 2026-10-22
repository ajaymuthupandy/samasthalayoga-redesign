import type { Metadata, Viewport } from "next";
import { Catamaran, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

// Original site fonts: Catamaran for display and text, Inter for interface.
const catamaran = Catamaran({ subsets: ["latin"], variable: "--font-catamaran", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bali Yoga Teacher Training | 200-Hour YTT | Samasthala Yoga",
    template: "%s",
  },
  description:
    "The Samasthala Yoga Bali Yoga Teacher Training intensive programme allows you to become versed in a true form of Yoga.",
  icons: { icon: "/images/logo-icon-100.png", apple: "/images/logo.png" },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_GB",
    images: ["/images/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" id="top" className={`${catamaran.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
