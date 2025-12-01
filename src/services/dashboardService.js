import api from "@/lib/api";

export const dashboardService = {
    getDashboardStats: async () => {
        try {
            console.log("🔵 Fetching dashboard stats...");
            console.log("🔵 API Base:", api.defaults.baseURL);
            console.log("🔵 Endpoint: /auth/dashboard-stats");
            
            const response = await api.get("/auth/dashboard-stats");
            
            console.log("✅ Dashboard stats received:", response.data);
            return response.data; // Return just the data, not the whole response
        } catch (error) {
            console.error("❌ Dashboard stats failed:");
            console.error("   Status:", error.response?.status);
            console.error("   Message:", error.response?.data?.message || error.message);
            console.error("   Code:", error.code);
            
            if (error.response?.status === 401) {
                console.error("   ⚠️  Authentication failed - token might be invalid/expired");
            } else if (error.response?.status === 404) {
                console.error("   ⚠️  Endpoint not found - check backend route");
            } else if (error.code === 'ERR_NETWORK') {
                console.error("   ⚠️  Network error - backend might not be running");
            }
            
            throw error;
        }
    },

  deleteUser: (userId) =>api.delete(`/auth/user/${userId}`),
  create: (data) => api.post("/auth/users", data),
  update: (id, data) => api.put(`/auth/user/${id}`, data),
}