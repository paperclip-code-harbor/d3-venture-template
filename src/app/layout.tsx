import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: process.env.VENTURE_NAME ?? "Venture",
  description: "Built with the LVSR D3 venture studio template",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
