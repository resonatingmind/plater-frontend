import "./globals.css";
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "TableTab — QR Ordering for Modern Restaurants",
  description: "QR-powered ordering and payments for modern Indian restaurants. No hardware. No chaos.",
  icons: {
    icon: '/Circular-favicon.png',
    shortcut: '/Circular-favicon.png',
    apple: '/Circular-favicon.png',
    // You can even add specific sizes
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/Circular-favicon.png',
    },
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
