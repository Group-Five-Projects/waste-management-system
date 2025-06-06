'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link'; // Assuming you'll link these actions

// Define a type for action items for better structure and type safety
type ActionItemProps = {
  href: string;
  iconSrc: string;
  altText: string;
  label: string;
};

const ActionButton: React.FC<ActionItemProps> = ({ href, iconSrc, altText, label }) => (
  <Link href={href} className="flex flex-col items-center w text-center w-1/3  hover:bg-teal-100 bg-white  pt-5 pb-2 rounded-lg transition-colors">
    <div className="relative w-7 h-7 md:w-12 md:h-12 mb-1 bg-teal-100 rounded-full"> {/* Adjusted icon size for responsiveness */}
      <Image
        src={iconSrc}
        alt={altText}
        fill // Use fill for responsive images within a sized relative container
        style={{ objectFit: 'contain' }}
      />
    </div>
    <p className="text-xs md:text-sm text-gray-700 font-medium">{label}</p>
  </Link>
);

export const HeroSection = () => {
  return (
    <section className="px-5 my-0"> {/* Full width, no extra margins from section itself */}
      {/* Image Section - replicating the image from PDF Page 4 */}
      <div className="relative w-full h-48 md:h-64 mt-2"> {/* Adjusted height */}
        <Image
          src="/images/hero.jpg" 
          alt="Cameroon waste problem"
          fill
          style={{ objectFit: 'cover' }} // Ensures image covers the area
          priority 
          className='rounded-lg'
        />
        <div className='bg-black absolute inset '></div>
        {/* Overlay to make text more readable if needed, or style text with shadow */}
        <div className="absolute bg-[rgba(92,227,101,0.2)] inset-0 flex flex-col justify-center items-center text-center ">
          <h1 className="text-xl md:text-2xl font-bold text-white mb-2">
               We are on a mission to empower a clean community
          </h1>
          <p className='text-white font-medium text-sm shadow-2xl'>With us get empowered while you keep your surroundings clean</p>
        </div>
      </div>

      {/* Actions Section */}
      <div className="px-4 pt-3"> 
      <h2 className='text-lg font-bold pb-2'>Our offers</h2>
        <div className="flex justify-around w-full mb-6 space-x-2"> {/* Added space-x-2 for slight separation */}
          <ActionButton
            href="/report/create" 
            iconSrc="/icons/Bell.svg" // New icon representing GPS reporting
            altText="Report Dumps"
            label="Report a dump" 
          />
          <ActionButton
            href="/collector" // Corresponding route
            iconSrc="/icons/famicons_trash-outline.svg" // New icon for verified collectors
            altText="Find Collectors"
            label="Find a trash collector"
          />
          <ActionButton
            href="/market" // Corresponding route
            iconSrc="/icons/lsicon_marketplace-outline.svg"
            altText="Recyclables Marketplace"
            label="Sell items for cash" 
          />
        </div>
      </div>
    </section>
  );
};