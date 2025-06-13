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
    if (isFree) return 'Free';
    return `${price.toLocaleString()} xaf`;
  };

  if (loading) {
    return (
      <section className="px-4 py-6">
        <div className="mb-6">
          <h2 className="font-medium text-black text-[17px] leading-[22px] font-['Poppins',Helvetica] mb-4">
            Buy items people no longer need
          </h2>
        </div>
        <div className="w-full grid grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={`skeleton-${i}`} className="w-full border-0 p-0 shadow-none">
              <div className="relative">
                <div className="w-full h-[103px] bg-gray-200 animate-pulse"></div>
                <div className="p-0">
                  <div className="bg-white shadow-[0px_4px_17px_13px_#00000008] p-2.5">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-col">
                        <div className="flex items-center justify-between">
                          <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                          <div className="h-3 bg-gray-200 rounded w-12 animate-pulse"></div>
                        </div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mt-1 animate-pulse"></div>
                      </div>
                      <div className="h-3 bg-gray-200 rounded w-1/3 animate-pulse"></div>
                      <div className="h-[27px] w-full bg-gray-200 rounded-md animate-pulse"></div>
                    </div>
                  </div>
                </div>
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
          <h2 className="font-medium text-black text-[17px] leading-[22px] font-['Poppins',Helvetica] mb-4">
            No products found
          </h2>
          <p className="text-gray-600">Try adjusting your filters or search terms</p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6 bg-gray-50">
      <div className="flex flex-col w-full items-start gap-2">
        <h2 className="font-medium text-black text-[17px] leading-[22px] font-['Poppins',Helvetica]">
          Buy items people no longer need
        </h2>

        <div className="w-full grid grid-cols-2 gap-6">
          {products.map((product) => (
            <div key={`product-${product.id}`} className="w-full border-0 p-0 shadow-none">
              <div className="relative">
                <Image
                  className="w-full h-[103px] object-cover"
                  alt={`${product.name} image`}
                  src={product.imageUrl || '/placeholder-product.png'}
                  width={200}
                  height={103}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-product.png';
                  }}
                />
                <div className="p-0">
                  <div className="bg-white shadow-[0px_4px_17px_13px_#00000008] p-2.5">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-col">
                        <div className="flex items-center justify-between">
                          <div className="font-['Poppins',Helvetica] font-medium text-black text-[10px] tracking-[0.25px] leading-[21px]">
                            {product.name}
                          </div>
                          <div className="h-2.5 font-['Poppins',Helvetica] font-semibold text-[#00a884] text-[7px] tracking-[0.25px] border-0 p-0">
                            Available
                          </div>
                        </div>
                        <div className="font-['Poppins',Helvetica] font-medium text-[#807d7de0] text-[7px] tracking-[0.25px] leading-[21px] mt-[-7px]">
                          {product.category}
                        </div>
                      </div>
                      <div className="mt-[-6px]">
                        <span className="font-['Poppins',Helvetica] font-semibold text-black text-[7px] tracking-[0.25px] leading-[21px]">
                          {formatPrice(product.price, product.isFree)}
                        </span>
                      </div>
                      <Link
                        href={`/market/${product.id}`}
                        className="h-[27px] w-full bg-[#00a884] rounded-md py-4 mt-1 flex items-center justify-center"
                      >
                        <span className="font-['Inter',Helvetica] font-semibold text-white text-[8px] text-center leading-7">
                          {product.isFree ? 'Get now' : 'Buy now'}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};