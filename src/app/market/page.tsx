// app/market/page.tsx
'use client';

import { ProductGrid } from '@/components/sections/market/ProductGrid';
import { FiltersSection } from '@/components/sections/market/FiltersSection';

export default function MarketplacePage() {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b">
          <h1 className="text-xl font-bold text-gray-800">Market Place</h1>
        </div>
        
        <FiltersSection />
        <ProductGrid />
      </div>
    </main>
  );
}