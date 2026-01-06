import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { AuthService } from "@/services/authService";
import { handleError } from "@/utils/handleError";
import { handleResponse } from "@/utils/handleResponse";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { dashboardService } from "@/services/dashboardService";
import { PlanService } from "@/services/planService";
import { useAuthStore } from "@/store/authStore";


export const useAuth = () =>
  useAuthStore((state) => ({
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    login: state.login,
    logout: state.logout,
  }));



export function useRegister() {
  return useMutation({
    mutationFn: AuthService.register,
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Account created successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Signup failed.");
      console.error("Signup failed:", message);
    },
  });
}

export function useLogin() {
  const router = useRouter();
  const authLogin = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: ({ email, password }) => {
      return AuthService.login({ email, password });
    },

    onSuccess: (response, variables) => {
      const { rememberMe } = variables;

      const { message, data } = handleResponse(response);
      const { user, accessToken } = data;

      const mappedUser = {
        id: user.id,
        email: user.email,
        firstName: user.firstName ?? user.first_name,
        lastName: user.lastName ?? user.last_name,
        avatar: user.avatar,
        role: user.user_type || "admin",
        createdAt: user.createdAt ?? user.created_at,
      };

      authLogin(mappedUser, accessToken, rememberMe);

      if (rememberMe) {
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user_type", user.user_type);
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user_type");
      } else {
        sessionStorage.setItem("token", accessToken);
        sessionStorage.setItem("user_type", user.user_type);
        localStorage.removeItem("token");
        localStorage.removeItem("user_type");
      }

      if (user.user_type === "admin") {
        toast.success(message || "Login successful!");
        router.push("/dashboard");
      } else {
        toast.error("Unauthorized access");
      }
    },

    onError: (error) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed. Please check your credentials.";
      toast.error(msg);
    },
  });
}


export function useForgotPassword() {
  return useMutation({
    mutationFn: AuthService.forgotPassword,
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Account created successfully!");
    },

    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Signup failed.");
      console.error("Signup failed:", message);
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: AuthService.resetPassword,
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Account created successfully!");
    },

    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Signup failed.");
      console.error("Signup failed:", message);
    },
  });
}
export function useGetProfile() {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const response = await AuthService.getProfile();
      const { data, message } = handleResponse(response);
      return data;
    },
    onError: (error) => {
      const message = handleError(error);
      console.error("Get profile failed:", message);
    },
    // retry: false, // optional — disable auto retry if token is expired
  });


}

export function useGetUsers({ page = 1, search = "", enabled = true } = {}) {
  console.log("get all users hook called");

  return useQuery({
    queryKey: ["users", page, search],
    queryFn: async () => {
      const response = await AuthService.getUsers({ page, search });
      const data = handleResponse(response);
      return data;
    },
    keepPreviousData: true,
    enabled,
    staleTime: 0, 
    refetchOnMount: true, 
    refetchOnWindowFocus: false,
    onError: (error) => {
      const message = handleError(error);
      console.error("Failed to fetch users:", message);
      toast.error(message || "Failed to fetch users");
    },
  });
}

export const useGetDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: dashboardService.getDashboardStats,
    retry: 1, 
    staleTime: 1000 * 60 * 5, 
    refetchOnWindowFocus: false,
    onError: (error) => {
      console.error("React Query Error:", error);
    }
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation(
{
    mutationFn: async (userId) => {
      console.log("🔵 Deleting user:", userId);
      const response = await dashboardService.deleteUser(userId);
      console.log("✅ Delete response:", response);
      return handleResponse(response);
    },
    
    onSuccess: (data, userId) => {
      console.log("✅ User deleted successfully, refreshing list...");
      
      // Method 1: Invalidate all user queries
      queryClient.invalidateQueries({ 
        queryKey: ["users"],
        exact: false 
      });
      
      // Method 2: Force immediate refetch
      queryClient.refetchQueries({ 
        queryKey: ["users"],
        type: 'active'
      });
      
      // Also update dashboard stats
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      
      toast.success("User deleted successfully");
    },
    
    onError: (error) => {
      console.error("❌ Delete failed:", error);
      const message = handleError(error);
      toast.error(message || "Failed to delete user");
    },
  });
};

// export const useCreateUser = () =>{

//   return useMutation({
//         mutationFn: AuthService.a,
//         onSuccess: (response) => {
//           const { message } = handleResponse(response);
//           toast.success(message || "Category created successfully!");
//         },
//         onError: (error) => {
//           const message = handleError(error);
//           toast.error(message || "Failed to create category.");
//           console.error("Create category failed:", message);
//         },
//   })

// }