"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// Define a type for action items for better structure and type safety
type ActionItemProps = {
  href: string;
  iconSrc: string;
  altText: string;
  label: string;
  bgColor: string;
};

const ActionButton: React.FC<ActionItemProps> = ({
  href,
  iconSrc,
  altText,
  label,
  bgColor,
}) => (
  <Link
    href={href}
    className="flex flex-col items-center text-center flex-1 hover:opacity-80 transition-opacity bg-white p-3 rounded-lg"
  >
    <div
      className={`relative w-8 h-8 md:w-20 md:h-20 mb-4 ${bgColor} rounded-full flex items-center justify-center`}
    >
      <div className="relative w-4 h-4 md:w-10 md:h-10">
        <Image
          src={iconSrc}
          alt={altText}
          fill
          style={{ objectFit: "contain" }}
        />
      </div>
    </div>
    <p className="text-xs md:text-base text-gray-800 font-medium leading-tight">
      {label}
    </p>
  </Link>
);

export const HeroSection = () => {
  return (
    <section className="px-5 my-0">
      {/* Image Section - replicating the image from PDF Page 4 */}
      <div className="relative w-full h-48 md:h-64 mt-2">
        <Image
          src="/images/hero.jpg"
          alt="Cameroon waste problem"
          fill
          style={{ objectFit: "cover" }}
          priority
          className="rounded-lg"
        />
        <div className="bg-black absolute inset"></div>
        {/* Overlay to make text more readable if needed, or style text with shadow */}
        <div className="absolute bg-[rgba(92,227,101,0.2)] inset-0 flex flex-col justify-center items-center text-center">
          <h1 className="text-xl md:text-2xl font-bold text-white mb-2">
            We are on a mission to empower a clean community
          </h1>
          <p className="text-white font-medium text-sm shadow-2xl">
            With us get empowered while you keep your surroundings clean
          </p>
        </div>
      </div>

      {/* Our Offer Section */}
      <div className="pt-8 pb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-8">Our Offer</h2>

        {/* Action Buttons Row */}
        <div className="flex justify-between items-start w-full mb-8 gap-6">
          <ActionButton
            href="/report/create"
            iconSrc="/icons/Bell.svg"
            altText="Report Dumps"
            label="Report a dump"
            bgColor="bg-teal-200"
          />
          <ActionButton
            href="/collector"
            iconSrc="/icons/famicons_trash-outline.svg"
            altText="Find Collectors"
            label="Find a trash collector"
            bgColor="bg-yellow-200"
          />
          <ActionButton
            href="/market"
            iconSrc="/icons/lsicon_marketplace-outline.svg"
            altText="Recyclables Marketplace"
            label="Sell items for cash"
            bgColor="bg-pink-200"
          />
        </div>
      </div>
    </section>
  );
};
