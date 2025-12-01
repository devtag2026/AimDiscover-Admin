"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useDeleteUser } from "@/hooks/useAuth";
import ConfirmationModal from "../common/ConfirmModal";
import ActionButton from "@/components/common/ActionButton";
import { dashboardService } from "@/services/dashboardService";


export default function DeleteUserButton({ userId, userName,onSuccess }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const deleteUser = useDeleteUser();

const handleDelete = () => {
    deleteUser.mutate(userId, {
      onSuccess: () => {
        console.log("✅ Delete successful, closing modal and refreshing...");
        setIsModalOpen(false);
        if (onSuccess) {
          onSuccess();
        }
      },
    });
  };

 return (
    <>
      <ActionButton
        icon={Trash2}
        onClick={() => setIsModalOpen(true)}
        isLoading={deleteUser.isPending}
        disabled={deleteUser.isPending}
        variant="danger"
        title="Delete user"
      />

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete User"
        description="Are you sure you want to delete"
        highlightText={userName}
        confirmText="Delete User"
        cancelText="Cancel"
        isLoading={deleteUser.isPending}
        loadingText="Deleting..."
        variant="danger"
      />
    </>
  );
}