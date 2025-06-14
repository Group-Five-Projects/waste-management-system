// components/sections/market/ProductDetail.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, MapPin } from 'lucide-react';
import { useMarketplace } from '@/lib/contexts/MarketPlaceContext';
import { Product } from '@/types/marketplace';

interface ImageErrorEvent extends React.SyntheticEvent<HTMLImageElement, Event> {
  target: HTMLImageElement;
}

export const ProductDetail = () => {
  const router = useRouter();
  const params = useParams();
  const { getProductById } = useMarketplace();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        if (params.id) {
          const productData = await getProductById(params.id as string);
          setProduct(productData);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [params.id, getProductById]);

  const handleImageError = (e: ImageErrorEvent) => {
    e.target.src = '/placeholder-product.png';
  };

  const handleBuyFromVendor = () => {
    // Redirect to WhatsApp
    const whatsappNumbers = ['682857026', '237697624530'];
    const randomNumber = whatsappNumbers[Math.floor(Math.random() * whatsappNumbers.length)];
    window.open(`https://wa.me/${randomNumber}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
          <button 
            onClick={() => router.back()} 
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">Product Detail</h1>
          <div className="w-5" />
        </div>

        <div className="px-4 py-6">
          <div className="bg-gray-100 h-80 rounded-2xl mb-6 animate-pulse" />
          <div className="space-y-3 animate-pulse">
            <div className="h-7 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-8 bg-gray-200 rounded w-1/4 mt-4" />
            <div className="h-24 bg-gray-200 rounded w-full mt-6" />
            <div className="h-14 bg-gray-200 rounded-xl w-full mt-8" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
          <Link 
            href="/market" 
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Back to marketplace"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-semibold text-gray-800">Product Detail</h1>
          <div className="w-5" />
        </div>

        <div className="px-4 py-12 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link 
            href="/market" 
            className="inline-block bg-teal-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
          >
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b border-gray-100 flex justify-between items-center">
        <button 
          onClick={() => router.back()} 
          className="text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Product Detail</h1>
        <div className="w-5" />
      </div>

      <div className="px-4 py-6">
        {/* Product Image */}
        <div className="bg-gray-50 h-80 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
          <Image 
            src={product.imageUrl || '/placeholder-product.png'} 
            alt={product.name}
            fill
            className="object-cover"
            onError={handleImageError}
            priority
          />
        </div>

        {/* Product Info */}
        <div className="mb-8">
          {/* Product Name */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
            {product.name}
          </h2>
          
          {/* Subtitle */}
          <p className="text-gray-600 text-base mb-4">
            {product.seller?.name || 'Anonymous'}. {product.category}.
          </p>

          {/* Location and Status */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm font-medium text-gray-700">{product.location}</span>
            </div>
            <div className="bg-emerald-100 text-teal-700 text-xs font-medium px-3 py-1 rounded-full">
              {product.status === 'active' ? 'Available' : product.status}
            </div>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-gray-900 mb-6">
            {product.isFree ? 'FREE' : `${product.price} XAF`}
          </p>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        )}

        {/* Buy Button */}
        <button 
          onClick={handleBuyFromVendor}
          className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-semibold text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          type="button"
        >
          Buy from vendor
        </button>
      </div>
    </div>
  );
};