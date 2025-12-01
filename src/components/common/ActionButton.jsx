"use client";

import { Loader2 } from "lucide-react";

const variantStyles = {
  danger: "text-red-400 hover:text-red-300 hover:bg-red-500/10",
  warning: "text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10",
  primary: "text-[#6ee7b7] hover:text-[#6ee7b7]/80 hover:bg-[#6ee7b7]/10",
  secondary: "text-[#9cb3a3] hover:text-[#d1f4e0] hover:bg-[#1a2420]",
  success: "text-green-400 hover:text-green-300 hover:bg-green-500/10",
  info: "text-blue-400 hover:text-blue-300 hover:bg-blue-500/10",
};

export default function ActionButton({
  icon: Icon,
  onClick,
  isLoading = false,
  disabled = false,
  variant = "secondary",
  title,
  className = "",
  size = "md",
}) {
  const sizeClasses = {
    sm: "p-1.5 w-3.5 h-3.5",
    md: "p-2 w-4 h-4",
    lg: "p-2.5 w-5 h-5",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      title={title}
      className={`${variantStyles[variant]} rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {isLoading ? (
        <Loader2 className={`${sizeClasses[size].split(" ")[1]} ${sizeClasses[size].split(" ")[2]} animate-spin`} />
      ) : (
        <Icon className={`${sizeClasses[size].split(" ")[1]} ${sizeClasses[size].split(" ")[2]}`} />
      )}
    </button>
  );
}