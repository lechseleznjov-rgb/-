import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AGRO VELES - Торговая платформа",
  description: "Premium агро-трейдинговая платформа для расчёта сделок и управления заявками",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className="antialiased min-h-screen bg-[#0D1117]">
        {children}
      </body>
    </html>
  );
}
