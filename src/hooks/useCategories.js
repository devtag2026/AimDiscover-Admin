import { useQuery, useMutation } from "@tanstack/react-query";
import { CategoryService } from "@/services/categoryService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";

//  Create Category
export function useCreateCategory() {
  return useMutation({
    mutationFn: CategoryService.create,
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Category created successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to create category.");
      console.error("Create category failed:", message);
    },
  });
}

//  Update Category
export function useUpdateCategory() {
  return useMutation({
    mutationFn: ({ id, data }) => CategoryService.update(id, data),
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Category updated successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to update category.");
      console.error("Update category failed:", message);
    },
  });
}

//  Delete Category
export function useDeleteCategory() {
  return useMutation({
    mutationFn: (id) => CategoryService.delete(id),
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Category deleted successfully!");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to delete category.");
      console.error("Delete category failed:", message);
    },
  });
}

//  Get All Categories
export function useGetCategories({ page = 1, search = "" } = {}) {
  return useQuery({
    queryKey: ["categories", page, search],
    queryFn: async () => {
      const response = await CategoryService.getAll({ page, search });
      const { data } = handleResponse(response);     
      return data;
    },
    keepPreviousData: true,
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to fetch categories.");
      console.error("Get categories failed:", message);
    },
  });
}

//  Get Category by ID
export function useGetCategoryById(id) {
  return useQuery({
    queryKey: ["category", id],
    queryFn: async () => {
      const response = await CategoryService.getById(id);
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!id,
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to fetch category details.");
      console.error("Get category by ID failed:", message);
    },
  });
}
