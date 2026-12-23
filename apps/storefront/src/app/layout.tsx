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
  metadataBase: new URL("https://acom-pearl.vercel.app"),
  title: {
    default: "ACOM — Everyday Utility. Engineered to Last.",
    template: "%s — ACOM",
  },
  description:
    "Curated everyday smart gadgets for homes, cars, and travel — online-only store with tracked pan-India delivery.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ACOM",
    title: "ACOM — Everyday Utility. Engineered to Last.",
    description:
      "Curated everyday smart gadgets for homes, cars, and travel — flat ₹60 tracked pan-India shipping.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACOM — Everyday Utility. Engineered to Last.",
    description:
      "Curated everyday smart gadgets for homes, cars, and travel — flat ₹60 tracked pan-India shipping.",
  },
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
