import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft, Users, Clock, CheckCircle2,
  Receipt, Trash2, ChefHat, AlertCircle,
  PhoneCall, Printer,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockTableOrders } from "../../data/mockData";

type KitchenStatus = "new" | "preparing" | "served";

const kitchenStatusConfig: Record<KitchenStatus, { label: string; badge: string; dot: string }> = {
  new: { label: "NEW", badge: "bg-blue-500/20 text-blue-400 border border-blue-500/30", dot: "bg-blue-400" },
  preparing: { label: "PREPARING", badge: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30", dot: "bg-yellow-400" },
  served: { label: "SERVED", badge: "bg-green-500/20 text-green-400 border border-green-500/30", dot: "bg-green-400" },
};

export function TableOrderView() {
  const navigate = useNavigate();
  const { tableId } = useParams<{ tableId: string }>();

  const original = mockTableOrders.find((o) => o.tableId === tableId);
  const [order, setOrder] = useState(original ? { ...original, items: original.items.map((i) => ({ ...i })) } : null);
  const [billConfirmed, setBillConfirmed] = useState(false);
  const [tableCleared, setTableCleared] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-white" style={{ fontSize: "18px", fontWeight: 700 }}>Table not found</p>
          <button onClick={() => navigate("/staff/floor")} className="mt-4 text-green-400 hover:text-green-300" style={{ fontSize: "14px" }}>
            ← Back to Floor View
          </button>
        </div>
      </div>
    );
  }

  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const serviceCharge = Math.round(subtotal * 0.1);
  const total = subtotal + gst + serviceCharge;

  const allServed = order.items.every((i) => i.kitchenStatus === "served");
  const servedCount = order.items.filter((i) => i.kitchenStatus === "served").length;

  const cycleItemStatus = (idx: number) => {
    setOrder((prev) => {
      if (!prev) return prev;
      const items = prev.items.map((item, i) => {
        if (i !== idx) return item;
        const next: KitchenStatus =
          item.kitchenStatus === "new" ? "preparing" :
          item.kitchenStatus === "preparing" ? "served" : "served";
        return { ...item, kitchenStatus: next };
      });
      return { ...prev, items };
    });
  };

  const markAllServed = () => {
    setOrder((prev) =>
      prev ? { ...prev, items: prev.items.map((i) => ({ ...i, kitchenStatus: "served" as KitchenStatus })) } : prev
    );
  };

  const requestBill = () => {
    setBillConfirmed(true);
    setOrder((prev) => prev ? { ...prev, billRequested: true } : prev);
  };

  const clearTable = () => {
    setTableCleared(true);
    setShowClearConfirm(false);
    setTimeout(() => navigate("/staff/floor"), 1200);
  };

  if (tableCleared) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-500 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={36} className="text-white" />
          </div>
          <p className="text-white" style={{ fontSize: "22px", fontWeight: 800 }}>Table {order.tableNumber} Cleared!</p>
          <p className="text-gray-400 mt-1" style={{ fontSize: "14px" }}>Returning to floor view…</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/staff/floor")}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={18} />
              <span style={{ fontSize: "14px" }}>Floor View</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-white" style={{ fontSize: "17px", fontWeight: 800 }}>T{order.tableNumber}</span>
              </div>
              <div>
                <p className="text-white" style={{ fontSize: "17px", fontWeight: 700 }}>Table {order.tableNumber}</p>
                <p className="text-gray-400" style={{ fontSize: "12px" }}>{order.orderId} · {order.placedAt}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {order.billRequested && (
              <div className="flex items-center gap-2 px-3 py-2 bg-orange-500/20 border border-orange-500/40 rounded-xl">
                <Receipt size={15} className="text-orange-400" />
                <span className="text-orange-400" style={{ fontSize: "13px", fontWeight: 600 }}>Bill Requested</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-700 rounded-xl">
              <Users size={14} className="text-gray-400" />
              <span className="text-gray-300" style={{ fontSize: "13px" }}>{order.guestCount} guests</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-700 rounded-xl">
              <Clock size={14} className="text-gray-400" />
              <span className="text-gray-300" style={{ fontSize: "13px" }}>{order.placedAt}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-6 p-6 max-w-5xl mx-auto">
        {/* Left: Order Items */}
        <div className="flex-1">
          {/* Progress bar */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400" style={{ fontSize: "13px" }}>Kitchen Progress</p>
              <p className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>{servedCount}/{order.items.length} served</p>
            </div>
            <div className="h-2.5 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(servedCount / order.items.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-green-500 rounded-full"
              />
            </div>
          </div>

          {/* Action quick buttons */}
          <div className="flex items-center gap-3 mb-4">
            {!allServed && (
              <button
                onClick={markAllServed}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors"
                style={{ fontSize: "13px", fontWeight: 600 }}
              >
                <ChefHat size={16} />
                Mark All Served
              </button>
            )}
            <button
              onClick={() => {}}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl transition-colors"
              style={{ fontSize: "13px", fontWeight: 600 }}
            >
              <PhoneCall size={16} />
              Call Waiter
            </button>
          </div>

          {/* Items list */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-700 flex items-center justify-between">
              <p className="text-white" style={{ fontSize: "15px", fontWeight: 700 }}>Order Items</p>
              <p className="text-gray-500" style={{ fontSize: "13px" }}>{order.items.length} items</p>
            </div>
            <div className="divide-y divide-gray-700/60">
              {order.items.map((item, idx) => {
                const statusCfg = kitchenStatusConfig[item.kitchenStatus];
                return (
                  <motion.div key={idx} layout className="px-5 py-4 flex items-start gap-4">
                    {/* Qty badge */}
                    <div className="w-9 h-9 bg-gray-700 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white" style={{ fontSize: "15px", fontWeight: 700 }}>{item.qty}</span>
                    </div>

                    {/* Item info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>{item.name}</p>
                      {item.notes && (
                        <p className="text-yellow-400 mt-0.5" style={{ fontSize: "12px" }}>📝 {item.notes}</p>
                      )}
                      <p className="text-gray-500 mt-0.5" style={{ fontSize: "13px" }}>₹{item.price} × {item.qty} = ₹{(item.price * item.qty).toLocaleString()}</p>
                    </div>

                    {/* Status & cycle */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span className={`px-2.5 py-1 rounded-xl ${statusCfg.badge}`} style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.04em" }}>
                        {statusCfg.label}
                      </span>
                      {item.kitchenStatus !== "served" && (
                        <button
                          onClick={() => cycleItemStatus(idx)}
                          className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl transition-colors"
                          style={{ fontSize: "11px", fontWeight: 600 }}
                        >
                          {item.kitchenStatus === "new" ? "→ Preparing" : "→ Served"}
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Bill Summary + Actions */}
        <div className="w-full md:w-72 space-y-4">
          {/* Bill */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-700 flex items-center gap-2">
              <Receipt size={16} className="text-gray-400" />
              <p className="text-white" style={{ fontSize: "15px", fontWeight: 700 }}>Bill Summary</p>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400" style={{ fontSize: "14px" }}>Subtotal</span>
                <span className="text-white" style={{ fontSize: "14px" }}>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400" style={{ fontSize: "14px" }}>GST (5%)</span>
                <span className="text-white" style={{ fontSize: "14px" }}>₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400" style={{ fontSize: "14px" }}>Service (10%)</span>
                <span className="text-white" style={{ fontSize: "14px" }}>₹{serviceCharge.toLocaleString()}</span>
              </div>
              <div className="pt-3 border-t border-gray-700 flex justify-between items-center">
                <span className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>Total</span>
                <span className="text-green-400" style={{ fontSize: "22px", fontWeight: 800 }}>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {!billConfirmed ? (
              <button
                onClick={requestBill}
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl flex items-center justify-center gap-2 transition-colors"
                style={{ fontSize: "15px", fontWeight: 700 }}
              >
                <Receipt size={18} />
                Request Bill
              </button>
            ) : (
              <div className="w-full py-3.5 bg-orange-500/20 border border-orange-500/40 text-orange-400 rounded-xl flex items-center justify-center gap-2">
                <CheckCircle2 size={18} />
                <span style={{ fontSize: "15px", fontWeight: 700 }}>Bill Sent to Table</span>
              </div>
            )}

            <button
              onClick={() => {}}
              className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl flex items-center justify-center gap-2 transition-colors"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              <Printer size={16} />
              Print KOT
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl flex items-center justify-center gap-2 transition-colors"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              <Trash2 size={16} />
              Clear Table
            </button>
          </div>

          {/* Table info */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 space-y-2">
            <p className="text-gray-500" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Table Info</p>
            <div className="flex justify-between">
              <span className="text-gray-400" style={{ fontSize: "13px" }}>Table</span>
              <span className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>#{order.tableNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400" style={{ fontSize: "13px" }}>Seats</span>
              <span className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>{order.seats}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400" style={{ fontSize: "13px" }}>Guests</span>
              <span className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>{order.guestCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400" style={{ fontSize: "13px" }}>Order ID</span>
              <span className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>{order.orderId}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Table Confirm Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-sm"
            >
              <div className="w-14 h-14 bg-red-500/20 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-400" />
              </div>
              <p className="text-white text-center mb-2" style={{ fontSize: "18px", fontWeight: 800 }}>Clear Table {order.tableNumber}?</p>
              <p className="text-gray-400 text-center mb-6" style={{ fontSize: "14px" }}>
                This will mark the table as available. Make sure the bill has been settled.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="py-3 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl transition-colors"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button
                  onClick={clearTable}
                  className="py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors"
                  style={{ fontSize: "14px", fontWeight: 700 }}
                >
                  Clear Table
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
