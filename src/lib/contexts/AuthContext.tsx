// context/AuthContext.tsx
"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  name: string;
  email: string;
  accountType: "Resident" | "Trash Collector";
  location?: string;
  priceRate?: {
    highest: string;
    lowest: string;
  };
  workingHours?: {
    start: string;
    end: string;
  };
  wasteType?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: User & { password: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  requestedRoute: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [requestedRoute, setRequestedRoute] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Failed to parse user data", error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  useEffect(() => {
    const protectedRoutes = ["/report", "/collector", "/market"];
    if (
      !loading &&
      !user &&
      pathname &&
      protectedRoutes.some((route) => pathname.startsWith(route))
    ) {
      setRequestedRoute(pathname);
      setShowAuthModal(true);
    }
  }, [user, loading, pathname]);

  const login = async (email: string) => {
    // In a real app, you would verify credentials with your backend
    const mockUser = {
      name: "John Doe",
      email,
      accountType: "Resident" as const,
    };

    localStorage.setItem("user", JSON.stringify(mockUser));
    setUser(mockUser);
    setShowAuthModal(false);

    if (requestedRoute) {
      router.push(requestedRoute);
      setRequestedRoute(null);
    }
  };

  const register = async (userData: User & { password: string }) => {
    // In a real app, you would send this to your backend
    const { ...user } = userData;

    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
    setShowAuthModal(false);

    if (requestedRoute) {
      router.push(requestedRoute);
      setRequestedRoute(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        loading,
        showAuthModal,
        setShowAuthModal,
        requestedRoute,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
