"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useGetProfile } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data: profile, isLoading, isError } = useGetProfile();
  const [user, setUser] = useState(null);

  console.log("profile get data", profile);

  useEffect(() => {
    // If API returns the user object directly
    if (profile) {
      setUser(profile);
    } else if (isError) {
      setUser(null);
    }
  }, [profile, isError]);

  const login = (userData) => {
    setUser(userData);
    toast.success("Logged in successfully!");
  };

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("accessToken")
    
    setUser(null);
    toast.success("Logged out!");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
