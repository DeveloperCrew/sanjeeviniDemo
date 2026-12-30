import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  description:
    "Sample clinic website with rates in Marathi, Hindi and English and WhatsApp booking.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
