import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ACOM — Everyday Utility. Engineered to Last.",
    template: "%s — ACOM",
  },
  description:
    "Curated everyday smart gadgets for homes, cars, and travel — delivered across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-[#0B0D10]`}>
      <body className="flex min-h-screen flex-col bg-[#0B0D10] font-sans text-[#F5F5F7] antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
