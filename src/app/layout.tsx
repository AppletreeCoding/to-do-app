import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "To-Do App",
  description: "A clean, modern task manager",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-slate-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
