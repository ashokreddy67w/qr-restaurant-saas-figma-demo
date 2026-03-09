import { useState } from "react";
import { useNavigate } from "react-router";
import {
  LayoutGrid, ArrowLeft, Users, Clock,
  CheckCircle2, Receipt, AlertTriangle, ChevronRight,
  Utensils,
} from "lucide-react";
import { motion } from "motion/react";
import { mockTables, mockTableOrders } from "../../data/mockData";

type FilterType = "all" | "occupied" | "available" | "bill";

const tableOrderMap = Object.fromEntries(mockTableOrders.map((o) => [o.tableId, o]));

function getTableMeta(tableId: string) {
  const order = tableOrderMap[tableId];
  if (!order) return null;
  const allServed = order.items.every((i) => i.kitchenStatus === "served");
  const hasNew = order.items.some((i) => i.kitchenStatus === "new");
  const hasPreparing = order.items.some((i) => i.kitchenStatus === "preparing");
  const total = order.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return { order, allServed, hasNew, hasPreparing, total };
}

function getTableStatus(tableId: string, tableStatus: string) {
  if (tableStatus === "available") return "available";
  const meta = getTableMeta(tableId);
  if (!meta) return "occupied";
  if (meta.order.billRequested) return "bill";
  if (meta.allServed) return "served";
  return "occupied";
}

const statusConfig = {
  available: {
    label: "Available",
    cardBorder: "border-gray-700",
    headerBg: "bg-gray-700",
    headerText: "text-gray-400",
    badge: "bg-gray-700 text-gray-400",
    dot: "bg-gray-500",
    icon: CheckCircle2,
    iconColor: "text-gray-400",
  },
  occupied: {
    label: "Occupied",
    cardBorder: "border-yellow-500/40",
    headerBg: "bg-yellow-500/20",
    headerText: "text-yellow-400",
    badge: "bg-yellow-500/20 text-yellow-400",
    dot: "bg-yellow-400",
    icon: Utensils,
    iconColor: "text-yellow-400",
  },
  served: {
    label: "Ready · Served",
    cardBorder: "border-green-500/40",
    headerBg: "bg-green-500/20",
    headerText: "text-green-400",
    badge: "bg-green-500/20 text-green-400",
    dot: "bg-green-400",
    icon: CheckCircle2,
    iconColor: "text-green-400",
  },
  bill: {
    label: "Bill Requested",
    cardBorder: "border-orange-500/60",
    headerBg: "bg-orange-500/20",
    headerText: "text-orange-400",
    badge: "bg-orange-500/20 text-orange-400",
    dot: "bg-orange-400",
    icon: Receipt,
    iconColor: "text-orange-400",
  },
};

