// components/sections/market/FiltersSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, X ,ListFilter} from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { FilterState } from '@/types/marketplace';

interface FiltersSectionProps {
  onFiltersChange: (filters: FilterState) => void;
}

export function FiltersSection({ onFiltersChange }: FiltersSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<'category' | 'location' | 'pricing'>('category');
  const [currentView, setCurrentView] = useState<'all' | 'my-sales'>(
    pathname === '/market/my-sales' ? 'my-sales' : 'all'
  );
  
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    categories: [],
    locations: [],
    pricing: ''
  });

  const categories = [
    { id: 'equipment', label: 'Equipment', icon: '⚙️' },
    { id: 'organic', label: 'Organic', icon: '🍃' },
    { id: 'clothing', label: 'Clothes', icon: '👕' },
    { id: 'plastic', label: 'Plastic', icon: '🧴' }
  ];

  const locations = [
    'Malingo',
    'Checkpoint', 
    'Muea',
    'Limbe',
    'Tiko'
  ];

  const pricingOptions = [
    'Free',
    'High price',
    'Low prices', 
    'Discounted'
  ];

  useEffect(() => {
    if (currentView === 'my-sales') {
      router.push('/market/my-sales');
    } else if (pathname !== '/market') {
      router.push('/market');
    }
  }, [currentView, router, pathname]);

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(c => c !== categoryId)
      : [...filters.categories, categoryId];
    
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
  };

  const handleLocationToggle = (location: string) => {
    const newLocations = filters.locations.includes(location)
      ? filters.locations.filter(l => l !== location)
      : [...filters.locations, location];
    
    const newFilters = { ...filters, locations: newLocations };
    setFilters(newFilters);
  };

  const handlePricingSelect = (pricing: string) => {
    const newFilters = { 
      ...filters, 
      pricing: filters.pricing === pricing ? '' : pricing 
    };
    setFilters(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      search: '',
      categories: [],
      locations: [],
      pricing: ''
    };
    setFilters(resetFilters);
    onFiltersChange(resetFilters);
    setShowFilters(false);
  };

  const handleApply = () => {
    setShowFilters(false);
    onFiltersChange(filters);
  };

  const handleSearchChange = (value: string) => {
    const newFilters = { ...filters, search: value };
    setFilters(newFilters);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange(filters);
  };

  const renderFilterContent = () => {
    switch (activeTab) {
      case 'category':
        return (
          <div className="p-4">
            <div className="space-y-3">
              {categories.map((category) => (
                <label key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-lg mr-3">{category.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{category.label}</span>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category.id)}
                      onChange={() => handleCategoryToggle(category.id)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      filters.categories.includes(category.id)
                        ? 'border-teal-500 bg-teal-500'
                        : 'border-gray-300'
                    }`}>
                      {filters.categories.includes(category.id) && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );

      case 'location':
        return (
          <div className="p-4">
            <div className="space-y-3">
              {locations.map((location) => (
                <label key={location} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{location}</span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={filters.locations.includes(location)}
                      onChange={() => handleLocationToggle(location)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      filters.locations.includes(location)
                        ? 'border-teal-500 bg-teal-500'
                        : 'border-gray-300'
                    }`}>
                      {filters.locations.includes(location) && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );

      case 'pricing':
        return (
          <div className="p-4">
            <div className="space-y-3">
              {pricingOptions.map((option) => (
                <label key={option} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{option}</span>
                  <div className="relative">
                    <input
                      type="radio"
                      name="pricing"
                      checked={filters.pricing === option}
                      onChange={() => handlePricingSelect(option)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      filters.pricing === option
                        ? 'border-teal-500 bg-teal-500'
                        : 'border-gray-300'
                    }`}>
                      {filters.pricing === option && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="px-4 py-3 border-b bg-white">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative mb-3">
        <div className="flex items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for a recyclable item"
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className="ml-3 p-2.5 bg-teal-500 rounded-lg"
          >
            <ListFilter className="w-4 h-4 text-white" />
          </button>
        </div>
      </form>

      {/* Tabs */}
      <div className="flex space-x-6">
        <button 
          onClick={() => setCurrentView('all')}
          className={`text-sm font-medium pb-2 ${
            currentView === 'all' 
              ? 'text-teal-500 border-b-2 border-teal-500' 
              : 'text-gray-600'
          }`}
        >
          All Products
        </button>
        <button 
          onClick={() => setCurrentView('my-sales')}
          className={`text-sm font-medium pb-2 ${
            currentView === 'my-sales' 
              ? 'text-teal-500 border-b-2 border-teal-500' 
              : 'text-gray-600'
          }`}
        >
          My sales
        </button>
        <Link href="/market/create-listing" className="bg-teal-500 text-white px-4 py-1.5 rounded-full text-sm font-medium">
          Sell Product
        </Link>
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-sm max-h-[80vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[60vh]">
              {/* Filter Tabs */}
              <div className="flex border-b">
                <button 
                  onClick={() => setActiveTab('category')}
                  className={`flex-1 py-3 text-sm font-medium ${
                    activeTab === 'category'
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-500'
                  }`}
                >
                  Category
                </button>
                <button 
                  onClick={() => setActiveTab('location')}
                  className={`flex-1 py-3 text-sm font-medium ${
                    activeTab === 'location'
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-500'
                  }`}
                >
                  Location
                </button>
                <button 
                  onClick={() => setActiveTab('pricing')}
                  className={`flex-1 py-3 text-sm font-medium ${
                    activeTab === 'pricing'
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-500'
                  }`}
                >
                  Pricing
                </button>
              </div>

              {/* Filter Content */}
              {renderFilterContent()}
            </div>

            {/* Footer Buttons */}
            <div className="flex gap-3 p-4 border-t">
              <button
                onClick={handleReset}
                className="flex-1 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg"
              >
                Reset
              </button>
              <button
                onClick={handleApply}
                className="flex-1 py-2.5 text-sm font-medium text-white bg-teal-500 rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}