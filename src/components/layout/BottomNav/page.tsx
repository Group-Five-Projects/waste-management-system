'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface NavItem {
  id: string;
  label: string;
  href: string;
  iconSrc: string;
  iconAlt: string;
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    iconSrc: '/icons/home-house-line.svg',
    iconAlt: 'Home icon',
  },
  {
    id: 'report',
    label: 'Report',
    href: '/report',
    iconSrc: '/icons/icon-park-outline_report.svg',
    iconAlt: 'Report icon',
  },
  {
    id: 'collector',
    label: 'Collector',
    href: '/collector',
    iconSrc: '/icons/famicons_trash-outline.svg',
    iconAlt: 'Collector icon',
  },
  {
    id: 'market',
    label: 'Market',
    href: '/market',
    iconSrc: '/icons/lsicon_marketplace-outline.svg',
    iconAlt: 'Market icon',
  },
];

interface BottomNavProps {
  className?: string;
}

const BottomNav: React.FC<BottomNavProps> = ({ className = '' }) => {
  const pathname = usePathname();
  
  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };
  
  return (
    <nav className={`fixed bottom-5 left-2 right-2 bg-white rounded-full shadow-2xl ${className}`}>
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-4">
        {navItems.map((item) => {
          const active = isActive(item.href);
                    
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center space-y-1 py-2 px-5 rounded-lg  transition-colors duration-200 min-w-0 ${
                active
                   ? 'text-teal-600'
                   : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="relative ">
                <div className={`p-2 rounded-full ${
                  active
                     ? 'bg-teal-500 shadow-md shadow-gray-400'
                     : ''
                }`}>
                  <Image
                    src={item.iconSrc}
                    alt={item.iconAlt}
                    width={24}
                    height={24}
                    className={`${
                      active
                         ? 'brightness-0 invert-[1]' // To make the icon pure white- remeber Rach, for future projects
                        : 'opacity-60'
                    }`}
                   />
                </div>
              </div>
              <span className={`text-xs font-medium truncate ${
                active ? 'text-teal-600' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;