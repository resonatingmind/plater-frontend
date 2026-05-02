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
  title: "Plater — QR Ordering for Modern Restaurants",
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
  },
  verification: {
    other: {
      "google-adsense-account": "ca-pub-7186985412565997",
    },
  },
};

import ToastProvider from "@/components/providers/ToastProvider";
import ReactQueryProvider from "@/components/providers/ReactQueryProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <ReactQueryProvider>
          <ToastProvider />
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}
