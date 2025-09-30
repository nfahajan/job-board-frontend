"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  User,
  AuthTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
  isTokenExpired,
  getUserFromToken,
} from "@/lib/auth-utils";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const isAuthenticated = !!user;

  const refreshAuth = async () => {
    try {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();

      if (!accessToken || !refreshToken) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      // Check if access token is expired
      if (isTokenExpired(accessToken)) {
        // Try to refresh the token
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
            { refreshToken }
          );

          const newTokens: AuthTokens = response.data.data;
          setTokens(newTokens);

          // Get user data with new token
          const userResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/user/me`,
            {
              headers: {
                Authorization: `Bearer ${newTokens.accessToken}`,
              },
            }
          );

          setUser(userResponse.data.data);
        } catch (refreshError) {
          // Refresh failed, clear tokens and logout
          clearTokens();
          setUser(null);
        }
      } else {
        // Token is still valid, get user data
        try {
          const userResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/user/me`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          setUser(userResponse.data.data);
        } catch (error) {
          // Token might be invalid, clear and logout
          clearTokens();
          setUser(null);
        }
      }
    } catch (error) {
      console.error("Auth refresh error:", error);
      clearTokens();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        { email, password }
      );
      console.log(response, "res");
      const { token, refreshToken } = response.data.data;
      const tokens: AuthTokens = { accessToken: token, refreshToken };

      // Store tokens
      setTokens(tokens);

      // Get user data
      const userResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/user/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(userResponse.data.data);
      console.log(userResponse.data.data, "res");
      // Redirect based on role
      if (userResponse.data.data.role === "jobSeeker") {
        router.push("/jobseeker");
      } else if (userResponse.data.data.role === "employer") {
        router.push("/employer");
      } else if (userResponse.data.data.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }

      return { success: true };
    } catch (error: any) {
      console.error("Login error:", error);
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearTokens();
    setUser(null);
    router.push("/");
  };

  // Initialize auth on mount
  useEffect(() => {
    refreshAuth();
  }, []);

  // Set up axios interceptor for token refresh
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 && user) {
          // Token expired, try to refresh
          try {
            const refreshToken = getRefreshToken();
            if (refreshToken) {
              const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
                { refreshToken }
              );

              const newTokens: AuthTokens = response.data.data;
              setTokens(newTokens);

              // Retry the original request with new token
              error.config.headers.Authorization = `Bearer ${newTokens.accessToken}`;
              return axios.request(error.config);
            }
          } catch (refreshError) {
            // Refresh failed, logout
            logout();
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(interceptor);
    };
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
