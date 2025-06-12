'use client';

import { useState } from 'react';
import { ArrowLeft, Camera, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { createListing } from '@/lib/services/marketplace';

interface ListingFormData {
  name: string;
  category: string;
  price: string;
  isFree: boolean;
  description: string;
  image: File | null;
  location: string;
}

export function ListingForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ListingFormData>({
    name: '',
    category: '',
    price: '',
    isFree: false,
    description: '',
    image: null,
    location: 'Malingo', // Default location
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { id: 'electronics', label: 'Electronics', icon: '📱' },
    { id: 'plastic', label: 'Plastic', icon: '🧴' },
    { id: 'organic', label: 'Organic', icon: '🌱' },
    { id: 'clothing', label: 'Clothing', icon: '👕' },
    { id: 'equipment', label: 'Equipment', icon: '⚙️' },
  ];

  const locations = ['Malingo', 'Checkpoint', 'Muea', 'Limbe', 'Tiko'];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Product name is required';
      }

      if (!formData.category) {
        newErrors.category = 'Please select a category';
      }

      if (
        !formData.isFree &&
        (!formData.price || parseFloat(formData.price) <= 0)
      ) {
        newErrors.price = 'Please enter a valid price';
      }
    }

    if (step === 2 && !formData.image) {
      newErrors.image = 'Please upload a product image';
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
      setErrors((prev) => ({ ...prev, image: '' }));
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);

    try {
      // Create FormData object for submission
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('category', formData.category);
      submitData.append('price', formData.isFree ? '0' : formData.price);
      submitData.append('isFree', String(formData.isFree));
      submitData.append('description', formData.description);
      submitData.append('location', formData.location);

      if (formData.image) {
        submitData.append('image', formData.image);
      }

      const result = await createListing(submitData);

      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => {
          router.push('/market/my-sales');
        }, 2000);
      } else {
        // Handle error
        console.error('Failed to create listing');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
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
          <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Successfully Uploaded!!
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            You will find your sales product in{' '}
            <span className="text-teal-500 font-medium">
              &quot;My sales
            </span>{' '}
            once verified by our system.
          </p>
          <button
            onClick={() => router.push('/market/my-sales')}
            className="bg-teal-500 text-white px-8 py-2.5 rounded-lg font-medium"
          >
            Ok
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-30 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button onClick={handleBack} disabled={isSubmitting}>
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold">Create listing</h1>
        <div></div>
      </div>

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
                className={`w-full px-4 py-3 bg-gray-50 border ${
                  errors.name ? 'border-red-500' : 'border-gray-200'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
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
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 ${
                      formData.category === category.id
                        ? 'border-teal-500 bg-teal-50'
                        : errors.category
                        ? 'border-red-200'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="text-lg mr-3">{category.icon}</span>
                      <span className="font-medium">{category.label}</span>
                    </div>
                    {formData.category === category.id && (
                      <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center">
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
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isFree}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isFree: e.target.checked,
                      }))
                    }
                    className="sr-only"
                  />
                  <div
                    className={`w-4 h-4 rounded border-2 mr-2 ${
                      formData.isFree
                        ? 'bg-teal-500 border-teal-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {formData.isFree && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className="text-sm text-teal-500 font-medium">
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
                  errors.price ? 'border-red-500' : 'border-gray-200'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50`}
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
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                  errors.image ? 'border-red-300' : 'border-gray-300'
                } rounded-lg p-8 text-center`}
              >
                {imagePreview ? (
                  <div className="relative">
                    <div className="w-32 h-32 mx-auto relative">
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        fill
                        className="object-cover rounded-lg"
                      />
                    </div>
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
                    <p className="text-teal-500 font-medium mb-2">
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
                  className="cursor-pointer bg-teal-100 text-teal-600 px-4 py-2 rounded-lg text-sm font-medium"
                >
                  {imagePreview ? 'Change Photo' : 'Choose Photo'}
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
                Describe Product{' '}
                <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                placeholder="This product has been used for three years but still works perfectly..."
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={6}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Next Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <button
          onClick={handleNext}
          disabled={isSubmitting}
          className="w-full bg-teal-500 text-white py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting
            ? 'Processing...'
            : currentStep === 3
            ? 'Upload to Market'
            : 'Next'}
        </button>
      </div>

      {/* Step Indicator */}
      <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`w-2 h-2 rounded-full ${
              step <= currentStep ? 'bg-teal-500' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}