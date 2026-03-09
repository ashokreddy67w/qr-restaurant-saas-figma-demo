import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { mockSalesTrend, mockTopItems, mockCategoryRevenue } from "../../data/mockData";
import { TrendingUp, ShoppingBag, Star, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

const periods = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "This Quarter", value: "quarter" },
];

export function ReportsScreen() {
  const [period, setPeriod] = useState("week");

  const summaryCards = [
    { label: "Total Revenue", value: "₹86,400", change: "+12.5%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
    { label: "Total Orders", value: "284", change: "+8.2%", icon: ShoppingBag, color: "text-orange-600", bg: "bg-orange-50" },
    { label: "Avg Order Value", value: "₹304", change: "+3.8%", icon: Star, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Avg Daily Orders", value: "40.6", change: "+5.1%", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Reports & Analytics</h1>
          <p className="text-gray-500" style={{ fontSize: "15px" }}>Sales performance and trends</p>
        </div>

        {/* Period Filter */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          {periods.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`px-4 py-2 rounded-lg transition-all ${
                period === p.value
                  ? "bg-white text-orange-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              style={{ fontSize: "13px", fontWeight: period === p.value ? 600 : 400 }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-gray-100 p-5"
            >
              <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={card.color} />
              </div>
              <p className="text-gray-900 mb-0.5" style={{ fontSize: "24px", fontWeight: 800 }}>{card.value}</p>
              <p className="text-gray-500 mb-1" style={{ fontSize: "12px" }}>{card.label}</p>
              <span className="text-green-600" style={{ fontSize: "12px", fontWeight: 500 }}>{card.change} vs prev period</span>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Sales Trend */}
        <div className="col-span-3 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Sales Trend</h2>
              <p className="text-gray-400" style={{ fontSize: "13px" }}>Daily revenue for this week</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={mockSalesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
                contentStyle={{ borderRadius: "12px", border: "1px solid #f1f5f9", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#f97316"
                strokeWidth={3}
                dot={{ fill: "#f97316", strokeWidth: 0, r: 5 }}
                activeDot={{ r: 7, fill: "#f97316" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Items */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="mb-5">
            <h2 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Top Selling Items</h2>
            <p className="text-gray-400" style={{ fontSize: "13px" }}>By number of orders</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockTopItems} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
              />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#374151" }}
                width={130}
              />
              <Tooltip
                formatter={(value: number) => [value, "Orders"]}
                contentStyle={{ borderRadius: "12px", border: "1px solid #f1f5f9" }}
              />
              <Bar dataKey="orders" fill="#f97316" radius={[0, 8, 8, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Revenue */}
        <div className="col-span-1 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="mb-5">
            <h2 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Revenue by Category</h2>
            <p className="text-gray-400" style={{ fontSize: "13px" }}>Percentage breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={mockCategoryRevenue}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {mockCategoryRevenue.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value}%`, "Share"]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {mockCategoryRevenue.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600" style={{ fontSize: "12px" }}>{item.name}</span>
                </div>
                <span className="text-gray-900" style={{ fontSize: "12px", fontWeight: 600 }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
