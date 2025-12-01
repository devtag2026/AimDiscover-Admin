import React from 'react';
import { Loader2 } from 'lucide-react';

export const BrutalistButton = ({ 
  children, 
  loading = false, 
  disabled = false,
  loadingText = "Loading...",
  icon: Icon,
  iconPosition = "right",
  onClick,
  type = "button",
  className = "",
  ...props 
}) => {
  const isDisabled = disabled || loading;
  
  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`relative w-full group ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      {/* Shadow layer */}
      <div className={`
        absolute inset-0 rounded-lg border-3 border-[#0a0e0d]
        transform translate-x-1 translate-y-1
        transition-transform duration-500
        
        ${isDisabled 
          ? 'bg-[#2a3d35]' 
          : 'bg-[#5cd6a5] group-hover:translate-x-1.5 group-hover:translate-y-3'
        }
      `} />
      
      {/* Main button */}
      <div className={`
        relative border-3 border-[#0a0e0d] rounded-lg
        px-6 py-3 font-bold
        transition-all duration-500
        hover:animate-pulse
        flex items-center justify-center gap-2
        
        ${isDisabled 
          ? 'bg-[#34544a] text-[#6b8877]' 
          : 'bg-[#6ee7b7] text-[#0a0e0d] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
        }
      `}>
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{loadingText}</span>
          </>
        ) : (
          <>
            {Icon && iconPosition === "left" && <Icon className="w-5 h-5" />}
            <span>{children}</span>
            {Icon && iconPosition === "right" && <Icon className="w-5 h-5" />}
          </>
        )}
      </div>
    </button>
  );
};