"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useCollector } from "@/lib/contexts/CollectorContext";

interface CollectorProfileProps {
  collectorId: string;
}

export const CollectorProfile = ({ collectorId }: CollectorProfileProps) => {
  const router = useRouter();
  const { collectors, createRequest, user } = useCollector();
  const [formData, setFormData] = useState({
    quantity: "3",
    pickupDay: "wednesday",
    price: "500",
    wasteType: "General",
  });

  const collector = collectors.find((c) => c.id === collectorId);

  if (!collector) {
    return <div>Collector not found</div>;
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendRequest = async () => {
    if (!user) return;

    await createRequest({
      collectorId: collector.id,
      quantity: `${formData.quantity} bags`,
      pickupDay: formData.pickupDay,
      price: `${formData.price}xaf`,
      wasteType: formData.wasteType,
    });

    router.push("/collector/requests");
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="flex items-center px-4 py-4 border-b border-gray-100">
        <button onClick={() => router.back()} className="mr-3">
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">
          Collector Request
        </h1>
      </div>

      <div className="px-4 py-8">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-teal-700 font-bold text-2xl">
              {collector.name.charAt(0).toUpperCase()}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {collector.name}
          </h2>

          <div className="flex items-center text-gray-600 mb-4">
            <span className="text-sm">{collector.priceRange}</span>
          </div>

          <div className="flex items-center">
            <span className="text-lg font-semibold text-gray-900 mr-2">
              {collector.rating.toFixed(1)}
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFC107">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Trash details
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Fill trash specification for {collector.name} to accept or reject
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Bags
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 text-zinc-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="3 bags"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day of pickup
                </label>
                <select
                  name="pickupDay"
                  value={formData.pickupDay}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 text-zinc-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="monday">Monday</option>
                  <option value="tuesday">Tuesday</option>
                  <option value="wednesday">Wednesday</option>
                  <option value="thursday">Thursday</option>
                  <option value="friday">Friday</option>
                  <option value="saturday">Saturday</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Waste Type
                </label>
                <select
                  name="wasteType"
                  value={formData.wasteType}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 text-zinc-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="General">General</option>
                  <option value="Plastic">Plastic</option>
                  <option value="Metal">Metal</option>
                  <option value="Paper">Paper</option>
                  <option value="Glass">Glass</option>
                  <option value="Organic">Organic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount to pay (XAF)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 text-zinc-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="500"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleSendRequest}
          className="w-full bg-teal-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-teal-600 transition-colors"
        >
          Send Request
        </button>
      </div>
    </div>
  );
};
