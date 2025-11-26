import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Portfolio Saya",
  description: "Website pribadi dibuat dengan Next.js + TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
        {/* Navbar */}
        <nav className="bg-white shadow-lg px-6 py-3 flex justify-between items-center sticky top-0 z-50 rounded-b-xl border-b border-purple-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-purple-700 tracking-tight">MyPortfolio</span>
          </div>
          <div className="flex gap-4 md:gap-8">
            <Link href="/" className="font-semibold text-purple-700 px-3 py-2 rounded-lg hover:bg-purple-50 hover:text-purple-900 transition"></Link>
          </div>
        </nav>

        {/* Konten halaman */}
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
