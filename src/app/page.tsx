// app/page.tsx
"use client";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { MarketPreview } from "@/components/sections/home/MarketPreview";
import { NearbyCollectors } from "@/components/sections/home/NearbyCollectors";
import { WasteEducation } from "@/components/sections/home/WasteEducation";
//import { MapPin } from 'lucide-react';
import { useAuth } from "@/lib/contexts/AuthContext";
import SplashScreen1 from "./Splash1/page";

export default function Home() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <main className="pb-20 bg-[#f5f5f5]">
      <div className="max-w-760px mx-auto">
        <div className="flex items-center justify-between px-6 pt-5">
          <span className="font-semibold">Hello, Neighbour!!!</span>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => (window.location.href = "/authentication")}
                className="px-3 py-1 text-sm bg-emerald-500 text-white rounded hover:bg-emerald-600 transition"
              >
                Login
              </button>
            )}
          </div>
        </div>

        <HeroSection />
        <MarketPreview />
        <NearbyCollectors />
        {/* <WasteEducation /> */}
        <SplashScreen1 />
      </div>
    </main>
  );
}
