import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veer Teja Computer & E-Mitra - Your Digital Seva Partner in Jodhpur",
  description: "Providing reliable digital services including RS-CIT, banking, KYC, and government document services in Jodhpur since 2010.",
  keywords: ["Veer Teja", "E-Mitra", "RS-CIT", "Digital Services", "Jodhpur", "Banking", "KYC", "Government Services"],
  authors: [{ name: "Veer Teja Computer & E-Mitra" }],
  openGraph: {
    title: "Veer Teja Computer & E-Mitra",
    description: "Your trusted Digital Seva Partner in Jodhpur providing comprehensive digital services",
    url: "https://veerteja.com",
    siteName: "Veer Teja Computer & E-Mitra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veer Teja Computer & E-Mitra",
    description: "Your trusted Digital Seva Partner in Jodhpur",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
