import type { Metadata } from "next";
import { Geist } from "next/font/google"; // Corrected import for Geist Sans
import { Poppins } from "next/font/google"; // Import Poppins
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav/page";

const geistSans = Geist({ // Corrected variable name from Geist_Mono to Geist
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Define Poppins font
const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins", // Define a CSS variable for Poppins
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"], // Load all weights for flexibility
});

export const metadata: Metadata = {
  title: "My Next.js 13 PWA",
  description: "A Progressive Web App built with Next.js 13",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000",
  manifest: "/manifest.json",
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "My Next.js 13 PWA",
  },
  formatDetection: {
    telephone: false,
  },
  applicationName: "My Next.js 13 PWA",
  openGraph: {
    type: "website",
    siteName: "My Next.js 13 PWA",
    title: "My Next.js 13 PWA",
    description: "A Progressive Web App built with Next.js 13",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${geistSans.variable}`}> {/* Apply Poppins as the primary font variable */}
      <body
        className={`${poppins.className} antialiased`} // Apply Poppins directly to the body
      >
        {children}
        <BottomNav />
      </body>
    </html>
  );
}