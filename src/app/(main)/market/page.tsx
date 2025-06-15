// app/market/page.tsx
"use client";

import { ProductGrid } from "@/components/sections/market/ProductGrid";
import { FiltersSection } from "@/components/sections/market/FiltersSection";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/lib/contexts/AuthContext";
import { ArrowLeft, Link } from "lucide-react";

export default function MarketplacePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <main className="pb-20">
        <div className="max-w-md mx-auto">
          <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
            <Link className="mr-3" href="/homepage">
              <ArrowLeft />
            </Link>
            <h1 className="text-xl font-semibold text-zinc-900">
              Market Place
            </h1>
            <span className="text-sm font-medium">{user?.name}</span>
          </div>

          <FiltersSection />
          <ProductGrid />
        </div>
      </main>
    </ProtectedRoute>
  );
}
