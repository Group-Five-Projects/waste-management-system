import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav/page";
import { ReportsProvider } from "@/lib/contexts/ReportContext";
import { CollectorProvider } from "@/lib/contexts/CollectorContext";
import { MarketplaceProvider } from "@/lib/contexts/MarketPlaceContext";
import { AuthProvider } from "@/lib/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Trash No Dey",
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
  applicationName: "Trash No Dey",
  openGraph: {
    type: "website",
    siteName: "Trash No Dey",
    title: "Trash No Dey",
    description: "A Progressive Web App built with Next.js 13",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${geistSans.variable}`}>
      <body className={`${poppins.className} antialiased`}>
        <AuthProvider>
          <CollectorProvider>
            <MarketplaceProvider>
              <ReportsProvider>
                {children}
                <AuthModal />

                <BottomNav />
              </ReportsProvider>
            </MarketplaceProvider>
          </CollectorProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
