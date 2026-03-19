// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CozyThreads - Premium Blanket Store by Riffat Ismail",
  description: "Your one-stop shop for premium blankets, quilts, comforters, bedsheets, and pillow covers. Quality bedding for a cozy sleep experience.",
  keywords: "blankets, quilts, comforters, bedsheets, pillow covers, bedding, cozy threads, riffat ismail",
  authors: [{ name: "Riffat Ismail" }],
  openGraph: {
    title: "CozyThreads - Premium Bedding Store",
    description: "Discover our premium collection of blankets, quilts, comforters, bedsheets, and pillow covers",
    type: "website",
    locale: "en_US",
    siteName: "CozyThreads",
  },
  twitter: {
    card: "summary_large_image",
    title: "CozyThreads - Premium Bedding Store",
    description: "Your one-stop shop for premium bedding products",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <CartProvider>
          <Navbar />
          <main className="grow">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}