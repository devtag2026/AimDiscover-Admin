import { useQuery, useMutation } from "@tanstack/react-query";
import { PlanService } from "@/services/planService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";



export function useGetPlans({
  page = 1,
  search = "",
  status = "active",
} = {}) {
  return useQuery({
    queryKey: ["plans", page, search, status],
   queryFn: async () => {
  console.log("🚀 Fetching plans...", { page, search, status });

  const response = await PlanService.getPlans({
    page,
    search,
    status,
  });

  console.log("✅ Raw response:", response);

  const { data } = handleResponse(response);

  console.log("📦 Parsed data:", data);

  return data;
},
    keepPreviousData: true,
  });
}


export function useCreatePlans() {
  return useMutation({
    mutationFn: PlanService.createPlan,
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Plan created successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to create plan.");
      console.error("Create Plan failed:", message);
    },
  });
}

export function useUpdatePlan() {
  return useMutation({
    mutationFn: ({ id, data }) => PlanService.getPlanById(id, data),
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Plan updated successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to update Plan.");
      console.error("Update Plan failed:", message);
    },
  });
}

export function useDeletePlan() {
  return useMutation({
    mutationFn: (id) => PlanService.deletePlan(id),
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Plan deleted successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to delete Plan.");
      console.error("Delete Plan failed:", message);
    },
  });
}

export function useGetPlanById(id) {
  return useQuery({
    queryKey: ["plan", id],
    queryFn: async () => {
      const response = await PlanService.getPlanById(id);
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!id,
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to fetch Plan details.");
      console.error("Get Plan by ID failed:", message);
    },
  });
}