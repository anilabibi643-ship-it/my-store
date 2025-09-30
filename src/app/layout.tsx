import type { Metadata } from "next";
import "./../styles/globals.css";

export const metadata: Metadata = {
  title: "Shopping Store",
  description: "A modern shopping store built with Next.js 15 & TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">🛍️ My Store</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-blue-500">Home</a>
            <a href="/products" className="hover:text-blue-500">Products</a>
            <a href="/cart" className="hover:text-blue-500">Cart</a>
            <a href="/about" className="hover:text-blue-500">About</a>
            <a href="/contact" className="hover:text-blue-500">Contact</a>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-200 text-center py-4 mt-6">
          <p>© 2025 My Store. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
