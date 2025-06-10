import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav/page";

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
    <html lang="en">
      {" "}
      {/* Apply Poppins as the primary font variable */}
      <body>
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
