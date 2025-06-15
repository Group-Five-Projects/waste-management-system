"use client";

import React from "react";
import Link from "next/link";
import { StarIcon } from "lucide-react";
import { useCollector } from "@/lib/contexts/CollectorContext";

export const CollectorsList = () => {
  const { collectors, loading } = useCollector();

  if (loading && !collectors.length) {
    return (
      <div className="px-4 py-4 space-y-4">
        <h2 className="text-base font-medium text-gray-600 mb-4">
          Collectors around your Area
        </h2>
        <div className="flex flex-col w-full items-start gap-1.5">
          {[...Array(4)].map((_, i) => (
            <div
              key={`skeleton-${i}`}
              className="w-full bg-white rounded-xl border"
            >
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
      </div>
    );
  }

  return (
    <div className="px-4 py-4 bg-gray-50 min-h-screen">
      <h2 className="text-base font-medium text-gray-600 mb-4">
        Collectors around your Area
      </h2>

      <div className="flex flex-col w-full items-start gap-1.5">
        {collectors.map((collector) => (
          <Link
            key={collector.id}
            href={`/collector/${collector.id}`}
            className="w-full bg-white rounded-xl border hover:shadow-sm transition-shadow"
          >
            <div className="p-3">
              <div className="flex flex-col items-end justify-center gap-2.5 w-full">
                <div className="flex items-center justify-center gap-3 w-full">
                  <div className="flex items-center gap-[11px] w-[118px]">
                    <div className="w-7 h-7 bg-[#00a8843d] rounded-[17.5px] flex items-center justify-center">
                      <span className="font-normal text-[#00a884] text-xl">
                        {collector.name.charAt(0).toUpperCase()}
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
                          <div className="font-normal text-zinc-500 text-[10px] leading-4">
                            {collector.location}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#ffffffcc] px-1 py-0.5 h-auto rounded flex items-center gap-0.5 border border-gray-200">
                        <span className="font-normal text-zinc-700 text-[10px] leading-[10px]">
                          {collector.rating.toFixed(1)}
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
          </Link>
        ))}
      </div>
    </div>
  );
};
