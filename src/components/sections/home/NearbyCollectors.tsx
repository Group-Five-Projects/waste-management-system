"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { StarIcon } from "lucide-react";
import { fetchNearbyCollectors } from "@/lib/services/collector";
import { Collector } from "@/types/collector";

export const NearbyCollectors = () => {
  const [collectors, setCollectors] = useState<Collector[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCollectors = async () => {
      try {
        const data = await fetchNearbyCollectors();
        setCollectors(data);
      } catch (error) {
        console.error("Failed to fetch collectors:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCollectors();
  }, []);

  if (loading) {
    return (
      <section className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Book collectors around your area
          </h2>
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="flex flex-col w-full items-start gap-1.5">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-full bg-white rounded-xl border">
              <div className="p-3">
                <div className="flex flex-col items-end justify-center gap-2.5 w-full">
                  <div className="flex items-center justify-center gap-3 w-full">
                    <div className="flex items-center gap-[11px] w-[118px]">
                      <div className="w-7 h-7 bg-gray-200 rounded-[17.5px] animate-pulse"></div>
                      <div className="h-5 bg-gray-200 rounded w-24 animate-pulse"></div>
                    </div>
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-between flex-1">
                        <div className="inline-flex items-center gap-3">
                          <div className="flex flex-col w-[140px] items-start gap-1">
                            <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                          </div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded w-12 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-px bg-gray-200"></div>
                  <div className="flex items-center gap-[50px] w-full">
                    {[...Array(3)].map((_, j) => (
                      <div
                        key={j}
                        className="inline-flex flex-col items-start justify-center gap-0.5"
                      >
                        <div className="h-3 bg-gray-200 rounded w-16 animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Book collectors around your area
        </h2>
      </div>

      <div className="flex flex-col w-full items-start gap-1.5">
        {collectors.map((collector) => (
          <div key={collector.id} className="w-full bg-white rounded-xl border">
            <div className="p-3">
              <div className="flex flex-col items-end justify-center gap-2.5 w-full">
                <div className="flex items-center justify-center gap-3 w-full">
                  <div className="flex items-center gap-[11px] w-[118px]">
                    <div className="w-7 h-7 bg-[#00a8843d] rounded-[17.5px] flex items-center justify-center">
                      <span className="font-normal text-[#00a884] text-xl">
                        {collector.name.charAt(0).toLowerCase()}
                      </span>
                    </div>

                    <div className="font-medium text-zinc-700 text-sm leading-5">
                      {collector.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex items-center justify-between flex-1">
                      <div className="inline-flex items-center gap-3">
                        <div className="flex flex-col w-[140px] items-start gap-1">
                          <div className="font-normal text-zinc-900 text-[10px] leading-4">
                            {collector.location}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#ffffffcc] px-1 py-0.5 h-auto rounded flex items-center gap-0.5 border border-gray-200">
                        <span className="font-normal text-zinc-700 text-[10px] leading-[10px]">
                          {collector.rating}
                        </span>
                        <StarIcon className="w-2.5 h-[11px] text-yellow-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full h-px bg-gray-200"></div>

                <div className="flex items-center gap-[50px] w-full">
                  <div className="inline-flex flex-col items-start justify-center gap-0.5">
                    <div className="font-normal text-zinc-500 text-[10px] leading-4 whitespace-nowrap">
                      Price range
                    </div>
                    <div className="font-medium text-zinc-700 text-[10px] leading-4 whitespace-nowrap">
                      {collector.priceRange}
                    </div>
                  </div>

                  <div className="inline-flex flex-col items-start justify-center gap-0.5">
                    <div className="font-normal text-zinc-500 text-[10px] leading-4 whitespace-nowrap">
                      Working days
                    </div>
                    <div className="font-medium text-zinc-700 text-[10px] leading-4 whitespace-nowrap">
                      {collector.workingDays}
                    </div>
                  </div>

                  <div className="inline-flex flex-col items-start justify-center gap-0.5">
                    <div className="font-normal text-zinc-500 text-[10px] leading-4 whitespace-nowrap">
                      Waste type
                    </div>
                    <div className="font-medium text-zinc-700 text-[10px] leading-4 whitespace-nowrap">
                      {collector.wasteType}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Find more collectors button */}
      <div className="flex items-end justify-end mt-6">
        <Link
          href="/collector"
          className="w-52 h-10 bg-[#00A884] hover:bg-[#00A884] text-white font-medium py-6 px-4 rounded-full text-center flex  items-center justify-center transition-colors duration-200"
        >
          Find more collectors
        </Link>
      </div>
    </section>
  );
};
