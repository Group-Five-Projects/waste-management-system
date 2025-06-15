// app/collector/page.tsx
'use client';

import { CollectorsList } from '@/components/sections/collector/CollectorsList';
import { SearchHeader } from '@/components/sections/collector/SearchHeader';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function CollectorsPage() {
 

  return (
    <ProtectedRoute>
      <main className="pb-20">
        <div className="max-w-md mx-auto">

          <SearchHeader />
          <CollectorsList />
        </div>
      </main>
    </ProtectedRoute>
  );
}