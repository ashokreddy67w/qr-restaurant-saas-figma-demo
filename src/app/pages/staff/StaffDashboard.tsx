import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ChefHat, UtensilsCrossed, LayoutGrid, Bell, LogOut,
  Users, ClipboardList, CheckCircle2, Receipt, ArrowRight,
  BellRing, ShoppingBag, ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockTableOrders, mockStaffNotifications, mockTables } from "../../data/mockData";

export function StaffDashboard() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(mockStaffNotifications);
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  const occupiedTables = mockTables.filter((t) => t.status === "occupied").length;
  const availableTables = mockTables.filter((t) => t.status === "available").length;
  const preparingOrders = mockTableOrders.filter((o) =>
    o.items.some((i) => i.kitchenStatus === "preparing" || i.kitchenStatus === "new")
  ).length;
  const billPending = mockTableOrders.filter((o) => o.billRequested).length;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const notifConfig = {
    new_order: { icon: ShoppingBag, color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/30" },
    bill_request: { icon: Receipt, color: "text-orange-400", bg: "bg-orange-500/20", border: "border-orange-500/30" },
    served: { icon: CheckCircle2, color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/30" },
  };

  return (
    <div className="min-h-screen bg-gray-900" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <UtensilsCrossed size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white" style={{ fontSize: "17px", fontWeight: 700 }}>Staff Portal</p>
              <p className="text-gray-400" style={{ fontSize: "12px" }}>The Spice Garden · Table 1–12</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button
              onClick={() => setShowNotifPanel((v) => !v)}
              className="relative w-10 h-10 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-xl transition-colors"
            >
              <Bell size={18} className="text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white" style={{ fontSize: "10px", fontWeight: 700 }}>
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Staff info */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-xl">
              <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white" style={{ fontSize: "12px", fontWeight: 700 }}>KS</span>
              </div>
              <span className="text-gray-300" style={{ fontSize: "14px" }}>kitchen1</span>
            </div>

            <button
              onClick={() => navigate("/staff/login")}
              className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
            >
              <LogOut size={16} />
              <span style={{ fontSize: "13px" }}>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Notification Flyout */}
      <AnimatePresence>
        {showNotifPanel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30"
              onClick={() => setShowNotifPanel(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-6 top-20 z-40 w-80 bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BellRing size={16} className="text-green-400" />
                  <span className="text-white" style={{ fontSize: "14px", fontWeight: 700 }}>Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 bg-red-500 text-white rounded-full" style={{ fontSize: "11px", fontWeight: 700 }}>{unreadCount}</span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-green-400 hover:text-green-300" style={{ fontSize: "12px" }}>Mark all read</button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((notif) => {
                  const cfg = notifConfig[notif.type];
                  const Icon = cfg.icon;
                  return (
                    <div
                      key={notif.id}
                      className={`flex items-start gap-3 px-4 py-3 border-b border-gray-700/50 last:border-0 ${!notif.read ? "bg-white/5" : ""}`}
                    >
                      <div className={`w-8 h-8 ${cfg.bg} border ${cfg.border} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Icon size={14} className={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`${!notif.read ? "text-white" : "text-gray-400"}`} style={{ fontSize: "13px", fontWeight: notif.read ? 400 : 600 }}>
                          {notif.message}
                        </p>
                        <p className="text-gray-500" style={{ fontSize: "11px" }}>{notif.time}</p>
                      </div>
                      {!notif.read && <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="p-6 max-w-4xl mx-auto">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mb-6">
          <h1 className="text-white" style={{ fontSize: "24px", fontWeight: 800 }}>Good afternoon, Kitchen Staff 👋</h1>
          <p className="text-gray-400" style={{ fontSize: "14px" }}>Tuesday, March 3 · Lunch shift · 12:40 PM</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
        >
          {[
            { label: "Occupied Tables", value: occupiedTables, total: `/ ${mockTables.length}`, icon: LayoutGrid, color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/30" },
            { label: "Available Tables", value: availableTables, total: "", icon: CheckCircle2, color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/30" },
            { label: "Orders Preparing", value: preparingOrders, total: "", icon: ChefHat, color: "text-yellow-400", bg: "bg-yellow-500/20", border: "border-yellow-500/30" },
            { label: "Awaiting Bill", value: billPending, total: "", icon: Receipt, color: "text-orange-400", bg: "bg-orange-500/20", border: "border-orange-500/30" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`bg-gray-800 rounded-2xl border ${stat.border} p-4`}
              >
                <div className={`w-9 h-9 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={18} className={stat.color} />
                </div>
                <p className="text-white" style={{ fontSize: "26px", fontWeight: 800 }}>
                  {stat.value}<span className="text-gray-500" style={{ fontSize: "14px", fontWeight: 400 }}>{stat.total}</span>
                </p>
                <p className="text-gray-400" style={{ fontSize: "12px" }}>{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Nav Cards */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
        >
          {/* Kitchen Board */}
          <button
            onClick={() => navigate("/staff/kitchen")}
            className="group bg-gray-800 hover:bg-gray-750 border-2 border-gray-700 hover:border-green-500/60 rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 bg-green-500/20 border border-green-500/40 rounded-2xl flex items-center justify-center">
                <ChefHat size={28} className="text-green-400" />
              </div>
              <ArrowRight size={20} className="text-gray-600 group-hover:text-green-400 transition-colors mt-1" />
            </div>
            <p className="text-white mb-1" style={{ fontSize: "20px", fontWeight: 800 }}>Kitchen Display</p>
            <p className="text-gray-400 mb-4" style={{ fontSize: "14px" }}>Manage incoming orders, update cooking status, mark items as served</p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-xl" style={{ fontSize: "12px", fontWeight: 600 }}>
                2 NEW
              </span>
              <span className="px-3 py-1.5 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 rounded-xl" style={{ fontSize: "12px", fontWeight: 600 }}>
                2 PREPARING
              </span>
            </div>
          </button>

          {/* Floor View */}
          <button
            onClick={() => navigate("/staff/floor")}
            className="group bg-gray-800 hover:bg-gray-750 border-2 border-gray-700 hover:border-blue-500/60 rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 bg-blue-500/20 border border-blue-500/40 rounded-2xl flex items-center justify-center">
                <LayoutGrid size={28} className="text-blue-400" />
              </div>
              <ArrowRight size={20} className="text-gray-600 group-hover:text-blue-400 transition-colors mt-1" />
            </div>
            <p className="text-white mb-1" style={{ fontSize: "20px", fontWeight: 800 }}>Floor View</p>
            <p className="text-gray-400 mb-4" style={{ fontSize: "14px" }}>Monitor all tables, view live orders, handle bill requests and clear tables</p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1.5 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 rounded-xl" style={{ fontSize: "12px", fontWeight: 600 }}>
                {occupiedTables} OCCUPIED
              </span>
              {billPending > 0 && (
                <span className="px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 text-orange-400 rounded-xl" style={{ fontSize: "12px", fontWeight: 600 }}>
                  {billPending} BILL REQ
                </span>
              )}
            </div>
          </button>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <ClipboardList size={18} className="text-gray-400" />
              <span className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Recent Activity</span>
            </div>
            {unreadCount > 0 && (
              <span className="px-2.5 py-1 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl" style={{ fontSize: "12px", fontWeight: 600 }}>
                {unreadCount} unread
              </span>
            )}
          </div>
          <div className="divide-y divide-gray-700/60">
            {notifications.map((notif) => {
              const cfg = notifConfig[notif.type];
              const Icon = cfg.icon;
              return (
                <button
                  key={notif.id}
                  onClick={() => notif.type !== "served" ? navigate("/staff/floor") : navigate("/staff/kitchen")}
                  className={`w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-gray-700/40 transition-colors ${!notif.read ? "bg-white/[0.03]" : ""}`}
                >
                  <div className={`w-10 h-10 ${cfg.bg} border ${cfg.border} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={16} className={cfg.color} />
                  </div>
                  <div className="flex-1">
                    <p className={`${!notif.read ? "text-white" : "text-gray-400"}`} style={{ fontSize: "14px", fontWeight: notif.read ? 400 : 600 }}>
                      {notif.message}
                    </p>
                    <p className="text-gray-500" style={{ fontSize: "12px" }}>{notif.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notif.read && <div className="w-2 h-2 bg-green-400 rounded-full" />}
                    <ChevronRight size={16} className="text-gray-600" />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Today's summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 grid grid-cols-3 gap-3"
        >
          {[
            { label: "Orders Today", value: "47" },
            { label: "Avg. Serve Time", value: "18 min" },
            { label: "Tables Served", value: "31" },
          ].map((s) => (
            <div key={s.label} className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
              <p className="text-green-400" style={{ fontSize: "22px", fontWeight: 800 }}>{s.value}</p>
              <p className="text-gray-500" style={{ fontSize: "12px" }}>{s.label}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
