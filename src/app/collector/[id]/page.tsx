import { CollectorProfile } from '@/components/sections/collector/CollectorProfile';


interface Props {
  params: { id: string };
}

export default function CollectorProfilePage({ params }: Props) {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <CollectorProfile collectorId={params.id} />
      </div>
    </main>
  );
}