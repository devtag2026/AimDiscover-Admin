import api from "@/lib/api";

export const CategoryService = {

  create: (data) => api.post("/categories", data),
  getAll: ({ page = 1, limit = 10, search = "" } = {}) => {
    const params = new URLSearchParams();
    params.append("page", page);
    params.append("limit", limit);
    if (search) params.append("search", search);
    return api.get(`/categories?${params.toString()}`);
  },
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
  getById: (id) => api.get(`/categories/${id}`),
};
