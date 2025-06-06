import { CollectorsList } from '@/components/sections/collector/CollectorsList';
import { SearchHeader } from '@/components/sections/collector/SearchHeader';


export default function CollectorsPage() {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <SearchHeader />
        <CollectorsList />
      </div>
      
    </main>
  );
}