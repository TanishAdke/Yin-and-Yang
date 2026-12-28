import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import CursorTrail from "@/components/CursorTrail";
import MotionProvider from "@/components/MotionProvider";
import PortfolioDock from "@/components/PortfolioDock";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanish Adke | AI & Fullstack Portfolio",
  description:
    "B.Tech AI & Data Science '27 — Frontend & Product Engineering (React 19, Next.js, TypeScript) balanced with AI, Hybrid RAG, FastAPI, and Rust systems.",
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
        <MotionProvider>
          <CursorTrail />
          {children}
          <PortfolioDock />
        </MotionProvider>
      </body>
    </html>
  );
}