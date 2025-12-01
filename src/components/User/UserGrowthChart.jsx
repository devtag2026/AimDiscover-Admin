import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function UsersGrowthChart({ data }) {
  return (
    <div className="bg-[#0a0e0d] rounded-xl p-4 border border-[#1a2420]">
      <h2 className="text-lg font-semibold text-[#6ee7b7] mb-2">User Growth (Last 30 Days)</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2420" />
          <XAxis dataKey="day" stroke="#6b8877" />
          <YAxis stroke="#6b8877" />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#6ee7b7" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
