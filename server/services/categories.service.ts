import { supabase } from "../supabase";

interface CreateCategoryData {
  userId: string;
  name: string;
  type: "income" | "expense";
  color?: string;
  icon?: string;
}

interface UpdateCategoryData {
  name?: string;
  color?: string;
  icon?: string;
}

interface ServiceResponse {
  success: boolean;
  data?: any;
  error?: string;
}

/**
 * Get all categories for a user
 */
export async function getUserCategories(userId: string): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("categories")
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
      error: error.message || "Failed to fetch categories",
    };
  }
}

/**
 * Get categories by type (income or expense)
 */
export async function getCategoriesByType(
  userId: string,
  type: "income" | "expense"
): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("userId", userId)
      .eq("type", type)
      .order("name", { ascending: true });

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
      error: error.message || "Failed to fetch categories",
    };
  }
}

/**
 * Get a single category by ID
 */
export async function getCategoryById(categoryId: string, userId: string): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("id", categoryId)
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
      error: error.message || "Failed to fetch category",
    };
  }
}

/**
 * Create a new category
 */
export async function createCategory(categoryData: CreateCategoryData): Promise<ServiceResponse> {
  try {
    const { data, error } = await supabase
      .from("categories")
      .insert([
        {
          userId: categoryData.userId,
          name: categoryData.name,
          type: categoryData.type,
          color: categoryData.color || "#3b82f6",
          icon: categoryData.icon || "tag",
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
      error: error.message || "Failed to create category",
    };
  }
}

/**
 * Update a category
 */
export async function updateCategory(
  categoryId: string,
  userId: string,
  updates: UpdateCategoryData
): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: category, error: fetchError } = await supabase
      .from("categories")
      .select("id")
      .eq("id", categoryId)
      .eq("userId", userId)
      .single();

    if (fetchError || !category) {
      return {
        success: false,
        error: "Category not found or unauthorized",
      };
    }

    const { data, error } = await supabase
      .from("categories")
      .update(updates)
      .eq("id", categoryId)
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
      error: error.message || "Failed to update category",
    };
  }
}

/**
 * Delete a category
 */
export async function deleteCategory(categoryId: string, userId: string): Promise<ServiceResponse> {
  try {
    // Verify ownership
    const { data: category, error: fetchError } = await supabase
      .from("categories")
      .select("id")
      .eq("id", categoryId)
      .eq("userId", userId)
      .single();

    if (fetchError || !category) {
      return {
        success: false,
        error: "Category not found or unauthorized",
      };
    }

    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", categoryId);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      data: { message: "Category deleted successfully" },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to delete category",
    };
  }
}
