// components/sections/market/ProductGrid.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchFilteredProducts } from '@/lib/services/marketplace';
import { FilterState, Product } from '@/types/marketplace';

interface ProductGridProps {
  filters?: FilterState;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ filters }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchFilteredProducts(filters || {
          search: '',
          categories: [],
          locations: [],
          pricing: ''
        });
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [filters]);

  const formatPrice = (price: number, isFree: boolean) => {
    if (isFree) return 'FREE';
    return `${price.toLocaleString()} xaf`;
  };

  if (loading) {
    return (
      <section className="px-4 py-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Buy items people no longer need</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={`skeleton-${i}`} className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-2xl"></div>
              <div className="p-4">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
                <div className="h-10 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="px-4 py-12 text-center">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">No products found</h2>
          <p className="text-gray-600">Try adjusting your filters or search terms</p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6 bg-gray-50">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Buy items people no longer need</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <div key={`product-${product.id}`} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="h-48 relative overflow-hidden rounded-t-2xl">
              <Image
                src={product.imageUrl || '/placeholder-product.png'}
                alt={product.name}
                fill
                className="object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder-product.png';
                }}
              />
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900 text-base">{product.name}</h3>
                <span className="text-teal-500 text-xs px-2 py-1 rounded-full font-medium">
                  Available
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-1">{product.category}</p>
              <p className="text-sm font-semibold text-gray-900 mb-4">
                {formatPrice(product.price, product.isFree)}
              </p>
              
              <Link
                href={`/market/${product.id}`}
                className="block w-full py-3 bg-teal-500 hover:bg-teal-700 text-white text-sm font-medium text-center rounded-xl transition-colors"
              >
                {product.isFree ? 'Get now' : 'Buy now'}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};