'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchFeaturedProducts } from '@/lib/services/marketplace';
import { Product } from '@/types/marketplace';

export const MarketPreview = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchFeaturedProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <section className="px-4 py-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Buy items people no longer need</h2>
          <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-3 rounded-xl shadow-sm h-40 animate-pulse">
              <div className="bg-gray-200 h-24 rounded-lg mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Buy items people no longer need</h2>
        <Link href="/market" className="text-teal-600 text-sm font-medium">
          Go to market place
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-3 rounded-xl shadow-sm">
            <div className="bg-gray-100 h-32 rounded-lg mb-2 flex items-center justify-center">
              <Image 
                src={product.imageUrl} 
                alt={product.name}
                width={80}
                height={80}
                className="object-contain"
              />
            </div>
            <h3 className="font-medium text-gray-800 truncate">{product.name}</h3>
            <p className="text-xs text-gray-500 mb-1">{product.category}</p>
            <p className={`text-sm font-medium ${product.isFree ? 'text-green-600' : 'text-gray-800'}`}>
              {product.price}
            </p>
            <Link 
              href={`/market/${product.id}`}
              className="block mt-2 py-1 bg-teal-600 text-white text-xs text-center rounded-lg"
            >
              Buy now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};