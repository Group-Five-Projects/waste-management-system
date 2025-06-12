// components/sections/market/MySalesList.tsx
'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Share2, Edit3, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { fetchUserListings } from '@/lib/services/marketplace';
import { Product } from '@/types/marketplace';

export function MySalesList() {
  const router = useRouter();
  const [salesItems, setSalesItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserListings = async () => {
      try {
        // In a real app, you'd get the user ID from auth context
        const userId = 'current-user';
        const listings = await fetchUserListings(userId);
        setSalesItems(listings);
      } catch (error) {
        console.error('Failed to fetch user listings:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserListings();
  }, []);

  const handleShare = (item: Product) => {
    if (navigator.share) {
      navigator.share({
        title: item.name,
        text: `Check out this ${item.category} for ${item.isFree ? 'free' : `${item.price} XAF`}`,
        url: `${window.location.origin}/market/${item.id}`
      }).catch(err => {
        console.error('Share failed:', err);
        copyToClipboard(item);
      });
    } else {
      copyToClipboard(item);
    }
  };

  const copyToClipboard = (item: Product) => {
    const url = `${window.location.origin}/market/${item.id}`;
    navigator.clipboard.writeText(url)
      .then(() => {
        alert('Link copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy:', err);
      });
  };

  const handleEdit = (item: Product) => {
    router.push(`/market/edit-listing/${item.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-between p-4 border-b">
          <button onClick={() => router.back()}>
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold">My Sales</h1>
          <div></div>
        </div>
        <div className="p-4">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
                    <div className="flex justify-between">
                      <div className="h-6 bg-gray-200 rounded w-20"></div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                        <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (salesItems.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <button onClick={() => router.back()}>
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold">My Sales</h1>
          <div></div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center px-6 py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 bg-gray-300 rounded"></div>
            </div>
          </div>
          
          <p className="text-gray-600 text-center mb-8 leading-relaxed">
            You have no sales product yet, create a listing
          </p>

          <button
            onClick={() => router.push('/market/create-listing')}
            className="bg-teal-500 text-white px-8 py-3 rounded-lg font-medium flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Listing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold">My Sales</h1>
        <button onClick={() => router.push('/market/create-listing')}>
          <Plus className="w-6 h-6 text-teal-500" />
        </button>
      </div>

      {/* Sales Items */}
      <div className="px-4 py-4">
        {salesItems.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm">
            <div className="flex gap-4">
              {/* Product Image */}
              <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'active' ? 'bg-green-100 text-green-600' :
                    item.status === 'sold' ? 'bg-gray-100 text-gray-600' :
                    'bg-yellow-100 text-yellow-600'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-gray-800">
                      {item.isFree ? 'Free' : `${item.price} XAF`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShare(item)}
                      className="p-2 bg-gray-50 rounded-lg"
                    >
                      <Share2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 bg-teal-50 rounded-lg"
                    >
                      <Edit3 className="w-4 h-4 text-teal-600" />
                    </button>
                  </div>
                </div>

                <div className="mt-2 text-xs text-gray-400">
                  Listed on {new Date(item.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => router.push('/market/create-listing')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-teal-500 rounded-full shadow-lg flex items-center justify-center"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}