import api from "@/lib/api";

export const AuthService = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  forgotPassword: (data) => api.post("/auth/forgot-password", data),
  resetPassword: (data) => api.post("/auth/reset-password", data),
  verifyEmail: (token) => api.get(`/auth/verify-email/${token}`),
  resendVerification: (data) => api.post("/auth/resend-verification", data),

  // get profile using cookies
  getProfile: () => api.get("/auth/profile"),
 getUsers: ({ page = 1, limit = 10, search = "" } = {}) => {
    console.log("get all users service call");

    const params = new URLSearchParams();
    params.append("page", page);
    params.append("limit", limit);
    if (search) params.append("search", search);

    // ✅ Important: return the promise
    return api.get(`/auth/users?${params.toString()}`);
  },


  
};


