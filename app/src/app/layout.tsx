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
  title: "ClipReward | Get Paid to Craft Viral Clips",
  description:
    "ClipReward is the creator economy platform that pays editors and streamers for producing brand-ready clips with transparent rates and instant payouts.",
  openGraph: {
    title: "ClipReward | Get Paid to Craft Viral Clips",
    description:
      "Discover brand briefs, deliver short-form stories, and get paid in 48 hours.",
    url: "https://agentic-ed05d6ee.vercel.app",
    siteName: "ClipReward",
    images: [
      {
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "ClipReward platform preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClipReward | Get Paid to Craft Viral Clips",
    description:
      "Join ClipReward to monetize short-form storytelling with guaranteed payouts and smart workflows.",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
