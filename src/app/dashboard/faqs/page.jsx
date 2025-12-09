"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { BrutalistButton } from "@/components/common/BrutalistButton";
import { useCreateFaqs, useDeleteFaqs, useEditFaqs, useGetFaqs } from "@/hooks/useFaqs";
import FAQModal from "@/components/Faqs/FaqModal";
import FAQTable from "@/components/Faqs/FaqTable";

export default function FaqPage() {
  const { register, handleSubmit, reset } = useForm();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data, isLoading, refetch } = useGetFaqs();
  const createFaq = useCreateFaqs();
  const updateFaq = useEditFaqs();
  const deleteFaq = useDeleteFaqs();
console.log(data)
  const faqs = data?.data?.data || [];
  console.log(faqs)

      


  const handleModalSubmit = async (formData) => {
    try {
      setIsSubmitting(true);

      if (editingFaq) {
        await updateFaq.mutateAsync({
          id: editingFaq.id,
          data: formData,
        });
        toast.success("FAQ updated successfully!");
      } else {
        await createFaq.mutateAsync(formData);
        toast.success("FAQ created successfully!");
      }

      setIsModalOpen(false);
      setEditingFaq(null);
     await  refetch();
    } catch (error) {
      console.error("Error saving FAQ:", error);
      toast.error("Failed to save FAQ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (faq) => {
    setEditingFaq(faq);
    setIsModalOpen(true);
  };

  const handleDelete = async (faq) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the FAQ "${faq.question}"?`
    );
    if (!confirmDelete) return;

    try {
      setDeletingId(faq.id);
      await deleteFaq.mutateAsync(faq.id);
      toast.success("FAQ deleted successfully!");
     await refetch();
    } catch (error) {
      console.error("Error deleting FAQ:", error);
      toast.error("Failed to delete FAQ.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (faq) => {
    try {
      await updateFaq.mutateAsync({
        id: faq.id,
        data: {
          ...faq,
          isActive: !faq.isActive,
        },
      });
      toast.success(`FAQ ${!faq.isActive ? "activated" : "deactivated"} successfully!`);
      refetch();
    } catch (error) {
      console.error("Error toggling FAQ status:", error);
      toast.error("Failed to update FAQ status.");
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      refetch();
    }, 400);
    return () => clearTimeout(delay);
  }, [search]);

  const handleCreateNew = () => {
    setEditingFaq(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingFaq(null);
  };

  return (
    <div className=" p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] shadow-[0_0_15px_-4px_rgba(0,0,0,0.4)] p-6">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-[#6ee7b7] tracking-tight">
                FAQs
              </h1>
              <p className="text-sm text-[#6b8877] mt-1">
                Manage all the frequently asked questions
              </p>
            </div>
            <div className="flex items-center justify-center gap-6">
              <BrutalistButton
                className="w-14"
                onClick={handleCreateNew}
                icon={Plus}
                iconPosition="left"
              >
                Create New FAQ
              </BrutalistButton>

              <input
                type="text"
                placeholder="Search FAQs..."
                autoComplete="off"
                className="border border-[#1a2420] bg-[#0f1512] text-[#d1f4e0] placeholder-[#6b8877] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#6ee7b7] transition-all duration-200"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
              />
            </div>
          </div>

          <FAQTable
            faqs={faqs}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleActive={handleToggleActive}
            deletingId={deletingId}
          />
        </div>
      </div>

      <FAQModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        faq={editingFaq}
        onSubmit={handleModalSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}