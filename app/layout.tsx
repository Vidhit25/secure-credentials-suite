import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QRPass — Secure Credentials & QR Suite",
  description:
    "Generate strong passwords and custom QR codes for text, URLs, and Wi-Fi networks. Free, private, and instant.",
  keywords: [
    "password generator",
    "QR code generator",
    "Wi-Fi QR code",
    "secure password",
    "free tools",
  ],
  authors: [{ name: "Digital Heroes Co.", url: "https://digitalheroesco.com" }],
  openGraph: {
    title: "QRPass — Secure Credentials & QR Suite",
    description:
      "Generate strong passwords and custom QR codes for text, URLs, and Wi-Fi networks.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "QRPass — Secure Credentials & QR Suite",
    description:
      "Generate strong passwords and custom QR codes for text, URLs, and Wi-Fi networks.",
  },
  robots: { index: true, follow: true },
  themeColor: "#020409",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Preconnect to Google Fonts CDN for faster Inter font load */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
