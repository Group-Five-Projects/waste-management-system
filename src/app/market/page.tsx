// app/market/page.tsx
'use client';

import { useState } from 'react';
import { ProductGrid } from '@/components/sections/market/ProductGrid';
import { FiltersSection } from '@/components/sections/market/FiltersSection';
import { FilterState } from '@/types/marketplace';

export default function MarketplacePage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    categories: [],
    locations: [],
    pricing: ''
  });

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b">
          <h1 className="text-xl font-bold text-gray-800">Market Place</h1>
        </div>
        
        <FiltersSection onFiltersChange={handleFiltersChange} />
        <ProductGrid filters={filters} />
      </div>
    </main>
  );
}