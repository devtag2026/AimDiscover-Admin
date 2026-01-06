"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  Package, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ChevronRight
} from "lucide-react";
import Loader from "@/components/common/Loader/Loader";
import DigitalClock from "@/components/common/AnalogClock";
import { useAuthStore } from "@/store/authStore";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const user = useAuthStore(state => state.user);
  const loading = useAuthStore(state => state.isLoading);
  const logout = useAuthStore(state => state.logout);

  console.log("user data", user, loading);

  if (loading) {
    return <Loader text="Loading your dashboard..." />;
  }

  if (!user) return null;

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/dashboard/users", icon: Users },
    { name: "Categories", href: "/dashboard/categories", icon: FolderOpen },
    { name: "FAQ", href: "/dashboard/faqs", icon: Package },
    { name: "Plans", href: "/dashboard/plans", icon: Settings },
    // { name: "Settings", href: "/dashboard/settings", icon: Settings },
    { name: "Prompts", href: "/dashboard/prompt", icon: X },
  ];

  const handleLogout = () => {
    router.push('/login')
    logout();
   
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const SidebarContent = ({ isMobile = false }) => (
    <>
      {/* Logo/Brand */}
      <div className={`p-6 border-b border-[#1a2420] ${isMobile ? 'flex items-center justify-between' : ''}`}>
        <div>
          <h2 className="text-2xl font-bold text-[#6ee7b7] tracking-wider">
            ADMIN
          </h2>
          <p className="text-xs text-[#6b8877] mt-0.5 uppercase tracking-widest">
            Management Console
          </p>
        </div>
        
        {/* Close button for mobile */}
        {isMobile && (
          <button
            onClick={closeMobileMenu}
            className="lg:hidden text-[#9cb3a3] hover:text-[#6ee7b7] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? closeMobileMenu : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-[#6ee7b7]/10 text-[#6ee7b7]"
                  : "text-[#9cb3a3] hover:bg-[#1a2420] hover:text-[#d1f4e0]"
              }`}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              <span className="text-sm font-medium">{item.name}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6ee7b7] animate-pulse"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-[#1a2420]">
        <div className="flex items-center gap-3 px-3 py-2.5 mb-3 rounded-lg bg-[#1a2420]/50">
          <div className="w-9 h-9 rounded-full bg-[#6ee7b7] flex items-center justify-center text-[#0a0e0d] font-semibold text-sm flex-shrink-0">
            {user?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#d1f4e0] truncate">
              {user?.name}
            </p>
            <p className="text-xs font-semibold text-[#6ee7b7] truncate">
              {user?.email}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="w-full bg-[#ef4444]/10 hover:bg-[#ef4444]/20 border border-[#ef4444]/20 hover:border-[#ef4444]/30 transition-all text-[#ef4444] py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#0a0e0d]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 bg-[#0f1512] border-r border-[#1a2420] flex-col fixed left-0 top-0 bottom-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-[#0f1512] border-r border-[#1a2420] flex flex-col z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent isMobile={true} />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64 xl:ml-72">
        {/* Header */}
        <header className="bg-[#0f1512]/80 backdrop-blur-sm border-b border-[#1a2420] px-4 sm:px-6 lg:px-8 py-3 sm:py-4 sticky top-0 z-20">
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden text-[#9cb3a3] hover:text-[#6ee7b7] transition-colors flex-shrink-0"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Page Title */}
              <div className="flex-1 min-w-0">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#d1f4e0] truncate">
                  {menuItems.find((i) => i.href === pathname)?.name || "Dashboard"}
                </h1>
                
                {/* Date - Hidden on small mobile */}
                <p className="hidden xs:block text-xs text-[#6b8877] uppercase tracking-widest mt-0.5">
                  {new Date().toLocaleDateString("en-US", { 
                    weekday: "short", 
                    month: "short", 
                    day: "numeric" 
                  })}
                </p>
              </div>
            </div>
            
            {/* Right side items */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              {/* Clock - Hidden on mobile */}
              <div className="hidden md:block">
                <DigitalClock />
              </div>

              {/* User Role Badge */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg bg-[#1a2420]/50 border border-[#1a2420]">
                <span className="text-xs lg:text-sm text-[#9cb3a3] hidden md:inline">
                  Welcome,
                </span>
                <span className="text-xs lg:text-sm font-semibold text-[#6ee7b7] capitalize">
                  {user?.user_type || user?.role}
                </span>
              </div>

              {/* Mobile User Avatar */}
              <div className="sm:hidden w-8 h-8 rounded-full bg-[#6ee7b7] flex items-center justify-center text-[#0a0e0d] font-semibold text-xs">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}