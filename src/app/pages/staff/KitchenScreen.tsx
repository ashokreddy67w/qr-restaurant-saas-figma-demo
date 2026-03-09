import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock, ChefHat, CheckCircle2, LogOut, AlertCircle, RefreshCw } from "lucide-react";
import { mockKitchenOrders } from "../../data/mockData";
import { motion, AnimatePresence } from "motion/react";

type OrderStatus = "new" | "preparing" | "served";

const statusConfig = {
  new: { label: "NEW", color: "bg-blue-500", text: "text-blue-500", bg: "bg-blue-50", border: "border-blue-200", next: "preparing" as OrderStatus, nextLabel: "Start Preparing" },
  preparing: { label: "PREPARING", color: "bg-yellow-500", text: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200", next: "served" as OrderStatus, nextLabel: "Mark as Served" },
  served: { label: "SERVED", color: "bg-green-500", text: "text-green-600", bg: "bg-green-50", border: "border-green-200", next: null, nextLabel: null },
};

export function KitchenScreen() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(mockKitchenOrders);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const updateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: newStatus } : o));
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const newCount = orders.filter((o) => o.status === "new").length;
  const preparingCount = orders.filter((o) => o.status === "preparing").length;

  return (
    <div className="min-h-screen bg-gray-900" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Top bar */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <ChefHat size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white" style={{ fontSize: "17px", fontWeight: 700 }}>Kitchen Display</p>
              <p className="text-gray-400" style={{ fontSize: "12px" }}>The Spice Garden · Live Orders</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Alerts */}
            {newCount > 0 && (
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 border border-blue-500/40 rounded-xl">
                <AlertCircle size={16} className="text-blue-400" />
                <span className="text-blue-400" style={{ fontSize: "13px", fontWeight: 600 }}>{newCount} new order{newCount > 1 ? "s" : ""}</span>
              </div>
            )}
            {preparingCount > 0 && (
              <div className="flex items-center gap-2 px-3 py-2 bg-yellow-500/20 border border-yellow-500/40 rounded-xl">
                <RefreshCw size={16} className="text-yellow-400" />
                <span className="text-yellow-400" style={{ fontSize: "13px", fontWeight: 600 }}>{preparingCount} preparing</span>
              </div>
            )}

            <button
              onClick={() => navigate("/staff/login")}
              className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
            >
              <LogOut size={16} />
              <span style={{ fontSize: "13px" }}>Exit</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-4">
          {[
            { value: "all", label: "All Orders", count: orders.length },
            { value: "new", label: "NEW", count: newCount },
            { value: "preparing", label: "PREPARING", count: preparingCount },
            { value: "served", label: "SERVED", count: orders.filter(o => o.status === "served").length },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value as typeof filter)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                filter === tab.value
                  ? "bg-green-500 text-white"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white"
              }`}
              style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}
            >
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full ${filter === tab.value ? "bg-green-600 text-green-100" : "bg-gray-600 text-gray-400"}`} style={{ fontSize: "12px" }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Orders Grid */}
      <main className="p-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <CheckCircle2 size={48} className="text-green-500 mb-3" />
            <p className="text-white" style={{ fontSize: "20px", fontWeight: 700 }}>All caught up!</p>
            <p className="text-gray-500" style={{ fontSize: "14px" }}>No orders in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            <AnimatePresence>
              {filtered.map((order) => {
                const config = statusConfig[order.status];
                return (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`bg-gray-800 rounded-2xl border-2 ${config.border.replace("border-", "border-")} overflow-hidden`}
                    style={{ borderColor: order.status === "new" ? "#3b82f6" : order.status === "preparing" ? "#eab308" : "#22c55e" }}
                  >
                    {/* Card Header */}
                    <div className="px-5 py-3 flex items-center justify-between" style={{ backgroundColor: order.status === "new" ? "#1d4ed8" : order.status === "preparing" ? "#a16207" : "#15803d" }}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                          <span className="text-white" style={{ fontSize: "16px", fontWeight: 800 }}>T{order.tableNumber}</span>
                        </div>
                        <div>
                          <p className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>{order.id}</p>
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} className="text-white/70" />
                            <span className="text-white/70" style={{ fontSize: "12px" }}>{order.time}</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 bg-white/20 text-white rounded-full" style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em" }}>
                        {config.label}
                      </span>
                    </div>

                    {/* Items */}
                    <div className="p-4">
                      <div className="space-y-3 mb-4">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <span className="w-8 h-8 bg-gray-700 text-gray-200 rounded-lg flex items-center justify-center flex-shrink-0" style={{ fontSize: "15px", fontWeight: 700 }}>
                              {item.quantity}
                            </span>
                            <div>
                              <p className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>{item.name}</p>
                              {item.notes && (
                                <p className="text-yellow-400 mt-0.5" style={{ fontSize: "12px" }}>📝 {item.notes}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      {config.next && (
                        <button
                          onClick={() => updateStatus(order.id, config.next!)}
                          className="w-full py-3.5 text-white rounded-xl transition-all active:scale-95"
                          style={{
                            fontSize: "15px",
                            fontWeight: 700,
                            backgroundColor: config.next === "preparing" ? "#eab308" : "#22c55e",
                            letterSpacing: "0.03em",
                          }}
                        >
                          {config.nextLabel}
                        </button>
                      )}

                      {order.status === "served" && (
                        <div className="flex items-center justify-center gap-2 py-3 bg-green-500/20 rounded-xl">
                          <CheckCircle2 size={18} className="text-green-400" />
                          <span className="text-green-400" style={{ fontSize: "14px", fontWeight: 600 }}>Order Served</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