export function FloorScreen() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>("all");

  const tablesWithStatus = mockTables.map((t) => ({
    ...t,
    derivedStatus: getTableStatus(t.id, t.status) as keyof typeof statusConfig,
    meta: getTableMeta(t.id),
  }));

  const counts = {
    all: tablesWithStatus.length,
    occupied: tablesWithStatus.filter((t) => t.derivedStatus === "occupied" || t.derivedStatus === "served").length,
    available: tablesWithStatus.filter((t) => t.derivedStatus === "available").length,
    bill: tablesWithStatus.filter((t) => t.derivedStatus === "bill").length,
  };

  const filtered = tablesWithStatus.filter((t) => {
    if (filter === "all") return true;
    if (filter === "occupied") return t.derivedStatus === "occupied" || t.derivedStatus === "served";
    if (filter === "available") return t.derivedStatus === "available";
    if (filter === "bill") return t.derivedStatus === "bill";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-900" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate("/staff/dashboard")}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span style={{ fontSize: "14px" }}>Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center">
              <LayoutGrid size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Floor View</p>
              <p className="text-gray-400" style={{ fontSize: "12px" }}>The Spice Garden · 12 Tables</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {([
            { value: "all", label: "All Tables" },
            { value: "occupied", label: "Occupied" },
            { value: "available", label: "Available" },
            { value: "bill", label: "Bill Requested" },
          ] as { value: FilterType; label: string }[]).map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                filter === tab.value
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white"
              }`}
              style={{ fontSize: "13px", fontWeight: 600 }}
            >
              {tab.label}
              <span
                className={`px-1.5 py-0.5 rounded-full ${
                  filter === tab.value ? "bg-blue-600 text-blue-100" : "bg-gray-600 text-gray-400"
                }`}
                style={{ fontSize: "11px" }}
              >
                {counts[tab.value]}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Legend */}
      <div className="px-6 pt-4 pb-2 flex items-center gap-5 flex-wrap">
        {(["available", "occupied", "served", "bill"] as const).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${statusConfig[s].dot}`} />
            <span className="text-gray-500" style={{ fontSize: "12px" }}>{statusConfig[s].label}</span>
          </div>
        ))}
      </div>

      {/* Table Grid */}
      <main className="p-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48">
            <AlertTriangle size={36} className="text-gray-600 mb-3" />
            <p className="text-gray-400" style={{ fontSize: "16px" }}>No tables in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.map((table, i) => {
              const cfg = statusConfig[table.derivedStatus];
              const StatusIcon = cfg.icon;
              const isClickable = table.derivedStatus !== "available";

              return (
                <motion.div
                  key={table.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => isClickable ? navigate(`/staff/table/${table.id}`) : undefined}
                  className={`bg-gray-800 rounded-2xl border-2 ${cfg.cardBorder} overflow-hidden ${isClickable ? "cursor-pointer hover:shadow-lg transition-all hover:-translate-y-0.5" : "cursor-default"}`}
                >
                  {/* Card header */}
                  <div className={`px-4 py-3 ${cfg.headerBg} flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 bg-gray-900/40 rounded-xl flex items-center justify-center">
                        <span className="text-white" style={{ fontSize: "16px", fontWeight: 800 }}>T{table.number}</span>
                      </div>
                      <div>
                        <p className={`${cfg.headerText}`} style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                          {cfg.label}
                        </p>
                      </div>
                    </div>
                    <StatusIcon size={16} className={cfg.iconColor} />
                  </div>

                  {/* Card body */}
                  <div className="px-4 py-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Users size={13} className="text-gray-500" />
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>{table.seats} seats</span>
                    </div>

                    {table.meta ? (
                      <>
                        <div className="flex items-center gap-1.5 mb-2">
                          <Clock size={13} className="text-gray-500" />
                          <span className="text-gray-400" style={{ fontSize: "12px" }}>{table.meta.order.placedAt}</span>
                        </div>
                        <p className="text-gray-500 mb-3" style={{ fontSize: "11px" }}>
                          {table.meta.order.orderId} · {table.meta.order.items.length} items
                        </p>

                        {/* Item status summary */}
                        <div className="space-y-1 mb-3">
                          {table.meta.order.items.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                              <span className="text-gray-400 truncate" style={{ fontSize: "11px" }}>
                                {item.qty}× {item.name}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded-md flex-shrink-0 ml-1 ${
                                  item.kitchenStatus === "served"
                                    ? "bg-green-500/20 text-green-400"
                                    : item.kitchenStatus === "preparing"
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-blue-500/20 text-blue-400"
                                }`}
                                style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase" }}
                              >
                                {item.kitchenStatus}
                              </span>
                            </div>
                          ))}
                          {table.meta.order.items.length > 2 && (
                            <p className="text-gray-600" style={{ fontSize: "11px" }}>
                              +{table.meta.order.items.length - 2} more items
                            </p>
                          )}
                        </div>

                        {/* Bill total */}
                        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                          <span className="text-gray-500" style={{ fontSize: "12px" }}>Total</span>
                          <span className="text-white" style={{ fontSize: "14px", fontWeight: 700 }}>₹{table.meta.total.toLocaleString()}</span>
                        </div>

                        {isClickable && (
                          <button
                            onClick={() => navigate(`/staff/table/${table.id}`)}
                            className="w-full mt-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                            style={{ fontSize: "12px", fontWeight: 600 }}
                          >
                            View Order
                            <ChevronRight size={13} />
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="py-4 text-center">
                        <p className="text-gray-600" style={{ fontSize: "12px" }}>No active order</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
