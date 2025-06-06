'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

type EducationCard = {
  id: string;
  title: string;
  description: string;
};

const educationCards: EducationCard[] = [
  {
    id: '1',
    title: 'A Practical Guide to Waste Management',
    description: 'What to recycle, how it works, and benefits. Did you know that over 60% of what ends up in landfills could be recycled or composted?',
  },
  // Add more cards as needed
];

export const WasteEducation = () => {
  return (
    <section className="px-4 py-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Learn about waste management</h2>
      
      <div className="space-y-3">
        {educationCards.map((card) => (
          <div key={card.id} className="bg-white p-4 rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-2">{card.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{card.description}</p>
            <Link href="/learn" className="text-teal-600 text-sm font-medium">
              Learn More
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};