import { Collector } from '@/types/collector';

export const fetchNearbyCollectors = async (): Promise<Collector[]> => {
  // In real implementation:
  // const res = await fetch('/api/collectors/nearby');
  // return res.json();
  
  return [
    {
      id: '1',
      name: 'Njoya kum',
      location: 'Malingo Junction',
      rating: 4.4,
      priceRange: '1000xaf - 5000xaf',
      workingDays: 'Tue, Wed, Sat',
      wasteType: 'Organic only',
      avatarUrl: '/icons/collector-avatar.svg',
    },
    {
      id: '2',
      name: 'Mbianou kum',
      location: 'Checkpoint',
      rating: 4.2,
      priceRange: '2000xaf - 6000xaf',
      workingDays: 'Mon, Fri',
      wasteType: 'Plastic only',
      avatarUrl: '/icons/collector-avatar.svg',
    },
  ];
};