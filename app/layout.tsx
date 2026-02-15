import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DarkModeToggle from "@/components/DarkModeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Samuel - Frontend & Web3 Developer",
  description: "Building fast, modern web apps and Web3 products. Frontend & Web3 Developer specializing in React, Next.js, and blockchain technologies.",
  keywords: ["Frontend Developer", "Web3 Developer", "React", "Next.js", "TypeScript", "Blockchain", "Base", "Ethereum"],
  authors: [{ name: "Focus" }],
  openGraph: {
    title: "Samuel - Frontend & Web3 Developer",
    description: "Building fast, modern web apps and Web3 products",
    url: "https://samuel-portfolio.vercel.app",
    siteName: "Focus's Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel - Frontend & Web3 Developer",
    description: "Building fast, modern web apps and Web3 products",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground antialiased transition-colors duration-300`}>
        {children}
        <DarkModeToggle />
      </body>
    </html>
  );
}
