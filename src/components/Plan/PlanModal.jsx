"use client";

import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

export default function PlanModal({ isOpen, onClose, plan, onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    currency: "GBP",
    billing_period: "monthly",
    features: [],
    sort_order: 0,
    is_trial: false,
    is_popular: false,
  });
  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    if (plan) {
      setFormData({
        name: plan.name || "",
        description: plan.description || "",
        price: plan.price || 0,
        currency: plan.currency || "GBP",
        billing_period: plan.billing_period || "monthly",
        features: plan.features || [],
        sort_order: plan.sort_order || 0,
        is_trial: plan.is_trial || false,
        is_popular: plan.is_popular || false,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        price: 0,
        currency: "GBP",
        billing_period: "monthly",
        features: [],
        sort_order: 0,
        is_trial: false,
        is_popular: false,
      });
    }
    setFeatureInput("");
  }, [plan, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Plan name is required");
      return;
    }
    onSubmit(formData);
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, featureInput.trim()],
      });
      setFeatureInput("");
    }
  };

  const removeFeature = (index) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addFeature();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0a0e0d] border border-[#1a2420] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[#1a2420]">
          <h2 className="text-xl font-semibold text-[#6ee7b7]">
            {plan ? "Edit Plan" : "Create New Plan"}
          </h2>
          <button
            onClick={onClose}
            className="text-[#9cb3a3] hover:text-[#6ee7b7] transition-colors"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {/* Name and Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                  Plan Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  disabled={isSubmitting}
                  className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                  placeholder="e.g., Premium Plan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                  Price (in pence/cents) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: parseInt(e.target.value) || 0 })
                  }
                  disabled={isSubmitting}
                  className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                  placeholder="999"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows="3"
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                placeholder="Describe what this plan offers..."
              />
            </div>

            {/* Currency, Billing Period, Sort Order */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                  Currency
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) =>
                    setFormData({ ...formData, currency: e.target.value })
                  }
                  disabled={isSubmitting}
                  className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                >
                  <option value="GBP">GBP (£)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                  Billing Period
                </label>
                <select
                  value={formData.billing_period}
                  onChange={(e) =>
                    setFormData({ ...formData, billing_period: e.target.value })
                  }
                  disabled={isSubmitting}
                  className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                  <option value="one_time">One Time</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sort_order: parseInt(e.target.value) || 0,
                    })
                  }
                  disabled={isSubmitting}
                  className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">
                Features
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Add a feature..."
                  disabled={isSubmitting}
                  className="flex-1 bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  disabled={isSubmitting}
                  className="bg-[#6ee7b7] text-[#0a0e0d] px-4 py-2 rounded-lg hover:bg-[#5cd6a5] transition-colors font-medium disabled:opacity-50"
                >
                  Add
                </button>
              </div>
              
              {formData.features.length > 0 && (
                <div className="space-y-2">
                  {formData.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2"
                    >
                      <span className="text-[#d1f4e0] text-sm">{feature}</span>
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        disabled={isSubmitting}
                        className="text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkboxes */}
            <div className="flex gap-6">
           

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_trial}
                  onChange={(e) =>
                    setFormData({ ...formData, is_trial: e.target.checked })
                  }
                  disabled={isSubmitting}
                  className="w-4 h-4 rounded border-[#1a2420] bg-[#0f1512] text-[#6ee7b7] focus:ring-[#6ee7b7] cursor-pointer"
                />
                <span className="text-sm text-[#9cb3a3]">Trial Plan</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_popular}
                  onChange={(e) =>
                    setFormData({ ...formData, is_popular: e.target.checked })
                  }
                  disabled={isSubmitting}
                  className="w-4 h-4 rounded border-[#1a2420] bg-[#0f1512] text-[#6ee7b7] focus:ring-[#6ee7b7] cursor-pointer"
                />
                <span className="text-sm text-[#9cb3a3]">Popular</span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="flex-1 bg-[#1a2420] text-[#9cb3a3] px-4 py-2 rounded-lg hover:bg-[#243028] transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-[#6ee7b7] text-[#0a0e0d] px-4 py-2 rounded-lg hover:bg-[#5cd6a5] transition-colors font-medium disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {plan ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>{plan ? "Update Plan" : "Create Plan"}</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
