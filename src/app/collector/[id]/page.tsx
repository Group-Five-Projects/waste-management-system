import { CollectorProfile } from '@/components/sections/collector/CollectorProfile';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CollectorProfilePage({ params }: Props) {
  const { id } = await params;
  
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <CollectorProfile collectorId={id} />
      </div>
    </main>
  );
}