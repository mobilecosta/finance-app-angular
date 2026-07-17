import { supabase } from "../supabase";

interface CreateAccountData {
  userId: string;
  name: string;
  type: "checking" | "savings" | "wallet" | "credit_card" | "other";
  balance?: string;
  currency?: string;
  color?: string;
  icon?: string;
}

interface UpdateAccountData {
  name?: string;
  balance?: string;
  color?: string;
  icon?: string;
}

interface ServiceResponse {
  success: boolean;
  data?: any;
  error?: string;
}

/**
 * Get all accounts for a user
 */
export async function getUserAccounts(userId: string): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("accounts")
      .select("*")
      .eq("userId", userId)
      .order("createdAt", { ascending: false });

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
      error: error.message || "Failed to fetch accounts",
    };
  }
}

/**
 * Get a single account by ID
 */
export async function getAccountById(accountId: string, userId: string): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("accounts")
      .select("*")
      .eq("id", accountId)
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
      error: error.message || "Failed to fetch account",
    };
  }
}

/**
 * Create a new account
 */
export async function createAccount(accountData: CreateAccountData): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("accounts")
      .insert([
        {
          userId: accountData.userId,
          name: accountData.name,
          type: accountData.type,
          balance: accountData.balance || "0.00",
          currency: accountData.currency || "BRL",
          color: accountData.color || "#3b82f6",
          icon: accountData.icon || "wallet",
          isActive: 1,
        },
      ])
      .select();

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
      error: error.message || "Failed to create account",
    };
  }
}

/**
 * Update an account
 */
export async function updateAccount(
  accountId: string,
  userId: string,
  updates: UpdateAccountData
): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: account, error: fetchError } = await supabase
      .from("accounts")
      .select("id")
      .eq("id", accountId)
      .eq("userId", userId)
      .single();

    if (fetchError || !account) {
      return {
        success: false,
        error: "Account not found or unauthorized",
      };
    }

    const { data, error } = await supabase
      .from("accounts")
      .update(updates)
      .eq("id", accountId)
      .select();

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
      error: error.message || "Failed to update account",
    };
  }
}

/**
 * Delete an account
 */
export async function deleteAccount(accountId: string, userId: string): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: account, error: fetchError } = await supabase
      .from("accounts")
      .select("id")
      .eq("id", accountId)
      .eq("userId", userId)
      .single();

    if (fetchError || !account) {
      return {
        success: false,
        error: "Account not found or unauthorized",
      };
    }

    const { error } = await supabase
      .from("accounts")
      .delete()
      .eq("id", accountId);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: { message: "Account deleted successfully" },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to delete account",
    };
  }
}

/**
 * Get account balance
 */
export async function getAccountBalance(accountId: string, userId: string): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("accounts")
      .select("balance")
      .eq("id", accountId)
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
      data: { balance: data?.balance },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to fetch balance",
    };
  }
}

/**
 * Update account balance
 */
export async function updateAccountBalance(
  accountId: string,
  userId: string,
  newBalance: string
): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: account, error: fetchError } = await supabase
      .from("accounts")
      .select("id")
      .eq("id", accountId)
      .eq("userId", userId)
      .single();

    if (fetchError || !account) {
      return {
        success: false,
        error: "Account not found or unauthorized",
      };
    }

    const { data, error } = await supabase
      .from("accounts")
      .update({ balance: newBalance })
      .eq("id", accountId)
      .select();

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
      error: error.message || "Failed to update balance",
    };
  }
}
