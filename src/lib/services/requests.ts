import { CollectorRequest } from '@/types/collector';

export const createCollectorRequest = async (requestData: {
  userId: string;
  collectorId: string;
  numberOfBags: number;
  pickupDay: string;
  amount: number;
}): Promise<CollectorRequest> => {
  // In real implementation:
  // const res = await fetch('/api/requests', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(requestData),
  // });
  // return res.json();
  
  return {
    id: Date.now().toString(),
    userId: requestData.userId, 
    collectorId: requestData.collectorId,
    collectorName: 'Njoya kum',
    price: `${requestData.amount}xaf`,
    pickupDay: requestData.pickupDay,
    quantity: `${requestData.numberOfBags} bags`,
    status: 'pending',
    rating: 4.4,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
};

export const fetchUserRequests = async (): Promise<CollectorRequest[]> => {
  // In real implementation:
  // const res = await fetch('/api/requests/user');
  // return res.json();
  
  return [
    // Mock data as shown in the component above
  ];
};