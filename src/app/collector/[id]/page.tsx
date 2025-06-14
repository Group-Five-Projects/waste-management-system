import { CollectorProfile } from '@/components/sections/collector/CollectorProfile';
import { Metadata, ResolvingMetadata } from 'next';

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

// Optional: If you need to generate dynamic metadata
export async function generateMetadata(
  { params }: Props,
 // parent: ResolvingMetadata
): Promise<Metadata> {
  return {
    title: `Collector ${params.id} Profile`,
  };
}