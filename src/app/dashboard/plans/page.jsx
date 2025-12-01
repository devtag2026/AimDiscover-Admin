
"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import PlanModal from "@/components/Plan/PlanModal";
import PlansTable from "@/components/Plan/PlanTable";
import { PlanService } from "@/services/planService";
import toast from "react-hot-toast"
import { BrutalistButton } from "@/components/common/BrutalistButton";
import UserModal from "@/components/User/UserModal";

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch plans on component mount
  const fetchPlans = async () => {
    try {
      setIsLoading(true);
      const response = await PlanService.getPlans();
      setPlans(response.data || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
      toast.error("Failed to fetch plans");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // Handle create/update submission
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
      
      // Close modal and reset state
      setIsModalOpen(false);
      setEditingPlan(null);
      
      // Refresh plans list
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

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] shadow-[0_0_15px_-4px_rgba(0,0,0,0.4)] p-6">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-[#6ee7b7] tracking-tight">
                Plans
              </h1>
              <p className="text-sm text-[#6b8877] mt-1">
                Manage subscription plans and pricing
              </p>
            </div>
       <div className="flex items-center justify-center gap-6">
            <BrutalistButton
            icon={Plus}
            iconPosition="left"
            onClick={handleCreateNew}
            >
            Create Plans
            </BrutalistButton>

       
            </div>
          </div>

          {/* Plans Table */}
          <PlansTable
            plans={plans}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </div>
      </div>

      {/* Create/Edit Modal */}
      <PlanModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        plan={editingPlan}
        onSubmit={handleModalSubmit}
        isSubmitting={isSubmitting}
      />


    </div>
  );
}