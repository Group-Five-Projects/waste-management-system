'use client';
import React, { useState } from 'react';
import Link from 'next/link';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
}

interface FilterOptions {
  category: string[];
  condition: string[];
  pricing: string[];
}

const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose, onApply }) => {
  const [filters, setFilters] = useState<FilterOptions>({
    category: [],
    condition: [],
    pricing: []
  });

  const categories = ['Treatment', 'Organic', 'Clothes', 'Plastic'];
  const conditions = ['Michigan', 'Champion', 'Unido'];
  const pricingOptions = ['Free', 'High price', 'Low prices', 'Discounted'];

  const toggleFilter = (type: keyof FilterOptions, value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value) 
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
            <button onClick={onClose} className="p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* Category */}
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Category</h4>
            <div className="space-y-2">
              {categories.map(category => (
                <label key={category} className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500"
                    checked={filters.category.includes(category)}
                    onChange={() => toggleFilter('category', category)}
                  />
                  <span className="ml-2 text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Condition</h4>
            <div className="space-y-2">
              {conditions.map(condition => (
                <label key={condition} className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500"
                    checked={filters.condition.includes(condition)}
                    onChange={() => toggleFilter('condition', condition)}
                  />
                  <span className="ml-2 text-sm text-gray-700">{condition}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h4 className="font-medium text-gray-800 mb-3">Pricing</h4>
            <div className="space-y-2">
              {pricingOptions.map(pricing => (
                <label key={pricing} className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500"
                    checked={filters.pricing.includes(pricing)}
                    onChange={() => toggleFilter('pricing', pricing)}
                  />
                  <span className="ml-2 text-sm text-gray-700">{pricing}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
          >
            Reset
          </button>
          <button
            onClick={() => {
              onApply(filters);
              onClose();
            }}
            className="flex-1 py-2 px-4 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export const FiltersSection = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'mySales'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleApplyFilters = (filters: FilterOptions) => {
    console.log('Applied filters:', filters);
    // Implement filter logic here
  };

  return (
    <>
      <section className="px-4 py-4 bg-white border-b border-gray-200">
        {/* Search Bar */}
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search for a recyclable item"
            className="w-full py-3 px-4 pr-12 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-4 top-3.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Tabs and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'all' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('all')}
            >
              All Products
            </button>
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'mySales' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('mySales')}
            >
              My sales
            </button>
          </div>

          <div className="flex space-x-2">
            <button 
              onClick={() => setShowFilters(true)}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
              </svg>
            </button>
            <Link 
              href="/market/create-listing"
              className="px-4 py-2 bg-teal-600 text-white rounded-lg flex items-center text-sm font-medium hover:bg-teal-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Sell product
            </Link>
          </div>
        </div>
      </section>

      <FilterModal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleApplyFilters}
      />
    </>
  );
};