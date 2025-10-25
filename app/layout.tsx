import type { Metadata } from "next";
import "@/lib/fontawesome";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wallet App",
  description: "A modern wallet application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
