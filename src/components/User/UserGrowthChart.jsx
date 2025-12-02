"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// 1. Custom Dark Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f1512]/95 border border-[#1a2420] p-3 rounded-lg shadow-xl backdrop-blur-sm">
        <p className="text-[#9cb3a3] text-xs font-medium mb-1">{label}</p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#6ee7b7]"></div>
          <p className="text-[#d1f4e0] font-bold text-sm">
            {payload[0].value} Users
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function UsersGrowthChart({ data }) {
  // Safe check for data
  if (!data || data.length === 0) {
    return (
      <div className="bg-[#0a0e0d] rounded-xl p-4 border border-[#1a2420] h-[300px] flex items-center justify-center">
        <p className="text-[#6b8877] text-sm">No growth data available</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0e0d] rounded-xl p-6 border border-[#1a2420]">
      <div className="flex items-center justify-between ">
        <div>
          <h2 className="text-lg font-bold text-[#d1f4e0]">User Growth</h2>
          <p className="text-xs text-[#6b8877] mt-1">Last 30 Days Performance</p>
        </div>
        {/* Optional: Small badge or icon */}
        <div className="px-2 py-1 rounded bg-[#6ee7b7]/10 border border-[#6ee7b7]/20 text-[#6ee7b7] text-xs font-medium">
          Live
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            {/* 2. Professional Styling: Subtle grid lines */}
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#1a2420" 
              vertical={false} // Horizontal lines only look cleaner
            />
            
            {/* 3. Professional Styling: Clean Axes */}
            <XAxis 
              dataKey="day" 
              stroke="#6b8877" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#6b8877" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />

            {/* 4. Apply the Custom Tooltip */}
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ stroke: '#1a2420', strokeWidth: 1 }}
            />

            {/* 5. Enhanced Line Style */}
            <Line 
              type="monotone" 
              dataKey="count" 
              stroke="#6ee7b7" 
              strokeWidth={3} 
              dot={{ fill: '#0a0e0d', stroke: '#6ee7b7', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#6ee7b7', stroke: '#0a0e0d', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}