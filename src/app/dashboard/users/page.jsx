"use client";

import { useState, useEffect } from "react";
import { useGetUsers } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import UsersTable from "@/components/User/UserTable";
import { BrutalistButton } from "@/components/common/BrutalistButton";
import { Plus } from "lucide-react";
import UserModal from "@/components/User/UserModal";
import Loader from "@/components/common/Loader/Loader";
export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editingPlan,setEditingPlan] = useState(false)
  const [isModalOpen,setIsModalOpen] = useState(false)
  const [isSubmitting,setIsSubmitting]=useState(false)
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  const { data, isLoading, refetch } = useGetUsers({
    page,
    search: debouncedSearch,
    enabled: mounted,
  });

  const users = data?.data?.users || [];
  const pagination = data?.data?.pagination || {};

  const handleModalSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      
      if (editingPlan) {
        // Update existing plan
        await PlanService.updatePlan(editingPlan.id, formData);
        toast.success("Plan updated successfully");
      } else {
        // Create new plan
        await PlanService.createPlan(formData);
        toast.success("Plan created successfully");
      }
      setIsModalOpen(false);
      setEditingPlan(null);
      fetchPlans();
    } catch (error) {
      console.error("Error saving plan:", error);
      toast.error(
        error.response?.data?.message || 
        (editingPlan ? "Failed to update plan" : "Failed to create plan")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle edit button click
  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };

  // Handle delete button click
  const handleDelete = async (plan) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to deactivate the plan "${plan.name}"?`
    );
    
    if (!confirmDelete) return;

    try {
      setDeletingId(plan.id);
      await PlanService.deletePlan(plan.id);
      toast.success("Plan deactivated successfully");
      
      // Refresh plans list
      fetchPlans();
    } catch (error) {
      console.error("Error deleting plan:", error);
      toast.error(
        error.response?.data?.message || "Failed to deactivate plan"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Handle create new plan button
  const handleCreateNew = () => {
    setEditingPlan(null);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingPlan(null);
  };


  if (!mounted) {
    return (
      <Loader text={"Loading..."} />
    );
  }

  return (
    <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] shadow-[0_0_15px_-4px_rgba(0,0,0,0.4)] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#6ee7b7] tracking-tight">
            Users
          </h1>
          <p className="text-sm text-[#6b8877] mt-1">
            Manage and view all registered users
          </p>
        </div>

        <div className="flex items-center justify-center gap-5">
          <BrutalistButton icon={Plus} iconPosition="left">
            Create User
          </BrutalistButton>

          <input
            type="text"
            placeholder="Search users..."
            autoComplete="off"
            className="border border-[#1a2420] bg-[#0f1512] text-[#d1f4e0] placeholder-[#6b8877] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#6ee7b7] transition-all duration-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
          />
        </div>
      </div>

      <UsersTable users={users} isLoading={isLoading} onUserDeleted={refetch} />

      <UserModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        plan={editingPlan}
        onSubmit={handleModalSubmit}
        isSubmitting={isSubmitting}
      />

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-between items-center mt-6 text-sm">
          <span className="text-[#6b8877]">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={!pagination.hasPrevPage}
              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                pagination.hasPrevPage
                  ? "bg-[#0f1512] text-[#6ee7b7] border-[#1a2420] hover:bg-[#6ee7b7]/10"
                  : "bg-[#0f1512]/50 text-[#6b8877] border-[#1a2420] cursor-not-allowed"
              }`}
            >
              Prev
            </button>

            <button
              onClick={() =>
                setPage((p) =>
                  pagination.hasNextPage ? p + 1 : pagination.totalPages
                )
              }
              disabled={!pagination.hasNextPage}
              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                pagination.hasNextPage
                  ? "bg-[#0f1512] text-[#6ee7b7] border-[#1a2420] hover:bg-[#6ee7b7]/10"
                  : "bg-[#0f1512]/50 text-[#6b8877] border-[#1a2420] cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
