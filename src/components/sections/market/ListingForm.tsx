"use client";

import { useState } from "react";
import { ArrowLeft, Camera, Check, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMarketplace } from "@/lib/contexts/MarketPlaceContext";
import { ListingFormData } from "@/types/marketplace";

export function ListingForm() {
  const router = useRouter();
  const { createListing } = useMarketplace();
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ListingFormData>({
    name: "",
    category: "",
    price: "",
    isFree: false,
    description: "",
    image: null,
    location: "Malingo",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { id: "electronics", label: "Electronics", icon: "📱" },
    { id: "plastic", label: "Plastic", icon: "🧴" },
    { id: "organic", label: "Organic", icon: "🌱" },
    { id: "clothing", label: "Clothing", icon: "👕" },
  ];

  const locations = ["Malingo", "Checkpoint", "Muea", "Limbe", "Tiko"];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = "Product name is required";
      }

      if (!formData.category) {
        newErrors.category = "Please select a category";
      }

      if (
        !formData.isFree &&
        (!formData.price || parseFloat(formData.price) <= 0)
      ) {
        newErrors.price = "Please enter a valid price";
      }
    }

    if (step === 2 && !formData.image) {
      newErrors.image = "Please upload a product image";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
      setErrors((prev) => ({ ...prev, image: "" }));
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("category", formData.category);
      submitData.append("price", formData.isFree ? "0" : formData.price);
      submitData.append("isFree", String(formData.isFree));
      submitData.append("description", formData.description);
      submitData.append("location", formData.location);

      if (formData.image) {
        submitData.append("image", formData.image);
      }

      const result = await createListing(submitData);

      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => {
          router.push("/market");
        }, 2000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="w-20 h-20 bg-[#00a884] rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Successfully Uploaded!!
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            You will find your sales product in{" "}
            <span className="text-[#00a884] font-medium">&quot;My sales</span>{" "}
            once verified by our system.
          </p>
          <button
            onClick={() => router.push("/market")}
            className="bg-[#00a884] text-white px-8 py-2.5 rounded-lg font-medium"
          >
            Ok
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <button onClick={handleBack} disabled={isSubmitting}>
          <ArrowLeft className="w-6 h-6 text-zinc-600" />
        </button>
        <h1 className="text-lg font-semibold">Create Listing</h1>
        <div></div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto pb-5">
        <div className="px-4 py-6">
          {/* Step 1: Product Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Product name
                </label>
                <input
                  type="text"
                  placeholder="Blender"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className={`w-full text-zinc-900 px-4 py-3 bg-gray-50 border ${
                    errors.name ? "border-red-500" : "border-gray-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00a884]`}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-3">
                  Select Product category
                </label>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          category: category.id,
                        }))
                      }
                      className={`w-full flex items-center text-zinc-900
                         justify-between p-4 rounded-lg border-2 ${
                           formData.category === category.id
                             ? "border-[#00a884] bg-[#00a88410]"
                             : errors.category
                             ? "border-red-200"
                             : "border-gray-200"
                         }`}
                    >
                      <div className="flex items-center">
                        <span className="text-lg mr-3">{category.icon}</span>
                        <span className="font-medium">{category.label}</span>
                      </div>
                      {formData.category === category.id && (
                        <div className="w-5 h-5 bg-[#00a884] rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-500">{errors.category}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Enter Product price in xaf
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.isFree}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            isFree: e.target.checked,
                          }))
                        }
                        className="sr-only text-zinc-900"
                      />
                      <div
                        className={`w-4 h-4 rounded border-2 mr-2 flex items-center justify-center ${
                          formData.isFree
                            ? "bg-[#00a884] border-[#00a884]"
                            : "border-gray-300"
                        }`}
                      >
                        {formData.isFree && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                    </div>
                    <span className="text-sm text-[#00a884] font-medium">
                      Mark as free
                    </span>
                  </label>
                </div>
                <input
                  type="number"
                  placeholder="00"
                  disabled={formData.isFree}
                  value={formData.price}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, price: e.target.value }))
                  }
                  className={`w-full px-4 py-3 bg-gray-50 border ${
                    errors.price ? "border-red-500" : "border-gray-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00a884] disabled:opacity-50`}
                />
                {errors.price && (
                  <p className="mt-1 text-sm text-red-500">{errors.price}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Location
                </label>
                <select
                  value={formData.location}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00a884]"
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Photo Upload */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Upload product Photo
                </label>
                <div
                  className={`border-2 border-dashed ${
                    errors.image ? "border-red-300" : "border-gray-300"
                  } rounded-lg p-8 text-center`}
                >
                  {imagePreview ? (
                    <div className="relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg mx-auto"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setFormData((prev) => ({ ...prev, image: null }));
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <>
                      <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-[#00a884] font-medium mb-2">
                        Take or upload the photo
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="cursor-pointer bg-[#00a88420] text-[#00a884] px-4 py-2 rounded-lg text-sm font-medium inline-block mt-2"
                  >
                    {imagePreview ? "Change Photo" : "Choose Photo"}
                  </label>
                </div>
                {errors.image && (
                  <p className="mt-1 text-sm text-red-500">{errors.image}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Description */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe Product{" "}
                  <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  placeholder="This product has been here for three years but still works perfectly..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00a884] resize-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom Section */}
      <div className="bg-white border-t mb-32">
        {/* Next Button */}
        <div className="px-4 pt-4 pb-2">
          <button
            onClick={handleNext}
            disabled={isSubmitting}
            className="w-full bg-[#00a884] text-white py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              "Processing..."
            ) : currentStep === 3 ? (
              "Upload to Market"
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center space-x-2 pb-4">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-2 h-2 rounded-full ${
                step <= currentStep ? "bg-[#00a884]" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
