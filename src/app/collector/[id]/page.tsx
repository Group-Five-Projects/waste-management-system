import { CollectorProfile } from '@/components/sections/collector/CollectorProfile';

interface CollectorProfilePageProps {
  params: {
    id: string;
  };
}

export default function CollectorProfilePage({ params }: CollectorProfilePageProps) {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <CollectorProfile collectorId={params.id} />
      </div>
    </main>
  );
}