"use client";

import { AlertTriangle, X, Loader2, Info, CheckCircle2 } from "lucide-react";

const variantStyles = {
  danger: {
    icon: AlertTriangle,
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
    confirmButton: "bg-red-500 hover:bg-red-600",
  },
  warning: {
    icon: AlertTriangle,
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-400",
    confirmButton: "bg-yellow-500 hover:bg-yellow-600",
  },
  info: {
    icon: Info,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    confirmButton: "bg-blue-500 hover:bg-blue-600",
  },
  success: {
    icon: CheckCircle2,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
    confirmButton: "bg-green-500 hover:bg-green-600",
  },
};

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  loadingText = "Processing...",
  variant = "danger",
  highlightText,
}) {
  if (!isOpen) return null;

  const styles = variantStyles[variant];
  const Icon = styles.icon;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative bg-[#0a0e0d] border border-[#1a2420] rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          disabled={isLoading}
          className="absolute top-4 right-4 text-[#6b8877] hover:text-[#d1f4e0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div
          className={`flex items-center justify-center w-12 h-12 ${styles.iconBg} rounded-full mb-4`}
        >
          <Icon className={`w-6 h-6 ${styles.iconColor}`} />
        </div>

        {/* Content */}
        <h2 className="text-xl font-semibold text-[#d1f4e0] mb-2 pr-8">
          {title}
        </h2>
        <p className="text-[#6b8877] text-sm mb-6">
          {description}{" "}
          {highlightText && (
            <span className="font-medium text-[#d1f4e0]">{highlightText}</span>
          )}
        </p>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-medium text-[#d1f4e0] bg-[#0f1512] border border-[#1a2420] rounded-lg hover:bg-[#1a2420] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`px-4 py-2 text-sm font-medium text-white ${styles.confirmButton} rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[100px] justify-center`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {loadingText}
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </div>
  );
}