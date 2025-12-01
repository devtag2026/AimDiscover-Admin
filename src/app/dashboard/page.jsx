"use client";

import { useRouter } from "next/navigation";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useGetDashboardStats } from "@/hooks/useAuth";
import UsersGrowthChart from "@/components/User/UserGrowthChart";
import Loader from "@/components/common/Loader/Loader";
export default function DashboardPage() {
  const router = useRouter();

  const { data, isLoading, isError } = useGetDashboardStats();

  const users = data?.data?.totals?.users || 0;
  const categories = data?.data?.totals?.categories || 0;
  const graphData = data?.data?.userGraph || [];

  console.log(users, categories, graphData);

  if (isLoading)
    return (
    <Loader text="Loading Dashboard Data..." />
    );
  if (isError) return <p>Failed to load dashboard stats.</p>;

  console.log(data);

  const stats = [
    {
      title: "Users",
      value: users,
      change: "+12%",
      icon: "👥",
      href: "/dashboard/users",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-500/10 to-blue-600/10",
    },
    {
      title: "Categories",
      value: categories,
      change: "+3",
      icon: "📁",
      href: "/dashboard/categories",
      gradient: "from-emerald-400 to-emerald-500",
      bgGradient: "from-emerald-400/10 to-emerald-500/10",
    },
    {
      title: "Products",
      value: "0",
      change: "0",
      icon: "📦",
      href: "/dashboard/products",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-500/10 to-purple-600/10",
    },
    {
      title: "Settings",
      value: "—",
      change: "",
      icon: "⚙️",
      href: "/dashboard/settings",
      gradient: "from-gray-500 to-gray-600",
      bgGradient: "from-gray-500/10 to-gray-600/10",
    },
  ];

  const handleCardClick = (href) => {
    router.push(href);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-400/10 to-emerald-500/10 border border-emerald-400/20 rounded-xl p-6">
        <h2 className="text-3xl font-bold text-emerald-300 mb-2">
          Dashboard Overview
        </h2>
        <p className="text-gray-400">
          Welcome to the admin panel. Manage your users, products, categories,
          and system settings.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(stat.href)}
            className="group relative bg-gray-900 border border-gray-800 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1"
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            ></div>

            {/* Content */}
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-2xl shadow-lg`}
                >
                  {stat.icon}
                </div>
                {stat.change && (
                  <span className="text-emerald-400 text-sm font-semibold bg-emerald-400/10 px-2 py-1 rounded-md">
                    {stat.change}
                  </span>
                )}
              </div>

              <h3 className="text-gray-400 text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-3xl font-bold text-gray-200 mb-2">
                {stat.value}
              </p>

              <div className="flex items-center text-sm text-gray-500 group-hover:text-emerald-400 transition-colors">
                <span>View Details</span>
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-emerald-300 mb-1">
              User Growth
            </h3>
            <p className="text-sm text-gray-500">
              New user registrations in the past 30 days
            </p>
          </div>

          <UsersGrowthChart data={graphData} />
        </div>

        {/* Activity Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-emerald-300 mb-1">
              Activity Trend
            </h3>
            <p className="text-sm text-gray-500">
              User activity over the past week
            </p>
          </div>

          <ResponsiveContainer width="100%" height={250}>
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
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="day"
                stroke="#9ca3af"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#e5e7eb",
                }}
              />
              <Line
                type="monotone"
                dataKey="activity"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: "#10b981", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-bold text-emerald-300 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => router.push("/dashboard/users")}
            className="flex items-center gap-3 p-4 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-all group"
          >
            <span className="text-2xl">👤</span>
            <div className="text-left">
              <p className="text-gray-200 font-medium group-hover:text-emerald-300 transition-colors">
                Add New User
              </p>
              <p className="text-xs text-gray-500">Create user account</p>
            </div>
          </button>

          <button
            onClick={() => router.push("/dashboard/categories")}
            className="flex items-center gap-3 p-4 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-all group"
          >
            <span className="text-2xl">📁</span>
            <div className="text-left">
              <p className="text-gray-200 font-medium group-hover:text-emerald-300 transition-colors">
                Add Category
              </p>
              <p className="text-xs text-gray-500">Create new category</p>
            </div>
          </button>

          <button
            onClick={() => router.push("/dashboard/products")}
            className="flex items-center gap-3 p-4 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-all group"
          >
            <span className="text-2xl">📦</span>
            <div className="text-left">
              <p className="text-gray-200 font-medium group-hover:text-emerald-300 transition-colors">
                Add Product
              </p>
              <p className="text-xs text-gray-500">Create new product</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-bold text-emerald-300 mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            {
              action: "New user registered",
              user: "John Doe",
              time: "5 minutes ago",
              icon: "👤",
              color: "text-blue-400",
            },
            {
              action: "Product added",
              user: "Admin",
              time: "23 minutes ago",
              icon: "📦",
              color: "text-purple-400",
            },
            {
              action: "Category updated",
              user: "Admin",
              time: "1 hour ago",
              icon: "📁",
              color: "text-emerald-400",
            },
            {
              action: "Settings changed",
              user: "Admin",
              time: "2 hours ago",
              icon: "⚙️",
              color: "text-gray-400",
            },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition"
            >
              <span className="text-2xl">{activity.icon}</span>
              <div className="flex-1">
                <p className="text-gray-200 text-sm font-medium">
                  {activity.action}
                </p>
                <p className="text-gray-500 text-xs">by {activity.user}</p>
              </div>
              <span className="text-gray-500 text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
