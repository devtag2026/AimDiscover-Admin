import api from "@/lib/api";

export const PlanService = {
getPlans({ page, search, status }) {
  return api.get("/plans", {
    params: {
      page,
      search,
      status,
    },
  });
},


  getPlanById: (planId) => {
    return api.get(`/plans/${planId}`);
  },

  createPlan: (data) => {
    return api.post("/plans/", data);
  },

  updatePlan: (planId, data) => {
    return api.put(`/plans/${planId}`, data);
  },

  deletePlan: (planId) => {
    return api.delete(`/plans/${planId}`);
  },
};
