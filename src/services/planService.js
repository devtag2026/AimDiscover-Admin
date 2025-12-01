import api from "@/lib/api";

export const PlanService = {
  // Get all plans with optional filters
  getPlans: async () => {
    try {
      const response = await api.get(`/plans/`);
      return response.data; // Return the response data
    } catch (error) {
      console.error("❌ Failed to fetch plans:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || "An error occurred while fetching plans."
      );
    }
  },



  // Get single plan by ID
  getPlanById: (planId) => {
    return api.get(`/plans/${planId}`);
  },

  // Create new plan
  createPlan: (data) => {
    return api.post("/plans/", data);
  },

  // Update existing plan
  updatePlan: (planId, data) => {
    return api.put(`/plans/${planId}`, data);
  },

  // Delete (soft delete/deactivate) plan
  deletePlan: (planId) => {
    return api.delete(`/plans/${planId}`);
  },
};
