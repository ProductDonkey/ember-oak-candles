import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "S&P 500 Top 100 — 2-Year Price Trends",
  description:
    "Dashboard of 2-year price trends for the 100 largest S&P 500 companies by index weight.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
