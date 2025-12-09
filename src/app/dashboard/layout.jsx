"use client";

import { useAuth } from "@/lib/authContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, FolderOpen, Package, Settings, LogOut, Loader2 } from "lucide-react";
import Loader from "@/components/common/Loader/Loader";
import DigitalClock from "@/components/common/AnalogClock";
import { useAuthStore } from "@/store/authStore";
export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

 ;

const user = useAuthStore(state => state.user)
const loading = useAuthStore(state => state.isLoading)
const logout = useAuthStore(state=>state.logout)
 console.log("user data", user,loading)
  if (loading) {
    return (
      <Loader text="Loading your dashboard..." />
    );
  }

  if (!user) return null;

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/dashboard/users", icon: Users },
    { name: "Categories", href: "/dashboard/categories", icon: FolderOpen },
    { name: "FAQ", href: "/dashboard/faqs", icon: Package },
    { name: "Plans", href: "/dashboard/plans", icon: Settings },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#0a0e0d]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f1512] border-r border-[#1a2420] flex flex-col">
        {/* Logo/Brand (Improved Typography) */}
        <div className="p-6 border-b border-[#1a2420]">
          <h2 className="text-2xl font-bold text-[#6ee7b7] tracking-wider">
            ADMIN
          </h2>
          <p className="text-xs text-[#6b8877] mt-0.5 uppercase tracking-widest">
            Management Console
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-[#6ee7b7]/10 text-[#6ee7b7]"
                    : "text-[#9cb3a3] hover:bg-[#1a2420] hover:text-[#d1f4e0]"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                {/* Navigation items use standard text-sm */}
                <span className="text-sm font-medium">{item.name}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6ee7b7]"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Profile & Logout (Improved Typography) */}
        <div className="p-4 border-t border-[#1a2420]">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-3 rounded-lg bg-[#1a2420]/50">
            <div className="w-9 h-9 rounded-full bg-[#6ee7b7] flex items-center justify-center text-[#0a0e0d] font-semibold text-sm">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
            <div className="flex-1 min-w-0">
              {/* User Name is now text-sm font-semibold */}
              <p className="text-sm font-semibold text-[#d1f4e0] truncate">{user?.name}</p>
              {/* Email is now standard text-xs */}
              <p className="text-xs font-semibold text-[#6ee7b7] truncate">{user?.email}</p>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="w-full bg-[#ef4444]/10 hover:bg-[#ef4444]/20 border border-[#ef4444]/20 hover:border-[#ef4444]/30 transition-all text-[#ef4444] py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header (Improved Typography) */}
        <header className="bg-[#0f1512]/80 backdrop-blur-sm border-b border-[#1a2420] px-8 py-4 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <div className="flex gap-10 justify-between items-center">
              {/* Title is now text-2xl font-semibold */}
              <h1 className="text-2xl font-semibold text-[#d1f4e0]">
                {menuItems.find((i) => i.href === pathname)?.name || "Dashboard"}
              </h1>
              {/* Date is now text-xs and tracking-widest */}
              <p className="text-xs text-[#6b8877] uppercase tracking-widest">
                {new Date().toLocaleDateString("en-US", { 
                  weekday: "long", 
                  month: "short", 
                  day: "numeric" 
                })}
              </p>
              <DigitalClock />
            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-[#1a2420]/50 border border-[#1a2420]">
                {/* Welcome message adjusted to text-sm */}
                <span className="text-sm text-[#9cb3a3]">Welcome back, </span>
                <span className="text-sm font-semibold text-[#6ee7b7]">{user?.role}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}