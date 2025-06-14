
import { CollectorProfile } from '@/components/sections/collector/CollectorProfile';
import { Metadata } from 'next';

// Fix 1: Use the correct type for Next.js App Router pages
interface PageProps {
  params: { id: string };
  searchParams: Record<string, string | string[] | undefined>;
}

export default function CollectorProfilePage({ params }: PageProps) {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <CollectorProfile collectorId={params.id} />
      </div>
    </main>
  );
}

// Fix 2: Use the same PageProps type for generateMetadata
export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  return {
    title: `Collector ${params.id} Profile`,
  };
}