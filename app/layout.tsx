import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Germany at the World Cup — 1934–2026",
  description: "An interactive history of Germany's FIFA World Cup results, rankings, and defining moments.",
  icons: {
    icon: "./favicon.svg",
    shortcut: "./favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
