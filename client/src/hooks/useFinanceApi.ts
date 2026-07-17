import { useState, useCallback } from "react";

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}

export function useFinanceApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async (endpoint: string, options: ApiOptions = {}): Promise<any> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api${endpoint}`, {
        method: options.method || "GET",
        headers: {
          "Content-Type": "application/json",
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.error || "API request failed";
        
        // Don't log auth session missing errors as they're expected on initial load
        if (!errorMessage.includes("Auth session missing")) {
          console.error("API Error:", errorMessage);
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (err: any) {
      const errorMessage = err.message || "An error occurred";
      setError(errorMessage);
      
      // Don't log auth session missing errors as they're expected on initial load
      if (!errorMessage.includes("Auth session missing")) {
        console.error("API Error:", errorMessage);
      }
      
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // ============ AUTHENTICATION ============

  const signup = useCallback(
    async (email: string, password: string, fullName?: string) => {
      try {
        return await request("/auth/signup", {
          method: "POST",
          body: { email, password, fullName },
        });
      } catch (err) {
        console.error("Sign up error:", err);
        throw err;
      }
    },
    [request]
  );

  const signin = useCallback(
    async (email: string, password: string) => {
      try {
        return await request("/auth/signin", {
          method: "POST",
          body: { email, password },
        });
      } catch (err) {
        console.error("Sign in error:", err);
        throw err;
      }
    },
    [request]
  );

  const signout = useCallback(
    async () => {
      try {
        return await request("/auth/signout", {
          method: "POST",
        });
      } catch (err) {
        console.error("Sign out error:", err);
        throw err;
      }
    },
    [request]
  );

  const getSession = useCallback(() => {
    // Don't log errors for getSession as missing session is expected
    return request("/auth/session").catch(() => null);
  }, [request]);

  const getCurrentUser = useCallback(() => {
    // Don't log errors for getCurrentUser as missing session is expected
    return request("/auth/user").catch(() => null);
  }, [request]);

  const resetPassword = useCallback(
    async (email: string) => {
      try {
        return await request("/auth/reset-password", {
          method: "POST",
          body: { email },
        });
      } catch (err) {
        console.error("Reset password error:", err);
        throw err;
      }
    },
    [request]
  );

  const updatePassword = useCallback(
    async (newPassword: string) => {
      try {
        return await request("/auth/update-password", {
          method: "POST",
          body: { newPassword },
        });
      } catch (err) {
        console.error("Update password error:", err);
        throw err;
      }
    },
    [request]
  );

  const updateProfile = useCallback(
    async (email?: string, fullName?: string) => {
      try {
        return await request("/auth/profile", {
          method: "PUT",
          body: { email, fullName },
        });
      } catch (err) {
        console.error("Update profile error:", err);
        throw err;
      }
    },
    [request]
  );

  // ============ ACCOUNTS ============

  const getAccounts = useCallback(async () => {
    try {
      return await request("/accounts");
    } catch (err) {
      console.error("Get accounts error:", err);
      return [];
    }
  }, [request]);

  const createAccount = useCallback(
    async (data: any) => {
      try {
        return await request("/accounts", { method: "POST", body: data });
      } catch (err) {
        console.error("Create account error:", err);
        throw err;
      }
    },
    [request]
  );

  const updateAccount = useCallback(
    async (id: string, data: any) => {
      try {
        return await request(`/accounts/${id}`, { method: "PUT", body: data });
      } catch (err) {
        console.error("Update account error:", err);
        throw err;
      }
    },
    [request]
  );

  const deleteAccount = useCallback(
    async (id: string) => {
      try {
        return await request(`/accounts/${id}`, { method: "DELETE" });
      } catch (err) {
        console.error("Delete account error:", err);
        throw err;
      }
    },
    [request]
  );

  // ============ CATEGORIES ============

  const getCategories = useCallback(async () => {
    try {
      return await request("/categories");
    } catch (err) {
      console.error("Get categories error:", err);
      return [];
    }
  }, [request]);

  const createCategory = useCallback(
    async (data: any) => {
      try {
        return await request("/categories", { method: "POST", body: data });
      } catch (err) {
        console.error("Create category error:", err);
        throw err;
      }
    },
    [request]
  );

  const updateCategory = useCallback(
    async (id: string, data: any) => {
      try {
        return await request(`/categories/${id}`, { method: "PUT", body: data });
      } catch (err) {
        console.error("Update category error:", err);
        throw err;
      }
    },
    [request]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      try {
        return await request(`/categories/${id}`, { method: "DELETE" });
      } catch (err) {
        console.error("Delete category error:", err);
        throw err;
      }
    },
    [request]
  );

  // ============ TRANSACTIONS ============

  const getTransactions = useCallback(
    async (filters?: any) => {
      try {
        const params = new URLSearchParams();
        if (filters?.startDate) params.append("startDate", filters.startDate);
        if (filters?.endDate) params.append("endDate", filters.endDate);
        if (filters?.categoryId) params.append("categoryId", filters.categoryId);
        if (filters?.accountId) params.append("accountId", filters.accountId);
        if (filters?.type) params.append("type", filters.type);
        if (filters?.status) params.append("status", filters.status);
        const queryString = params.toString();
        return await request(`/transactions${queryString ? `?${queryString}` : ""}`);
      } catch (err) {
        console.error("Get transactions error:", err);
        return [];
      }
    },
    [request]
  );

  const createTransaction = useCallback(
    async (data: any) => {
      try {
        return await request("/transactions", { method: "POST", body: data });
      } catch (err) {
        console.error("Create transaction error:", err);
        throw err;
      }
    },
    [request]
  );

  const updateTransaction = useCallback(
    async (id: string, data: any) => {
      try {
        return await request(`/transactions/${id}`, { method: "PUT", body: data });
      } catch (err) {
        console.error("Update transaction error:", err);
        throw err;
      }
    },
    [request]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      try {
        return await request(`/transactions/${id}`, { method: "DELETE" });
      } catch (err) {
        console.error("Delete transaction error:", err);
        throw err;
      }
    },
    [request]
  );

  // ============ DASHBOARD ============

  const getDashboardMetrics = useCallback(
    async (startDate: string, endDate: string) => {
      try {
        return await request(`/dashboard/metrics?startDate=${startDate}&endDate=${endDate}`);
      } catch (err) {
        console.error("Get dashboard metrics error:", err);
        return null;
      }
    },
    [request]
  );

  const getMonthlyData = useCallback(
    async (startDate: string, endDate: string) => {
      try {
        return await request(`/dashboard/monthly?startDate=${startDate}&endDate=${endDate}`);
      } catch (err) {
        console.error("Get monthly data error:", err);
        return [];
      }
    },
    [request]
  );

  const getCategoryData = useCallback(
    async (startDate: string, endDate: string, type?: string) => {
      try {
        const params = new URLSearchParams();
        params.append("startDate", startDate);
        params.append("endDate", endDate);
        if (type) params.append("type", type);
        return await request(`/dashboard/by-category?${params.toString()}`);
      } catch (err) {
        console.error("Get category data error:", err);
        return [];
      }
    },
    [request]
  );

  return {
    loading,
    error,
    // Authentication
    signup,
    signin,
    signout,
    getSession,
    getCurrentUser,
    resetPassword,
    updatePassword,
    updateProfile,
    // Accounts
    getAccounts,
    createAccount,
    updateAccount,
    deleteAccount,
    // Categories
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    // Transactions
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    // Dashboard
    getDashboardMetrics,
    getMonthlyData,
    getCategoryData,
  };
}
