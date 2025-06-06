'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ReportFormProps {
  step: number;
  setStep: (step: 1 | 2 | 3 | 4) => void;
}

export const ReportForm = ({ step, setStep }: ReportFormProps) => {
  const [location, setLocation] = useState('Kitchen corners, Malingo');
  const [wasteType, setWasteType] = useState<string | null>(null);
  const [severity, setSeverity] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [showIdentity, setShowIdentity] = useState(false);

  const wasteTypes = ['Electronics', 'Plastic', 'Organic'];
  const severityLevels = ['Small', 'Medium', 'Blocking', 'Dangerous'];

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-1">Location</h3>
              <p className="text-sm text-gray-500 mb-2">
                Our system automatically detects your location, you can manually edit if it's not correct
              </p>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3 border rounded-lg"
              />
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-1">Photo of dump site</h3>
              <p className="text-sm text-gray-500 mb-3">
                Use camera to take a clear picture of the dump site or upload from your gallery
              </p>
              <div className="border-2 border-dashed border-gray-300 rounded-lg h-40 flex items-center justify-center">
                <button className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-gray-500 mt-1">Take or upload photo</span>
                </button>
              </div>
            </div>
            
            <button
              onClick={() => setStep(2)}
              className="w-full mt-6 py-3 bg-teal-600 text-white rounded-lg font-medium"
            >
              Continue
            </button>
          </div>
        );
      
      case 2:
        return (
          <div>
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-1">Waste type</h3>
              <p className="text-sm text-gray-500 mb-3">Select the type of waste in the dump</p>
              <div className="grid grid-cols-2 gap-3">
                {wasteTypes.map((type) => (
                  <button
                    key={type}
                    className={`p-3 border rounded-lg text-center ${
                      wasteType === type ? 'border-teal-600 bg-teal-50' : 'border-gray-300'
                    }`}
                    onClick={() => setWasteType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={() => setStep(3)}
              className="w-full mt-6 py-3 bg-teal-600 text-white rounded-lg font-medium"
            >
              Continue
            </button>
          </div>
        );
      
      case 3:
        return (
          <div>
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-1">Severity</h3>
              <p className="text-sm text-gray-500 mb-3">Select how severe the dump is, level of danger</p>
              <div className="grid grid-cols-2 gap-3">
                {severityLevels.map((level) => (
                  <button
                    key={level}
                    className={`p-3 border rounded-lg text-center ${
                      severity === level ? 'border-teal-600 bg-teal-50' : 'border-gray-300'
                    }`}
                    onClick={() => setSeverity(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={() => setStep(4)}
              className="w-full mt-6 py-3 bg-teal-600 text-white rounded-lg font-medium"
            >
              Continue
            </button>
          </div>
        );
      
      case 4:
        return (
          <div>
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-1">Description (optional)</h3>
              <p className="text-sm text-gray-500 mb-2">
                You might want to add other things you know about this dump, like its duration and effects in the area
              </p>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 border rounded-lg h-32"
                placeholder="This dump has been here for three years now we suffer and no collector has passed by worst is that its beside a primary school where kids can get contaminated"
              />
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-medium text-gray-700">Show identity in report</span>
              <button
                onClick={() => setShowIdentity(!showIdentity)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                  showIdentity ? 'bg-teal-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    showIdentity ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-gray-500 mb-6">
              Toggle on and your name would appear in the report
            </p>
            
            <button
              onClick={() => alert('Report submitted!')}
              className="w-full mt-6 py-3 bg-teal-600 text-white rounded-lg font-medium"
            >
              Submit Report
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return renderStep();
};