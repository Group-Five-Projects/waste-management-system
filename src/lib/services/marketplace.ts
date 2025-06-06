import { Product } from '@/types/marketplace';

export const fetchFeaturedProducts = async (): Promise<Product[]> => {
  // In real implementation, this would be:
  // const res = await fetch('/api/marketplace/featured');
  // return res.json();
  
  // Mock data for now
  return [
    {
      id: '1',
      name: 'Pressing iron',
      category: 'Equipment',
      price: '10000 xaf',
      isFree: false,
      imageUrl: '/images/products/1.jpg',
    },
    {
      id: '2',
      name: 'Plantain',
      category: 'Organic',
      price: '1000 xaf',
      isFree: false,
      imageUrl: '/images/products/2.jpg',
    },
    {
      id: '3',
      name: 'Container',
      category: 'Plastic',
      price: '1000 xaf',
      isFree: false,
      imageUrl: '/images/products/3.jpg',
    },
    {
      id: '4',
      name: 'Shoes',
      category: 'Clothing',
      price: 'Free',
      isFree: true,
      imageUrl: '/images/products/4.jpg',
    },
  ];
};