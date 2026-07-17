import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useFinanceApi } from "@/hooks/useFinanceApi";

interface User {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  signin: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, fullName?: string) => Promise<boolean>;
  signout: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const api = useFinanceApi();

  // Check if user is already authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        setLoading(true);
        const result = await api.getCurrentUser();
        if (result?.success && result?.data) {
          setUser(result.data);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signin = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      try {
        setError(null);
        setLoading(true);
        const result = await api.signin(email, password);

        if (!result?.success) {
          setError(result?.error || "Sign in failed");
          return false;
        }

        if (result?.data?.user) {
          setUser(result.data.user);
          return true;
        }

        return false;
      } catch (err: any) {
        const errorMessage = err.message || "Sign in failed";
        setError(errorMessage);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [api]
  );

  const signup = useCallback(
    async (email: string, password: string, fullName?: string): Promise<boolean> => {
      try {
        setError(null);
        setLoading(true);
        const result = await api.signup(email, password, fullName);

        if (!result?.success) {
          setError(result?.error || "Sign up failed");
          return false;
        }

        if (result?.data?.user) {
          setUser(result.data.user);
          return true;
        }

        return false;
      } catch (err: any) {
        const errorMessage = err.message || "Sign up failed";
        setError(errorMessage);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [api]
  );

  const signout = useCallback(async () => {
    try {
      setError(null);
      await api.signout();
      setUser(null);
    } catch (err: any) {
      console.error("Sign out failed:", err);
      setUser(null);
    }
  }, [api]);

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: !!user,
    signin,
    signup,
    signout,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
