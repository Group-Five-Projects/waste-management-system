// lib/hooks/useAuthGuard.ts
'use client';

import { useAuth } from '@/lib/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export const useAuthGuard = () => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const requireAuth = useCallback(
    (callback?: () => void) => {
      if (!isAuthenticated) {
        router.push('/auth');
        return false;
      }
      if (callback) callback();
      return true;
    },
    [isAuthenticated, router]
  );

  return { requireAuth, isAuthenticated };
};