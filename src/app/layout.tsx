import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";
import { WishlistProvider } from "../components/WishlistProvider/WishlistProvider";
import { CartProvider } from "../components/CartProvider/CartProvider";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart | Online Shopping for Quality Products at Great Prices",
  description: "Shop online with FreshCart! Discover a wide range of quality products at great prices. Enjoy easy online shopping, secure checkout, and a seamless shopping experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster position="top-center" />
        <WishlistProvider>
          <CartProvider>
            <Navbar />
            <Suspense fallback={<main className="min-h-[60vh] pt-32 text-center text-sm text-[#697586] max-[1024px]:pt-15" role="status">Loading FreshCart...</main>}>
              <main className="pt-32 max-[1024px]:pt-15">{children}</main>
            </Suspense>
          </CartProvider>
        </WishlistProvider>
        <Footer />
      </body>
    </html>
  );
}
