import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Bellefair } from 'next/font/google';
import "./globals.css";

const bellefair = Bellefair({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bellefair',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Troy Hibachi Ramen",
  description: "Where the story of deliciousness unfolds in Troy, AL.",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
