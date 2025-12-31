import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Inside GenAI",
  description: "A clarity engine for understanding Artificial Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx(inter.variable, "antialiased min-h-screen flex flex-col")}>
        <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8">
          {children}
        </main>

        {/* Subtle Footer */}
        <footer className="w-full py-6 text-center text-sm text-gray-400 opacity-60 hover:opacity-100 transition-opacity">
          <p>Built for clarity.</p>
        </footer>
      </body>
    </html>
  );
}
