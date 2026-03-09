import { useNavigate } from "react-router";
import { Store, CheckCircle2, XCircle, TrendingUp, Clock, ArrowRight, MapPin, Activity } from "lucide-react";
import { mockRestaurants } from "../../data/mockData";
import { motion } from "motion/react";

export function AdminDashboard() {
  const navigate = useNavigate();

  const total = mockRestaurants.length;
  const active = mockRestaurants.filter((r) => r.status === "active").length;
  const inactive = mockRestaurants.filter((r) => r.status === "inactive").length;
  const recent = [...mockRestaurants].sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, 4);

  const stats = [
    {
      label: "Total Restaurants",
      value: total,
      icon: Store,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
    },
    {
      label: "Active",
      value: active,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
    },
    {
      label: "Inactive",
      value: inactive,
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-50",
      border: "border-red-100",
    },
    {
      label: "This Month",
      value: "+3",
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
  ];

  return (
    <div className="p-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Platform Dashboard</h1>
        <p className="text-gray-500" style={{ fontSize: "15px" }}>Overview of all restaurants on the platform</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`bg-white rounded-2xl border ${stat.border} p-5`}
            >
              <div className={`w-11 h-11 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
                <Icon size={20} className={stat.color} />
              </div>
              <p className="text-gray-900 mb-1" style={{ fontSize: "30px", fontWeight: 800 }}>{stat.value}</p>
              <p className="text-gray-500" style={{ fontSize: "13px" }}>{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recently Added */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Recently Added</h2>
              <p className="text-gray-400" style={{ fontSize: "13px" }}>Latest restaurant registrations</p>
            </div>
            <button
              onClick={() => navigate("/admin/restaurants")}
              className="flex items-center gap-1.5 text-purple-600 hover:text-purple-700 transition-colors"
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              View all <ArrowRight size={14} />
            </button>
          </div>

          <div className="space-y-3">
            {recent.map((r) => (
              <button
                key={r.id}
                onClick={() => navigate(`/admin/restaurants/${r.id}`)}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-purple-50 border border-transparent hover:border-purple-100 transition-all text-left group"
              >
                <div className="w-10 h-10 bg-white rounded-xl border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span style={{ fontSize: "18px" }}>🍽</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 truncate" style={{ fontSize: "15px", fontWeight: 600 }}>{r.name}</p>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <MapPin size={12} />
                    <span style={{ fontSize: "12px" }}>{r.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Clock size={12} />
                    <span style={{ fontSize: "12px" }}>{r.addedDate}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full ${
                    r.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`} style={{ fontSize: "12px", fontWeight: 500 }}>
                    {r.status === "active" ? "Active" : "Inactive"}
                  </span>
                  <ArrowRight size={14} className="text-gray-300 group-hover:text-purple-400 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions + Activity */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: "17px", fontWeight: 700 }}>Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: "Add New Restaurant", action: () => navigate("/admin/onboarding"), color: "bg-purple-500 hover:bg-purple-600" },
                { label: "Search Restaurants", action: () => navigate("/admin/restaurants"), color: "bg-gray-100 hover:bg-gray-200 !text-gray-700" },
              ].map((btn) => (
                <button
                  key={btn.label}
                  onClick={btn.action}
                  className={`w-full py-3 px-4 rounded-xl text-white transition-colors ${btn.color}`}
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={16} className="text-purple-500" />
              <h2 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Platform Activity</h2>
            </div>
            <div className="space-y-3">
              {[
                { text: "Sushi Sakura verified", time: "2h ago", dot: "bg-green-500" },
                { text: "Dosa Delight suspended", time: "5h ago", dot: "bg-red-500" },
                { text: "Burger Barn registered", time: "1d ago", dot: "bg-blue-500" },
                { text: "Pasta Paradise updated", time: "2d ago", dot: "bg-orange-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-2 h-2 ${item.dot} rounded-full mt-1.5 flex-shrink-0`} />
                  <div className="flex-1">
                    <p className="text-gray-700" style={{ fontSize: "13px" }}>{item.text}</p>
                    <p className="text-gray-400" style={{ fontSize: "11px" }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
