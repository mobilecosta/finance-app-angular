import { supabase } from "../supabase";

interface SignUpData {
  email: string;
  password: string;
  fullName?: string;
}

interface SignInData {
  email: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
}

/**
 * Sign up a new user with email and password
 */
export async function signUp(data: SignUpData): Promise<AuthResponse> {
  try {
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName || "",
        },
      },
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "User registered successfully. Please check your email to confirm.",
      data: {
        user: authData.user,
        session: authData.session,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Sign up failed",
    };
  }
}

/**
 * Sign in with email and password
 */
export async function signIn(data: SignInData): Promise<AuthResponse> {
  try {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "Signed in successfully",
      data: {
        user: authData.user,
        session: authData.session,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Sign in failed",
    };
  }
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<AuthResponse> {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "Signed out successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Sign out failed",
    };
  }
}

/**
 * Get current user session
 */
export async function getSession(): Promise<AuthResponse> {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    if (!data.session) {
      return {
        success: false,
        error: "Auth session missing",
      };
    }

    return {
      success: true,
      data: data.session,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to get session",
    };
  }
}

/**
 * Get current user
 */
export async function getCurrentUser(): Promise<AuthResponse> {
  try {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      // Auth session missing is not an error, just means user is not logged in
      if (error.message?.includes("session")) {
        return {
          success: false,
          error: "Auth session missing",
        };
      }
      return {
        success: false,
        error: error.message,
      };
    }

    if (!data.user) {
      return {
        success: false,
        error: "Auth session missing",
      };
    }

    return {
      success: true,
      data: data.user,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to get user",
    };
  }
}

/**
 * Reset password with email
 */
export async function resetPassword(email: string): Promise<AuthResponse> {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.FRONTEND_URL || "http://localhost:3000"}/reset-password`,
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "Password reset email sent. Please check your inbox.",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to send reset email",
    };
  }
}

/**
 * Update user password
 */
export async function updatePassword(newPassword: string): Promise<AuthResponse> {
  try {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "Password updated successfully",
      data: data.user,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to update password",
    };
  }
}

/**
 * Update user profile
 */
export async function updateProfile(updates: {
  email?: string;
  fullName?: string;
}): Promise<AuthResponse> {
  try {
    const { data, error } = await supabase.auth.updateUser({
      email: updates.email,
      data: {
        full_name: updates.fullName,
      },
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      message: "Profile updated successfully",
      data: data.user,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Failed to update profile",
    };
  }
}
