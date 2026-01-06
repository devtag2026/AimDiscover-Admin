// store/authStore.js
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null, // Store token for API calls
      isAuthenticated: false,
      isLoading: true,
      
      login: (userData, authToken) => {
        set({ 
          user: userData,
          token: authToken,
          isAuthenticated: true,
          isLoading: false 
        });
      },
      
      logout: () => {
        set({ 
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false 
        });
      },
      
      // Initialize from localStorage
      initialize: () => {
        set({ isLoading: false });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      
      // This runs when hydration completes
      onRehydrateStorage: () => (state) => {
        console.log("✅ Auth state hydrated:", state);
        if (state) {
          state.initialize();
        }
      },
    }
  )
);