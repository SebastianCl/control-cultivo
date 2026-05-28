import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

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
      <body className={inter.className}>
        <header className="border-b bg-white sticky top-0 z-50">
          <nav className="container mx-auto px-4 h-14 flex items-center gap-6">
            <Link
              href="/"
              className="font-bold text-lg text-green-700 hover:text-green-800"
            >
              🌱 Mi Cultivo
            </Link>
            <Link
              href="/plants"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Plantas
            </Link>
          </nav>
        </header>
        <main className="container mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
