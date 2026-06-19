import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import { LayoutGrid,LogOut  } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});
export const metadata: Metadata = {
  title: "Task Management Dashboard",
  description: "Technical Interview Case Study",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${poppins.className} bg-[#030712] min-h-screen text-slate-900 antialiased`}>
        <header className="bg-[#0a0a0a] border-b border-gray-700 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between text-white">
            <div className="flex items-center space-x-2 text-white gap-3 font-semibold">
              <span className="font-bold text-lg tracking-tight text-slate-900">
                <LayoutGrid className="text-white" />
              </span>
              Home
            </div>
            <div className="text-sm text-slate-300 hover:text-slate-100 font-medium cursor-pointer">
              <LogOut className="text-white" />
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#030712]">
          {children}
        </main>
      </body>
    </html>
  );
}
