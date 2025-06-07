import { HeroSection } from '@/components/sections/home/HeroSection';
import { MarketPreview } from '@/components/sections/home/MarketPreview';
import { NearbyCollectors } from '@/components/sections/home/NearbyCollectors';
import { WasteEducation } from '@/components/sections/home/WasteEducation';
import AuthenticationApp from "./authentication/page";
import { MapPin } from 'lucide-react';

export default function Home() {
  return (
    <main className="pb-20 bg-[#f5f5f5]"> {/* Padding bottom for bottom nav */}
      <div className="max-w-md mx-auto">
        <div className='flex items-center justify-between px-6 pt-5'>
          <span className='font-semibold'>Hello, Neighbour!!!</span>
          <span className='flex'><MapPin size={24}/><p className=''>Molyko</p></span>
        </div>
        
        <HeroSection />
        <MarketPreview />
        <NearbyCollectors />
        <WasteEducation />
      </div>
      
    </main>
  )
}