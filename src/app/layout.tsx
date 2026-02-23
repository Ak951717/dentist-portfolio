import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/shared/json-ld";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Lumina Dental | Premium Clinical Care in Beverly Hills",
  description: "Excellence in dentistry. Experience the highest standard of oral health care with Lumina Dental. Specialized in cosmetic, restorative, and general dentistry.",
  openGraph: {
    title: "Lumina Dental | Premium Clinical Care",
    description: "Excellence in dentistry. Specialized in cosmetic, restorative, and general dentistry.",
    type: "website",
    locale: "en_US",
    url: "https://luminadental.com",
    siteName: "Lumina Dental",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Dental | Premium Clinical Care",
    description: "Excellence in dentistry. Specialized in cosmetic, restorative, and general dentistry.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
          outfit.variable
        )}
      >
        <JsonLd />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
