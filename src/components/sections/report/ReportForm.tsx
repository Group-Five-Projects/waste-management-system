// components/sections/report/ReportForm.tsx
"use client";

import React, { useState, useRef } from "react";
import {
  Camera,
  Edit3,
  CheckCircle,
  WifiOff,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useReports } from "@/lib/contexts/ReportContext";

interface ReportFormProps {
  step?: number;
  setStep?: (step: 1 | 2 | 3 | 4) => void;
}

export default function ReportForm({
  step: propStep,
  setStep: propSetStep,
}: ReportFormProps = {}) {
  const router = useRouter();
  const { addReport } = useReports();

  const [internalStep, setInternalStep] = useState(1);
  const [location, setLocation] = useState("Kitchen corners, Malingo");
  const [wasteType, setWasteType] = useState<string[]>([]);
  const [severity, setSeverity] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [showIdentity, setShowIdentity] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showNetworkError, setShowNetworkError] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const step = propStep || internalStep;
  const setStep = propSetStep || setInternalStep;

  const wasteTypes = [
    {
      name: "Electronics",
      icon: "🔌",
      color: "bg-blue-50",
      selected: "bg-blue-100 border-blue-500",
    },
    {
      name: "Plastic",
      icon: "🧴",
      color: "bg-green-50",
      selected: "bg-green-100 border-green-500",
    },
    {
      name: "Organic",
      icon: "🍎",
      color: "bg-orange-50",
      selected: "bg-orange-100 border-orange-500",
    },
  ];

  const severityLevels = [
    { name: "Small", color: "bg-green-500", emoji: "😊" },
    { name: "Medium", color: "bg-yellow-500", emoji: "🤨" },
    { name: "Blocking", color: "bg-red-500", emoji: "😠" },
    { name: "Dangerous", color: "bg-gray-800", emoji: "💀" },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const toggleWasteType = (type: string) => {
    setWasteType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleGoBack = () => {
    if (step > 1) {
      setStep((step - 1) as 1 | 2 | 3 | 4);
    } else {
      router.back();
    }
  };

  const handleNextStep = () => {
    setStep((step + 1) as 1 | 2 | 3 | 4);
  };

  const handleSubmit = () => {
    const hasNetwork = Math.random() > 0.3;
    if (hasNetwork) {
      addReport({
        photo: imagePreview || "/images/hero.jpg",
        location,
        workingDays: "Mon, Wed, Fri",
        description,
        wasteType: wasteType.length > 0 ? wasteType : ["Mixed"],
        status: "pending",
      });
      setShowSuccess(true);
    } else {
      setShowNetworkError(true);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    router.push("/report");
  };

  const handleNetworkErrorClose = () => {
    setShowNetworkError(false);
  };

  // const resetForm = () => {
  //   setStep(1);
  //   setWasteType([]);
  //   setSeverity(null);
  //   setDescription('');
  //   setShowIdentity(false);
  //   setShowSuccess(false);
  //   setShowNetworkError(false);
  //   setImagePreview(null);
  // };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
  };

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setDescription(e.target.value);
  };

  const handleSeverityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const index = parseInt(e.target.value, 10);
    setSeverity(severityLevels[index].name);
  };

  const toggleIdentity = () => {
    setShowIdentity(!showIdentity);
  };

  const Header = () => (
    <div className="flex items-center justify-between mb-8 px-4 pt-5">
      <button
        onClick={handleGoBack}
        className="flex items-center space-x-2 text-gray-700"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold text-lg">Create report</span>
      </button>
      <div className="flex items-center space-x-4">
        <Link href="/report" className="text-teal-500 text-sm font-semibold">
          View reports
        </Link>
      </div>
    </div>
  );

  const StepIndicator = () => (
    <div className="flex items-center justify-center mt-2 space-x-2">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full transition-colors ${
            i === step ? "bg-teal-500" : "bg-gray-300"
          }`}
        />
      ))}
    </div>
  );

  const NextButton = () =>
    step < 4 && (
      <div className="flex justify-end mt-3">
        <button
          onClick={handleNextStep}
          className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center shadow-lg hover:bg-teal-600 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    );

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="px-4 space-y-8">
            <div>
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Photo of dump site
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Use camera to take a clear picture of the dump site or upload
                from your gallery
              </p>
              <div className="border-2 border-dashed border-gray-300 rounded-xl h-48 flex items-center justify-center bg-gray-50 overflow-hidden">
                {imagePreview ? (
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0">
                      <Image
                        src={imagePreview}
                        alt="Dump site"
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <button
                        onClick={triggerFileInput}
                        className="bg-white bg-opacity-80 text-teal-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-opacity-100 transition-colors"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <button
                      onClick={triggerFileInput}
                      className="bg-teal-500 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                    >
                      Take or upload the photo
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Location
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Our system automatically detects your location, you can manually
                edit if it&apos;s not correct
              </p>
              <div className="relative">
                <input
                  type="text"
                  value={location}
                  onChange={handleLocationChange}
                  className="w-full p-4 pr-12 border border-gray-300 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
                <Edit3 className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="px-4 space-y-6">
            <div>
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Description (optional)
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                You might want to add other things you know about this dump,
                like its duration and effects in the area
              </p>
              <textarea
                value={description}
                onChange={handleDescriptionChange}
                className="w-full p-4 border border-gray-300 rounded-xl h-32 text-sm resize-none text-zinc-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="This dump has been here for three years now we suffer and no collector has passed by worst is that its beside a primary school where kids can get contaminated"
              />
            </div>

            <div>
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Waste type
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Select the type of waste in the dump
              </p>
              <div className="space-y-4">
                {wasteTypes.map((type) => (
                  <button
                    key={type.name}
                    className={`w-full p-4 border-2 rounded-xl text-left flex items-center justify-between transition-all ${
                      wasteType.includes(type.name)
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                    onClick={() => toggleWasteType(type.name)}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-10 h-10 rounded-full ${type.color} flex items-center justify-center`}
                      >
                        <span className="text-lg">{type.icon}</span>
                      </div>
                      <span className="text-base font-medium text-gray-900">
                        {type.name}
                      </span>
                    </div>
                    {wasteType.includes(type.name) && (
                      <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white fill-current" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="px-4 space-y-8">
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-4">
                Severity
              </h3>
              <p className="text-sm text-gray-600 mb-8">
                Select how severe the dump is, level of danger
              </p>

              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  {severityLevels.map((level) => (
                    <span
                      key={level.name}
                      className="text-xs text-gray-600 font-medium"
                    >
                      {level.emoji}
                    </span>
                  ))}
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="1"
                  value={
                    severity
                      ? severityLevels.findIndex((l) => l.name === severity)
                      : -1
                  }
                  onChange={handleSeverityChange}
                  className="w-full h-6 bg-gradient-to-r from-green-500 via-yellow-500 red-500 to-gray-800 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #10b981, #f59e0b, #ef4444, #1f2937)`,
                  }}
                />
                <div className="flex items-center justify-between mt-2">
                  {severityLevels.map((level) => (
                    <span
                      key={level.name}
                      className="text-xs text-gray-600 font-medium"
                    >
                      {level.name}
                    </span>
                  ))}
                </div>
              </div>

              {severity && (
                <div className="text-center">
                  <p className="text-sm text-gray-600">Selected severity:</p>
                  <p className="text-lg font-medium text-gray-900">
                    {severity}
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="px-4 space-y-8">
            <div>
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Description (optional)
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                You might want to add other things you know about this dump,
                like its duration and effects in the area
              </p>
              <textarea
                value={description}
                onChange={handleDescriptionChange}
                className="w-full p-4 border border-gray-300 rounded-xl h-32 text-sm resize-none bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="This dump has been here for three years now we suffer and no collector has passed by worst is that its beside a primary school where kids can get contaminated"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-medium text-gray-900">
                  Show identity in report
                </span>
                <button
                  onClick={toggleIdentity}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${
                    showIdentity ? "bg-teal-500" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      showIdentity ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              <p className="text-sm text-gray-600">
                Toggle on and your name would appear in the report
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full mt-8 py-4 bg-teal-500 text-white rounded-xl font-medium text-base hover:bg-teal-600 transition-colors shadow-lg"
            >
              Submit Report
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm w-full mx-4">
          <div className="flex flex-col items-center justify-center py-4 space-y-4">
            <div className="relative">
              <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-white fill-current" />
              </div>
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">
                Amazing! Report submitted
              </h3>
              <p className="text-sm text-gray-600">
                Collectors will be notified.
              </p>
              <p className="text-sm text-gray-600">
                Thank you for your contribution.
              </p>
            </div>

            <button
              onClick={handleSuccessClose}
              className="w-full py-3 bg-teal-500 text-white rounded-xl font-medium text-base hover:bg-teal-600 transition-colors shadow-md"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showNetworkError) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm w-full mx-4">
          <div className="flex flex-col items-center justify-center py-8 space-y-6">
            <div className="flex justify-center items-center w-16 h-16 rounded-full bg-red-100">
              <WifiOff className="w-8 h-8 text-red-500" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">
                Network Error
              </h3>
              <p className="text-sm text-gray-600">
                Please check your internet connection and try again.
              </p>
            </div>

            <button
              onClick={handleNetworkErrorClose}
              className="w-full py-3 bg-teal-500 text-white rounded-xl font-medium text-base hover:bg-teal-600 transition-colors shadow-md"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto bg-white min-h-screen pb-20">
      <Header />

      <div className="pb-24">{renderStep()}</div>

      <NextButton />
      <StepIndicator />
    </div>
  );
}
