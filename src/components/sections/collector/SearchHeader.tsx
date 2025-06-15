// components/sections/collector/SearchHeader.tsx
"use client";
import Link from "next/link";
import React, { useState } from "react";
import { ArrowLeft, SearchIcon, ListFilterIcon } from "lucide-react";
import { useAuth } from "@/lib/contexts/AuthContext";

export const SearchHeader = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useAuth();

  return (
    <div className="px-4 py-4 bg-white">
      {/* Header with back arrow */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          {" "}
          <Link className="mr-3" href="/homepage">
            <ArrowLeft />
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">
            Find Collector
          </h1>
        </div>
        <span>{user?.name}</span>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
          <SearchIcon className="w-5 h-5 text-zinc-400" />
        </div>
        <input
          type="text"
          placeholder="Search for a collector name, location"
          className="w-full py-3 px-10 pr-12 bg-gray-50 rounded-lg text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white border border-gray-100"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <ListFilterIcon className="text-teal-500" />
        </div>
      </div>
    </div>
  );
};
