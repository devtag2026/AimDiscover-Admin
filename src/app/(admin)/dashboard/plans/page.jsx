"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useGetPlans } from "@/hooks/usePlans";
import PlanModal from "@/components/Plan/PlanModal";
import PlansTable from "@/components/Plan/PlanTable";
import { BrutalistButton } from "@/components/common/BrutalistButton";
import { PlanService } from "@/services/planService";


export default function PlansPage() {

  const [status, setStatus] = useState("active"); 
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const queryClient = useQueryClient();

  const {
    data : plans, 
    isLoading,
    isError,
  } = useGetPlans({
    page,
    search,
    status,
  });
  
  console.log(plans,"i think that we are finally plans");
  const handleModalSubmit = async (formData) => {
    try {
      setIsSubmitting(true);

      if (editingPlan) {
        await PlanService.updatePlan(editingPlan.id, formData);
        toast.success("Plan updated successfully");
      } else {
        await PlanService.createPlan(formData);
        toast.success("Plan created successfully");
      }

      setIsModalOpen(false);
      setEditingPlan(null);
  queryClient.invalidateQueries({
  queryKey: ["plans"],
  exact: false,


});
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          (editingPlan ? "Failed to update plan" : "Failed to create plan")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 🔹 Edit
  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };


  const handleDelete = async (plan) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to deactivate "${plan.name}"?`
    );
    if (!confirmDelete) return;

    try {
      setDeletingId(plan.id);
      await PlanService.deletePlan(plan.id);
      toast.success("Plan deactivated successfully");

      queryClient.invalidateQueries({ queryKey: ["plans"] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to deactivate plan");
    } finally {
      setDeletingId(null);
    }
  };

  // 🔹 Open create modal
  const handleCreateNew = () => {
    setEditingPlan(null);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] p-6">

          <div className="flex items-center gap-7 justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-[#6ee7b7]">
                Plans
              </h1>
              <p className="text-sm text-[#6b8877] mt-1">
                Manage subscription plans and pricing
              </p>
            </div>


              <div className="flex items-center justify-center gap-6">
            {/* Search */}
            <input
              type="text"
              placeholder="Search plans..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="bg-[#0f1513] border border-[#1a2420] rounded-md px-3 py-2 text-sm text-white w-64"
            />

            {/* Status Dropdown */}
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="bg-[#0f1513] border border-[#1a2420] rounded-md px-3 py-2 text-sm text-white"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="all">All</option>
            </select>
            
             <BrutalistButton
            className="w-14"
              icon={Plus}
              iconPosition="left"
              onClick={handleCreateNew}
            
            >
              Create Plan
            </BrutalistButton>
          </div>


           
          </div>

        {isError && (
  <p className="text-red-500 text-sm">
    Failed to load plans. Please try again.
  </p>
)}

          {/* 🔹 Table */}
          <PlansTable
            plans={plans}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </div>
      </div>

      {/* 🔹 Modal */}
      <PlanModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPlan(null);
        }}
        plan={editingPlan}
        onSubmit={handleModalSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
