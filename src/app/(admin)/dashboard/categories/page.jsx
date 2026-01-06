"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/authStore";
import {
  useGetCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/hooks/useCategories";

import CategoryModal from "@/components/Categories/CategoryModal"; 
import CategoryTable from "@/components/Categories/CategTable";
import { BrutalistButton } from "@/components/common/BrutalistButton";

export default function CategoriesPage() {
  const { register, handleSubmit, reset } = useForm();

  // Local states
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data, isLoading, refetch } = useGetCategories({ page, search });
  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();
  const updateCategory = useUpdateCategory();

  const categories = data?.categories || [];
  const pagination = data?.pagination || { totalPages: 1, currentPage: 1 };

 

  const handleModalSubmit = async (formData) => {
    try {
      setIsSubmitting(true);

      if (editingCategory) {
        await updateCategory.mutateAsync({
          id: editingCategory.id,
          data: formData,
        });
        toast.success("Category updated successfully!");
      } else {
        await createCategory.mutateAsync(formData);
        toast.success("Category created successfully!");
      }

      setIsModalOpen(false);
      setEditingCategory(null);
      refetch();
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error("Failed to save category.");
    } finally {
      setIsSubmitting(false);
    }
  };

  
  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };


  const handleDelete = async (category) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the category "${category.name}"?`
    );
    if (!confirmDelete) return;

    try {
      setDeletingId(category.id);
      await deleteCategory.mutateAsync(category.id);
      toast.success("Category deleted successfully!");
      refetch();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Failed to delete category.");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      refetch();
    }, 400);
    return () => clearTimeout(delay);
  }, [search, page]);


  const handleCreateNew = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  return (
    <div className=" p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] shadow-[0_0_15px_-4px_rgba(0,0,0,0.4)] p-6">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-[#6ee7b7] tracking-tight">
                Categories
              </h1>
              <p className="text-sm text-[#6b8877] mt-1">
                Manage all content categories
              </p>
            </div>
          <div className="flex items-center justify-center gap-6">
            <BrutalistButton
            className="w-14"
            onClick={handleCreateNew}
            icon={Plus}
            iconPosition="left"
            >
              Create New Categories
            </BrutalistButton>

                  <input
          type="text"
          placeholder="Search categories..."
          autoComplete="off"
          className="border border-[#1a2420] bg-[#0f1512] text-[#d1f4e0] placeholder-[#6b8877] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#6ee7b7] transition-all duration-200"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
        />
            </div>
          </div>

          {/* Category Table */}
          <CategoryTable
            categories={categories}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </div>
      </div>

      {/* Create/Edit Modal */}
      <CategoryModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        plan={editingCategory} 
        onSubmit={handleModalSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
