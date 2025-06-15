// components/AuthModal.tsx
"use client";

import AuthenticationApp from "@/app/(main)/authentication/page";
import { useAuth } from "@/lib/contexts/AuthContext";
import { X } from "lucide-react";

export const AuthModal = () => {
  const { showAuthModal, setShowAuthModal } = useAuth();

  if (!showAuthModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl w-full max-w-md">
        <button
          onClick={() => setShowAuthModal(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>
        <AuthenticationApp />
      </div>
    </div>
  );
};
