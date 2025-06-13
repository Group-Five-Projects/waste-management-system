export interface Report {
    id: string;
    photo: string;
    location: string;
    workingDays: string;
    description: string;
    wasteType: string[];
    status: 'accepted' | 'rejected' | 'pending';
    createdAt: Date;
  }