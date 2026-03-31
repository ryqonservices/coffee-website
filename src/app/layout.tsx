import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brewora | Crafted for slow mornings & bold minds",
  description: "A premium D2C coffee brand for the discerning ritualist.",
};

import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <div className="grain-overlay" />
        <CustomCursor />
        <Navbar />
        <SmoothScroll>
          <main className="">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
