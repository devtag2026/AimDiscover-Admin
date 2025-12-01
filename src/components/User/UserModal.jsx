"use client";

import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

export default function UserModal({ isOpen, onClose, user, onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    user_type: "user",
    google_id: "",
    picture: "",
    stripe_customer_id: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "",
        user_type: user.user_type || "user",
        google_id: user.google_id || "",
        picture: user.picture || "",
        stripe_customer_id: user.stripe_customer_id || "",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        user_type: "user",
        google_id: "",
        picture: "",
        stripe_customer_id: "",
      });
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Name and Email are required");
      return;
    }
    onSubmit(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0a0e0d] border border-[#1a2420] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[#1a2420]">
          <h2 className="text-xl font-semibold text-[#6ee7b7]">
            {user ? "Edit User" : "Create New User"}
          </h2>
          <button
            onClick={onClose}
            className="text-[#9cb3a3] hover:text-[#6ee7b7] transition-colors"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Name and Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                placeholder="Full Name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                placeholder="Email Address"
              />
            </div>
          </div>

          {/* Password */}
          {!user && (
            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
                placeholder="Password"
              />
            </div>
          )}

          {/* User Type, Google ID, Picture, Stripe */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">User Type</label>
              <select
                name="user_type"
                value={formData.user_type}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Google ID</label>
              <input
                type="text"
                name="google_id"
                value={formData.google_id}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Picture URL</label>
              <input
                type="text"
                name="picture"
                value={formData.picture}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#9cb3a3] mb-1">Stripe Customer ID</label>
              <input
                type="text"
                name="stripe_customer_id"
                value={formData.stripe_customer_id}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#0f1512] border border-[#1a2420] rounded-lg px-3 py-2 text-[#d1f4e0] focus:outline-none focus:border-[#6ee7b7] transition-colors disabled:opacity-50"
              />
            </div>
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
                  {user ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>{user ? "Update User" : "Create User"}</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}