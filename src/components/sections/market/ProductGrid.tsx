'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchFeaturedProducts } from '@/lib/services/marketplace';
import { Product } from '@/types/marketplace';

export const ProductGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // In real app, we'd use a different endpoint for all products
        const data = await fetchFeaturedProducts();
        setProducts([...data, ...data]); // Duplicating for demo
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
      <div className="px-4 py-6 grid grid-cols-2 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white p-3 rounded-xl shadow-sm h-40 animate-pulse">
            <div className="bg-gray-200 h-24 rounded-lg mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2 mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="px-4 py-6 grid grid-cols-2 gap-3">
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
  );
};