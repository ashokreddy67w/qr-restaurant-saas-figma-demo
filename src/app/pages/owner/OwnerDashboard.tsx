import { useNavigate } from "react-router";
import { ShoppingBag, Table2, TrendingUp, UtensilsCrossed, BarChart3, Users, Settings, QrCode, ArrowUpRight } from "lucide-react";
import { mockTables, mockKitchenOrders } from "../../data/mockData";
import { motion } from "motion/react";

export function OwnerDashboard() {
  const navigate = useNavigate();
  const activeTables = mockTables.filter((t) => t.status === "occupied").length;
  const todayOrders = 47;
  const todayRevenue = "₹14,280";

  const stats = [
    { label: "Today's Orders", value: todayOrders, icon: ShoppingBag, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100", change: "+12% from yesterday" },
    { label: "Active Tables", value: activeTables, icon: Table2, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", change: `${mockTables.length - activeTables} available` },
    { label: "Today's Revenue", value: todayRevenue, icon: TrendingUp, color: "text-green-600", bg: "bg-green-50", border: "border-green-100", change: "+8% from yesterday" },
  ];

  const quickActions = [
    { label: "Add Menu Item", icon: UtensilsCrossed, path: "/owner/menu", color: "bg-orange-500 hover:bg-orange-600" },
    { label: "View Reports", icon: BarChart3, path: "/owner/reports", color: "bg-blue-500 hover:bg-blue-600" },
    { label: "Manage Staff", icon: Users, path: "/owner/staff", color: "bg-green-500 hover:bg-green-600" },
    { label: "Settings", icon: Settings, path: "/owner/theme", color: "bg-purple-500 hover:bg-purple-600" },
  ];

  const recentOrders = mockKitchenOrders.slice(0, 4);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>
              Good afternoon, Rajesh! 👋
            </h1>
            <p className="text-gray-500" style={{ fontSize: "15px" }}>
              The Spice Garden · Monday, March 2, 2026
            </p>
          </div>
          <button
            onClick={() => navigate("/owner/tables")}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-600 rounded-xl transition-colors border border-orange-100"
          >
            <QrCode size={16} />
            <span style={{ fontSize: "13px", fontWeight: 500 }}>Manage Tables & QR</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 mb-8">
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
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 ${stat.bg} rounded-xl flex items-center justify-center`}>
                  <Icon size={20} className={stat.color} />
                </div>
                <ArrowUpRight size={16} className="text-gray-300" />
              </div>
              <p className="text-gray-900 mb-1" style={{ fontSize: "28px", fontWeight: 800 }}>{stat.value}</p>
              <p className="text-gray-500 mb-1" style={{ fontSize: "13px" }}>{stat.label}</p>
              <p className="text-green-600" style={{ fontSize: "12px" }}>{stat.change}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-5">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map(({ label, icon: Icon, path, color }) => (
                <button
                  key={label}
                  onClick={() => navigate(path)}
                  className={`flex flex-col items-center gap-2 p-4 ${color} text-white rounded-xl transition-colors shadow-sm`}
                >
                  <Icon size={20} />
                  <span style={{ fontSize: "12px", fontWeight: 500, textAlign: "center", lineHeight: 1.3 }}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Table Status */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-gray-900" style={{ fontSize: "16px", fontWeight: 700 }}>Table Status</h2>
              <button
                onClick={() => navigate("/owner/tables")}
                className="text-orange-500 hover:text-orange-600"
                style={{ fontSize: "12px", fontWeight: 500 }}
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {mockTables.slice(0, 12).map((table) => (
                <div
                  key={table.id}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm ${
                    table.status === "occupied"
                      ? "bg-orange-100 text-orange-600 border border-orange-200"
                      : "bg-gray-100 text-gray-400 border border-gray-200"
                  }`}
                  style={{ fontSize: "12px", fontWeight: 600 }}
                >
                  T{table.number}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-orange-300 rounded" />
                <span className="text-gray-500" style={{ fontSize: "11px" }}>Occupied ({activeTables})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-gray-200 rounded" />
                <span className="text-gray-500" style={{ fontSize: "11px" }}>Available ({mockTables.length - activeTables})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-gray-900" style={{ fontSize: "16px", fontWeight: 700 }}>Recent Orders</h2>
              <p className="text-gray-400" style={{ fontSize: "13px" }}>Live from kitchen</p>
            </div>
            <button
              onClick={() => navigate("/staff/kitchen")}
              className="flex items-center gap-1.5 text-orange-500 hover:text-orange-600 transition-colors"
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              Kitchen View <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600" style={{ fontSize: "13px", fontWeight: 700 }}>T{order.tableNumber}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-gray-900" style={{ fontSize: "14px", fontWeight: 600 }}>{order.id}</p>
                    <span className="text-gray-400" style={{ fontSize: "12px" }}>{order.time}</span>
                  </div>
                  <p className="text-gray-500 truncate" style={{ fontSize: "12px" }}>
                    {order.items.map(i => `${i.name} ×${i.quantity}`).join(", ")}
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-full ${
                  order.status === "new"
                    ? "bg-blue-100 text-blue-600"
                    : order.status === "preparing"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`} style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
