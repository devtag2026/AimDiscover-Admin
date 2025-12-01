"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, AlertCircle } from "lucide-react";
import { BrutalistButton } from "@/components/common/BrutalistButton";
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const { mutate, isPending } = useLogin();

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0a0e0d] px-4 py-8">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, #6ee7b7 1px, transparent 0)`,
        backgroundSize: '32px 32px'
      }}></div>

      <div className="w-full max-w-md relative">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[2.5rem] font-light text-[#d1f4e0] mb-2 tracking-tight">
            Welcome back
          </h1>
          <p className="text-[#6b8877] text-[15px]">
            Sign in to your account
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#0f1512] rounded-2xl border border-[#1a2420] p-8 shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-[13px] text-[#9cb3a3] mb-2 font-medium uppercase tracking-wider">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-[14px] text-[#4a5d52] w-[18px] h-[18px]" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email format",
                    },
                  })}
                  className={`w-full bg-[#0a0e0d] border ${
                    errors.email ? "border-[#ef4444]" : "border-[#1a2420]"
                  } text-[#d1f4e0] placeholder-[#4a5d52] pl-11 pr-4 py-3 rounded-lg focus:outline-none focus:border-[#6ee7b7] transition-colors duration-200`}
                />
              </div>
              {errors.email && (
                <p className="text-[#ef4444] text-[13px] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-[13px] text-[#9cb3a3] mb-2 font-medium uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-[14px] text-[#4a5d52] w-[18px] h-[18px]" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password", {
                    required: "Password is required",
                  })}
                  className={`w-full bg-[#0a0e0d] border ${
                    errors.password ? "border-[#ef4444]" : "border-[#1a2420]"
                  } text-[#d1f4e0] placeholder-[#4a5d52] pl-11 pr-11 py-3 rounded-lg focus:outline-none focus:border-[#6ee7b7] transition-colors duration-200`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-[14px] text-[#4a5d52] hover:text-[#6ee7b7] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[#ef4444] text-[13px] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#1a2420] bg-[#0a0e0d] text-[#6ee7b7] focus:ring-[#6ee7b7] focus:ring-offset-0"
                />
                <span className="text-[14px] text-[#9cb3a3] group-hover:text-[#6ee7b7] transition-colors">
                  Remember me
                </span>
              </label>
              <a
                href="/forgot-password"
                className="text-[14px] text-[#6ee7b7] hover:text-[#a7f3d0] transition-colors"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
       
                 <BrutalistButton
                          type="submit"
                          loading={isPending}
                          loadingText="Logging in..."
                          icon={ArrowRight}
                        >
                          Log In
                        </BrutalistButton>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-[14px] text-[#6b8877]">
            Don't have an account?{" "}
            <a href="/signup" className="text-[#6ee7b7] hover:text-[#a7f3d0] transition-colors font-medium">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}