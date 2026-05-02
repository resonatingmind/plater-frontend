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
  title: {
    default: "Plater — QR Ordering for Modern Restaurants",
    template: "%s | Plater"
  },
  description: "Plater is the ultimate restaurant operating system. QR-powered ordering, real-time analytics, and seamless payments for modern Indian restaurants.",
  keywords: ["restaurant management", "QR code ordering", "restaurant POS", "digital menu", "Indian restaurants", "Plater"],
  authors: [{ name: "Plater Team" }],
  creator: "Plater",
  publisher: "Plater",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.FRONTEND_URL || 'https://www.plater.live'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Plater — QR Ordering for Modern Restaurants",
    description: "QR-powered ordering and payments for modern Indian restaurants. No hardware. No chaos.",
    url: 'https://www.plater.live',
    siteName: 'Plater',
    images: [
      {
        url: '/og-image.png', // User should provide this
        width: 1200,
        height: 630,
        alt: 'Plater - Modern Restaurant OS',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Plater — QR Ordering for Modern Restaurants",
    description: "QR-powered ordering and payments for modern Indian restaurants. No hardware. No chaos.",
    images: ['/og-image.png'],
    creator: '@plater_live',
  },
  icons: {
    icon: '/Circular-favicon.png',
    shortcut: '/Circular-favicon.png',
    apple: '/Circular-favicon.png',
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
