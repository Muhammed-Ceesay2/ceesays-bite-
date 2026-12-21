
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Ceesays Bites | Delicious Food, Great Moments",
  description:
    "Welcome to Ceesays Bites. Enjoy delicious meals prepared with love and fresh ingredients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        
        {/* Shared Navigation */}
<header>
  <Navbar />
</header>

        {/* Page Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Shared Footer */}
        <footer className="footer">
          <h2>
            Ceesays Bites<span>.</span>
          </h2>

          <p>Good Food. Great Moments.</p>

          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/menu">Our Menu</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <p>
            © 2026 Ceesays Bites. All rights reserved.
          </p>
        </footer>

      </body>
    </html>
  );
}
