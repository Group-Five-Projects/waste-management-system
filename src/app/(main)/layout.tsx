import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Poppins } from "next/font/google";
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
