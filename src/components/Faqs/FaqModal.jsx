"use client";

import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

export default function FAQModal({
  isOpen,
  onClose,
  faq,
  onSubmit,
  isSubmitting,
}) {
  const [formData, setFormData] = useState({
    category: "",
    question: "",
    answer: "",
    sortOrder: 0,
    isActive: true,
  });

  useEffect(() => {
    if (faq) {
      setFormData({
        category: faq.category || "",
        question: faq.question || "",
        answer: faq.answer || "",
        sortOrder: faq.sortOrder || 0,
        isActive: faq.isActive !== undefined ? faq.isActive : true,
      });
    } else {
      setFormData({
        category: "",
        question: "",
        answer: "",
        sortOrder: 0,
        isActive: true,
      });
    }
  }, [faq, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.category.trim() || !formData.question.trim() || !formData.answer.trim()) {
      alert("All fields are required");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0a0e0d] border border-[#1a2420] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#1a2420] sticky top-0 bg-[#0a0e0d] z-10">
          <h2 className="text-xl font-semibold text-[#6ee7b7]">
            {faq ? "Edit FAQ" : "Create FAQ"}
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
          
          {/* Category */}
          <div>
            <label className="block text-sm text-[#9cb3a3] mb-1">Category *</label>
            <input
              type="text"
              required
              value={formData.category}
              disabled={isSubmitting}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                disabled:opacity-50"
              placeholder="e.g., General, Billing, Technical"
            />
          </div>

          {/* Question */}
          <div>
            <label className="block text-sm text-[#9cb3a3] mb-1">Question *</label>
            <textarea
              rows={2}
              required
              disabled={isSubmitting}
              value={formData.question}
              onChange={(e) =>
                setFormData({ ...formData, question: e.target.value })
              }
              className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                disabled:opacity-50"
              placeholder="Enter the frequently asked question..."
            />
          </div>

          {/* Answer */}
          <div>
            <label className="block text-sm text-[#9cb3a3] mb-1">Answer *</label>
            <textarea
              rows={5}
              required
              disabled={isSubmitting}
              value={formData.answer}
              onChange={(e) =>
                setFormData({ ...formData, answer: e.target.value })
              }
              className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                disabled:opacity-50"
              placeholder="Enter the detailed answer..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Sort Order */}
            <div>
              <label className="block text-sm text-[#9cb3a3] mb-1">Sort Order</label>
              <input
                type="number"
                min="0"
                value={formData.sortOrder}
                disabled={isSubmitting}
                onChange={(e) =>
                  setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })
                }
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2
                  text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7]
                  disabled:opacity-50"
                placeholder="0"
              />
            </div>

            {/* Active Status */}
            <div>
              <label className="block text-sm text-[#9cb3a3] mb-1">Status</label>
              <div className="flex items-center h-10">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    disabled={isSubmitting}
                    onChange={(e) =>
                      setFormData({ ...formData, isActive: e.target.checked })
                    }
                    className="sr-only"
                  />
                  <div
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      formData.isActive ? "bg-[#6ee7b7]" : "bg-[#1a2420]"
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                        formData.isActive ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </div>
                  <span className="ml-3 text-sm text-[#d1f4e0]">
                    {formData.isActive ? "Active" : "Inactive"}
                  </span>
                </label>
              </div>
            </div>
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
                  {faq ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>{faq ? "Update FAQ" : "Create FAQ"}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}