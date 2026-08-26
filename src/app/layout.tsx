import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Link from "next/link";
import { Leaf, Sprout } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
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
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className={outfit.className}>
        <header className="sticky top-0 z-50 bg-white/60 dark:bg-white/5 backdrop-blur-xl border-b border-white/30 dark:border-white/10 shadow-[0_1px_12px_oklch(0.55_0.18_280/8%)] dark:shadow-[0_1px_12px_oklch(0_0_0/30%)]">
          <nav className="container mx-auto px-4 h-16 flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg text-purple-700 hover:text-purple-800 dark:text-purple-300 dark:hover:text-purple-200 transition-colors"
            >
              <span className="icon-container-sm">
                <Leaf className="h-4 w-4 text-purple-600 dark:text-purple-300" />
              </span>
              Mi Cultivo
            </Link>
            <Link
              href="/plants"
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-purple-100/60 dark:hover:bg-purple-900/30"
            >
              <Sprout className="h-4 w-4" />
              Plantas
            </Link>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </nav>
        </header>
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

