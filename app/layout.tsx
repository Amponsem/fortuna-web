import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fortuna — Institutional-Grade Trading Signals",
  description: "AI-powered trading signals built on 6 self-aware indicators, macro analysis, and algorithmic execution. From $49/month.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} bg-[#0a0a0f] text-white antialiased`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
