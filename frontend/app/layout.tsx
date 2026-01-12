import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "MiniCommerce",
  description: "E-commerce assignment (Next.js + Express + MongoDB)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 pb-16 pt-6">{children}</main>
      </body>
    </html>
  );
}
