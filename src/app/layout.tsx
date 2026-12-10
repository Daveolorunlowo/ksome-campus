import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ShellLayout } from "@/components/layout/ShellLayout";

export const metadata: Metadata = {
  title: "Tradehive | Campus Student Essentials & Market Deliveries",
  description: "Open-air student marketplace for gadgets, campus wears, footwear, cosmetics, sanitary kits, and room essentials delivered directly to your hostel door.",
};

export const viewport: Viewport = {
  themeColor: "#E63B2E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;700;800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[var(--background)] min-h-screen flex flex-col relative overflow-x-hidden selection:bg-[#E63B2E] selection:text-white">
        <ShellLayout>
          {children}
        </ShellLayout>
      </body>
    </html>
  );
}
