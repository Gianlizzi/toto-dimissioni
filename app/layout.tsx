import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toto-Dimissioni",
  description: "Mercato live dimissionario",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}