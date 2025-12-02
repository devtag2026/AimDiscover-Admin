"use client";

import { useRouter } from "next/navigation";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { 
    Users, 
    Folder, 
    Package, 
    Settings, 
    Plus,
    UserPlus, 
    FolderPlus, 
    PackagePlus,
    TrendingUp,
    Activity,
    Clock
} from 'lucide-react';

import { useGetDashboardStats } from "@/hooks/useAuth";
import UsersGrowthChart from "@/components/User/UserGrowthChart";
import Loader from "@/components/common/Loader/Loader";

// ------------------------------------------
// Custom Dark Tooltip Component
// ------------------------------------------
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-900/95 border border-gray-700 p-3 text-xs rounded-lg shadow-xl backdrop-blur-md">
                <p className="text-gray-400 font-medium mb-1">{label}</p>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <p className="text-gray-100 font-bold">{`${payload[0].name}: ${payload[0].value}`}</p>
                </div>
            </div>
        );
    }
    return null;
};

export default function DashboardPage() {
  const router = useRouter();
  const { data, isLoading, isError } = useGetDashboardStats();

  const users = data?.data?.totals?.users || 0;
  const categories = data?.data?.totals?.categories || 0;
  const graphData = data?.data?.userGraph || [];

  if (isLoading) return <Loader text="Loading Analytics..." />;
  if (isError) return <div className="p-6 text-red-400 bg-red-400/10 rounded-lg border border-red-400/20">Failed to load dashboard data.</div>;

const stats = [
  {
    title: "Total Users",
    value: users,
    change: "+12.5%",
    icon: <Users className="w-6 h-6 text-blue-400" />,
    href: "/dashboard/users",
    bgHover:
      "hover:shadow-xl hover:shadow-blue-500/30 hover:border-blue-500/30",
  },
  {
    title: "Active Categories",
    value: categories,
    change: "+3.2%",
    icon: <Folder className="w-6 h-6 text-emerald-400" />,
    href: "/dashboard/categories",
    bgHover:
      "hover:shadow-lg hover:shadow-emerald-500/30 hover:border-emerald-500/30",
  },
  {
    title: "Total Products",
    value: "0",
    change: "0%",
    icon: <Package className="w-6 h-6 text-purple-400" />,
    href: "/dashboard/products",
    bgHover:
      "hover:shadow-lg hover:shadow-purple-500/30 hover:border-purple-500/30",
  },
  {
    title: "System Status",
    value: "98%",
    change: "Stable",
    icon: <Activity className="w-6 h-6 text-amber-400" />,
    href: "/dashboard/settings",
    bgHover:
      "hover:shadow-lg hover:shadow-amber-500/30 hover:border-amber-500/30",
  },
];


  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Header Section with Glass Effect */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 p-8">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
            Dashboard Overview
            </h2>
            <p className="text-gray-400 max-w-2xl">
            Welcome back. Here is what's happening with your store performance and user growth today.
            </p>
        </div>
      </div>

      {/* 2. Stats Cards (Refined Look) */}
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {stats.map((stat, index) => (
      <div
        key={index}
        onClick={() => router.push(stat.href)}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 65%, 85% 100%, 0 100%)',
        }}
        className={`
            group relative shadow-md bg-gray-900/50 backdrop-blur-sm border border-gray-800 
            rounded-xl p-6 cursor-pointer transition-all duration-300 
            hover:-translate-y-1 hover:bg-gray-900 ${stat.bgHover}
        `}
      >
        <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-lg bg-gray-800 border border-gray-700 shadow-inner">
                {stat.icon}
            </div>
            {stat.change && (
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/10">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </span>
            )}
        </div>
        <div>
            <p className="text-gray-400 text-sm font-medium mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-white tracking-tight">{stat.value}</h3>
        </div>
      </div>
    ))}
  </div>
      {/* 3. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
                <h3 className="text-lg font-bold text-white">User Growth</h3>
                <p className="text-sm text-gray-500">Registrations (Last 30 Days)</p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
                <Users className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="h-[350px]">
             <UsersGrowthChart data={graphData}/>
          </div>
        </div>

        {/* Activity Trend */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
                <h3 className="text-lg font-bold text-white">Activity Trend</h3>
                <p className="text-sm text-gray-500">Platform usage (Last 7 Days)</p>
            </div>
            <div className="p-2 bg-gray-800 rounded-lg">
                <Activity className="w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                data={[
                    { day: "Mon", activity: 45 },
                    { day: "Tue", activity: 67 },
                    { day: "Wed", activity: 52 },
                    { day: "Thu", activity: 89 },
                    { day: "Fri", activity: 95 },
                    { day: "Sat", activity: 78 },
                    { day: "Sun", activity: 62 },
                ]}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                <defs>
                    <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis 
                    dataKey="day" 
                    stroke="#6b7280" 
                    fontSize={12} 
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                />
                <YAxis 
                    stroke="#6b7280" 
                    fontSize={12} 
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                    type="monotone"
                    dataKey="activity"
                    name="Activity"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: "#10b981", strokeWidth: 2, r: 4, stroke: "#0f172a" }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                />
                </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 4. Quick Actions */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ActionButton 
                icon={<UserPlus className="w-5 h-5 text-blue-400" />}
                title="Add User"
                desc="Create account"
                onClick={() => router.push("/dashboard/users")}
            />
            <ActionButton 
                icon={<FolderPlus className="w-5 h-5 text-emerald-400" />}
                title="Add Category"
                desc="New collection"
                onClick={() => router.push("/dashboard/categories")}
            />
            <ActionButton 
                icon={<PackagePlus className="w-5 h-5 text-purple-400" />}
                title="Add Product"
                desc="Inventory item"
                onClick={() => router.push("/dashboard/products")}
            />
            </div>
        </div>

        {/* 5. Recent Activity (Timeline Style) */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                <Clock className="w-4 h-4 text-gray-500" />
            </div>
            
            <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:h-full before:w-[1px] before:bg-gray-800">
                {[
                    { action: "New user registered", user: "John Doe", time: "5m ago", color: "bg-blue-500" },
                    { action: "Product added", user: "Admin", time: "23m ago", color: "bg-purple-500" },
                    { action: "Category updated", user: "Admin", time: "1h ago", color: "bg-emerald-500" },
                    { action: "System update", user: "System", time: "2h ago", color: "bg-gray-500" },
                ].map((item, i) => (
                    <div key={i} className="relative flex items-start gap-4 pl-8">
                        {/* Timeline Dot */}
                        <div className={`absolute left-1.5 top-1.5 w-2 h-2 rounded-full ${item.color} ring-4 ring-gray-900`} />
                        
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-200 leading-none mb-1">{item.action}</p>
                            <p className="text-xs text-gray-500">by <span className="text-gray-400">{item.user}</span></p>
                        </div>
                        <span className="text-[10px] font-mono text-gray-600 uppercase">{item.time}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------
// Sub-component for Quick Action Buttons
// ------------------------------------------
function ActionButton({ icon, title, desc, onClick }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40 border border-gray-700/50 hover:bg-gray-800 hover:border-gray-600 transition-all text-left group"
        >
            <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-700 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <div>
                <p className="text-sm font-bold text-gray-200 group-hover:text-white">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
            </div>
        </button>
    )
}