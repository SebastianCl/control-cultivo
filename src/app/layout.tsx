import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Link from "next/link";
import { Leaf } from "lucide-react";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Cultivo Casero",
  description: "Seguimiento de cultivo casero",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={outfit.className}>
        <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/30 shadow-[0_1px_12px_oklch(0.55_0.18_280/8%)]">
          <nav className="container mx-auto px-4 h-16 flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg text-purple-700 hover:text-purple-800 transition-colors"
            >
              <span className="icon-container-sm">
                <Leaf className="h-4 w-4 text-purple-600" />
              </span>
              Mi Cultivo
            </Link>
            <Link
              href="/plants"
              className="text-sm font-medium text-muted-foreground hover:text-purple-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-purple-100/60"
            >
              Plantas
            </Link>
          </nav>
        </header>
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
