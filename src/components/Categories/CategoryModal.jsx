"use client";

import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

export default function CategoryModal({
  isOpen,
  onClose,
  category,
  onSubmit,
  isSubmitting,
}) {
  const [formData, setFormData] = useState({
    name: "",
    ai_prompt: "",
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || "",
        ai_prompt: category.ai_prompt || "",
      });
    } else {
      setFormData({
        name: "",
        ai_prompt: "",
      });
    }
  }, [category, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Category name is required");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0a0e0d] border border-[#1a2420] rounded-xl w-full max-w-lg">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#1a2420]">
          <h2 className="text-xl font-semibold text-[#6ee7b7]">
            {category ? "Edit Category" : "Create Category"}
          </h2>

          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-[#9cb3a3] hover:text-[#6ee7b7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form className="p-6 space-y-4" onSubmit={handleSubmit}>
          
          {/* Name */}
          <div>
            <label className="block text-sm text-[#9cb3a3] mb-1">Category Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              disabled={isSubmitting}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                disabled:opacity-50"
              placeholder="e.g., Social Media, E-commerce"
            />
          </div>

          {/* AI Prompt */}
          <div>
            <label className="block text-sm text-[#9cb3a3] mb-1">
              AI Prompt *
            </label>
            <textarea
              rows={3}
              required
              disabled={isSubmitting}
              value={formData.ai_prompt}
              onChange={(e) =>
                setFormData({ ...formData, ai_prompt: e.target.value })
              }
              className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                disabled:opacity-50"
              placeholder="Write the AI prompt that will be used for this category..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 bg-[#1a2420] text-[#9cb3a3] px-4 py-2 
                rounded-lg hover:bg-[#243028] transition-colors font-medium disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-[#6ee7b7] text-[#0a0e0d] px-4 py-2 rounded-lg 
                hover:bg-[#5cd6a5] transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {category ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>{category ? "Update Category" : "Create Category"}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
