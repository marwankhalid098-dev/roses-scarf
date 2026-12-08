import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Tajawal } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { LenisProvider } from "@/components/lenis-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roses Scarf | أناقة تليق بكِ",
  description:
    "Roses Scarf — علامة سودانية فاخرة للطرح والحجاب. خامات راقية وتصاميم تروي قصتك.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${playfair.variable} ${tajawal.variable}`}>
      <body className="min-h-screen antialiased">
        <CartProvider>
          <LenisProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  );
}
