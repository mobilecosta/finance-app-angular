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
        throw new Error(errorData.error || "API request failed");
      }

      const data = await response.json();
      return data;
    } catch (err: any) {
      const errorMessage = err.message || "An error occurred";
      setError(errorMessage);
      console.error("API Error:", errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // ============ AUTHENTICATION ============

  const signup = useCallback(
    (email: string, password: string, fullName?: string) =>
      request("/auth/signup", {
        method: "POST",
        body: { email, password, fullName },
      }),
    [request]
  );

  const signin = useCallback(
    (email: string, password: string) =>
      request("/auth/signin", {
        method: "POST",
        body: { email, password },
      }),
    [request]
  );

  const signout = useCallback(
    () =>
      request("/auth/signout", {
        method: "POST",
      }),
    [request]
  );

  const getSession = useCallback(() => request("/auth/session"), [request]);

  const getCurrentUser = useCallback(() => request("/auth/user"), [request]);

  const resetPassword = useCallback(
    (email: string) =>
      request("/auth/reset-password", {
        method: "POST",
        body: { email },
      }),
    [request]
  );

  const updatePassword = useCallback(
    (newPassword: string) =>
      request("/auth/update-password", {
        method: "POST",
        body: { newPassword },
      }),
    [request]
  );

  const updateProfile = useCallback(
    (email?: string, fullName?: string) =>
      request("/auth/profile", {
        method: "PUT",
        body: { email, fullName },
      }),
    [request]
  );

  // ============ ACCOUNTS ============

  const getAccounts = useCallback(() => request("/accounts"), [request]);

  const createAccount = useCallback(
    (data: any) => request("/accounts", { method: "POST", body: data }),
    [request]
  );

  const updateAccount = useCallback(
    (id: string, data: any) =>
      request(`/accounts/${id}`, { method: "PUT", body: data }),
    [request]
  );

  const deleteAccount = useCallback(
    (id: string) => request(`/accounts/${id}`, { method: "DELETE" }),
    [request]
  );

  // ============ CATEGORIES ============

  const getCategories = useCallback(() => request("/categories"), [request]);

  const createCategory = useCallback(
    (data: any) => request("/categories", { method: "POST", body: data }),
    [request]
  );

  const updateCategory = useCallback(
    (id: string, data: any) =>
      request(`/categories/${id}`, { method: "PUT", body: data }),
    [request]
  );

  const deleteCategory = useCallback(
    (id: string) => request(`/categories/${id}`, { method: "DELETE" }),
    [request]
  );

  // ============ TRANSACTIONS ============

  const getTransactions = useCallback(
    (filters?: any) => {
      const params = new URLSearchParams();
      if (filters?.startDate) params.append("startDate", filters.startDate);
      if (filters?.endDate) params.append("endDate", filters.endDate);
      if (filters?.categoryId) params.append("categoryId", filters.categoryId);
      if (filters?.accountId) params.append("accountId", filters.accountId);
      if (filters?.type) params.append("type", filters.type);
      if (filters?.status) params.append("status", filters.status);
      const queryString = params.toString();
      return request(`/transactions${queryString ? `?${queryString}` : ""}`);
    },
    [request]
  );

  const createTransaction = useCallback(
    (data: any) => request("/transactions", { method: "POST", body: data }),
    [request]
  );

  const updateTransaction = useCallback(
    (id: string, data: any) =>
      request(`/transactions/${id}`, { method: "PUT", body: data }),
    [request]
  );

  const deleteTransaction = useCallback(
    (id: string) => request(`/transactions/${id}`, { method: "DELETE" }),
    [request]
  );

  // ============ DASHBOARD ============

  const getDashboardMetrics = useCallback(
    (startDate: string, endDate: string) =>
      request(`/dashboard/metrics?startDate=${startDate}&endDate=${endDate}`),
    [request]
  );

  const getMonthlyData = useCallback(
    (startDate: string, endDate: string) =>
      request(`/dashboard/monthly?startDate=${startDate}&endDate=${endDate}`),
    [request]
  );

  const getCategoryData = useCallback(
    (startDate: string, endDate: string, type?: string) => {
      const params = new URLSearchParams();
      params.append("startDate", startDate);
      params.append("endDate", endDate);
      if (type) params.append("type", type);
      return request(`/dashboard/by-category?${params.toString()}`);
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
