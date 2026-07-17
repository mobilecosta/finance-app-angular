import { supabase } from "../supabase";

interface CreateTransactionData {
  userId: string;
  accountId: string;
  categoryId: string;
  type: "income" | "expense";
  amount: string;
  description?: string;
  date: string;
  status?: "pending" | "completed" | "cancelled";
  paymentMethod?: string;
}

interface UpdateTransactionData {
  amount?: string;
  description?: string;
  status?: "pending" | "completed" | "cancelled";
  date?: string;
}

interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  categoryId?: string;
  accountId?: string;
  type?: "income" | "expense";
  status?: string;
}

interface ServiceResponse {
  success: boolean;
  data?: any;
  error?: string;
}

/**
 * Get all transactions for a user with optional filters
 */
export async function getUserTransactions(
  userId: string,
  filters?: TransactionFilters
): Promise<ServiceResponse> {
  try {
    let query = supabase
      .from("transactions")
      .select(
        `*,
        categories(id, name, color, icon, type),
        accounts(id, name, type, color)`
      )
      .eq("userId", userId);

    if (filters?.startDate) {
      query = query.gte("date", filters.startDate);
    }
    if (filters?.endDate) {
      query = query.lte("date", filters.endDate);
    }
    if (filters?.categoryId) {
      query = query.eq("categoryId", filters.categoryId);
    }
    if (filters?.accountId) {
      query = query.eq("accountId", filters.accountId);
    }
    if (filters?.type) {
      query = query.eq("type", filters.type);
    }
    if (filters?.status) {
      query = query.eq("status", filters.status);
    }

    const { data, error } = await query.order("date", { ascending: false });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: data || [],
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch transactions",
    };
  }
}

/**
 * Get a single transaction by ID
 */
export async function getTransactionById(
  transactionId: string,
  userId: string
): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("transactions")
      .select(
        `*,
        categories(id, name, color, icon, type),
        accounts(id, name, type, color)`
      )
      .eq("id", transactionId)
      .eq("userId", userId)
      .single();

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch transaction",
    };
  }
}

/**
 * Create a new transaction
 */
export async function createTransaction(
  transactionData: CreateTransactionData
): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("transactions")
      .insert([
        {
          userId: transactionData.userId,
          accountId: transactionData.accountId,
          categoryId: transactionData.categoryId,
          type: transactionData.type,
          amount: transactionData.amount,
          description: transactionData.description || "",
          date: transactionData.date,
          status: transactionData.status || "completed",
          paymentMethod: transactionData.paymentMethod || "cash",
        },
      ])
      .select(
        `*,
        categories(id, name, color, icon, type),
        accounts(id, name, type, color)`
      );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: data?.[0],
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to create transaction",
    };
  }
}

/**
 * Update a transaction
 */
export async function updateTransaction(
  transactionId: string,
  userId: string,
  updates: UpdateTransactionData
): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: transaction, error: fetchError } = await supabase
      .from("transactions")
      .select("id")
      .eq("id", transactionId)
      .eq("userId", userId)
      .single();

    if (fetchError || !transaction) {
      return {
        success: false,
        error: "Transaction not found or unauthorized",
      };
    }

    const { data, error } = await supabase
      .from("transactions")
      .update(updates)
      .eq("id", transactionId)
      .select(
        `*,
        categories(id, name, color, icon, type),
        accounts(id, name, type, color)`
      );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: data?.[0],
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to update transaction",
    };
  }
}

/**
 * Delete a transaction
 */
export async function deleteTransaction(
  transactionId: string,
  userId: string
): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: transaction, error: fetchError } = await supabase
      .from("transactions")
      .select("id")
      .eq("id", transactionId)
      .eq("userId", userId)
      .single();

    if (fetchError || !transaction) {
      return {
        success: false,
        error: "Transaction not found or unauthorized",
      };
    }

    const { error } = await supabase
      .from("transactions")
      .delete()
      .eq("id", transactionId);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: { message: "Transaction deleted successfully" },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to delete transaction",
    };
  }
}

/**
 * Get transactions summary for a period
 */
export async function getTransactionsSummary(
  userId: string,
  startDate: string,
  endDate: string
): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("transactions")
      .select("type, amount")
      .eq("userId", userId)
      .eq("status", "completed")
      .gte("date", startDate)
      .lte("date", endDate);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    const transactions = data || [];
    const totalIncome = transactions
      .filter((t: any) => t.type === "income")
      .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

    const totalExpense = transactions
      .filter((t: any) => t.type === "expense")
      .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

    return {
      success: true,
      data: {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
        transactionCount: transactions.length,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch summary",
    };
  }
}

/**
 * Get transactions grouped by category
 */
export async function getTransactionsByCategory(
  userId: string,
  startDate: string,
  endDate: string,
  type?: "income" | "expense"
): Promise<ServiceResponse> {
  try {
    let query = supabase
      .from("transactions")
      .select(
        `categoryId,
        amount,
        categories(id, name, color, icon)`
      )
      .eq("userId", userId)
      .eq("status", "completed")
      .gte("date", startDate)
      .lte("date", endDate);

    if (type) {
      query = query.eq("type", type);
    }

    const { data, error } = await query;

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    // Group by category
    const categoryMap: Record<string, any> = {};
    (data || []).forEach((transaction: any) => {
      const categoryId = transaction.categoryId;
      const categoryName = transaction.categories?.name || "Sem categoria";
      const categoryColor = transaction.categories?.color || "#3b82f6";

      if (!categoryMap[categoryId]) {
        categoryMap[categoryId] = {
          id: categoryId,
          name: categoryName,
          color: categoryColor,
          total: 0,
          count: 0,
        };
      }

      categoryMap[categoryId].total += parseFloat(transaction.amount);
      categoryMap[categoryId].count += 1;
    });

    const result = Object.values(categoryMap);
    return {
      success: true,
      data: result,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch category data",
    };
  }
}

/**
 * Get monthly cash flow data
 */
export async function getMonthlyData(
  userId: string,
  startDate: string,
  endDate: string
): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("transactions")
      .select("date, type, amount")
      .eq("userId", userId)
      .eq("status", "completed")
      .gte("date", startDate)
      .lte("date", endDate)
      .order("date", { ascending: true });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    // Group by month
    const monthlyMap: Record<string, { income: number; expense: number }> = {};
    (data || []).forEach((transaction: any) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      if (!monthlyMap[monthKey]) {
        monthlyMap[monthKey] = { income: 0, expense: 0 };
      }

      const amount = parseFloat(transaction.amount);
      if (transaction.type === "income") {
        monthlyMap[monthKey].income += amount;
      } else {
        monthlyMap[monthKey].expense += amount;
      }
    });

    const result = Object.entries(monthlyMap).map(([month, data]) => ({
      month,
      income: data.income,
      expense: data.expense,
      balance: data.income - data.expense,
    }));

    return {
      success: true,
      data: result,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch monthly data",
    };
  }
}
