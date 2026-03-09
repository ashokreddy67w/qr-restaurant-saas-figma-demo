import { useState } from "react";
import { Receipt, CheckCircle2, ChevronDown } from "lucide-react";
import { mockTables, mockBillingOrders } from "../../data/mockData";
import { motion, AnimatePresence } from "motion/react";

export function BillingScreen() {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [closedTables, setClosedTables] = useState<string[]>([]);

  const occupiedTables = mockTables.filter((t) => t.status === "occupied");
  const selectedTable = mockTables.find((t) => t.id === selectedTableId);
  const billing = selectedTableId ? mockBillingOrders[selectedTableId as keyof typeof mockBillingOrders] : null;

  const subtotal = billing
    ? billing.orders.reduce((sum, order) =>
        sum + order.items.reduce((s, item) => s + item.price * item.quantity, 0), 0)
    : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const handleCloseTable = () => {
    if (selectedTableId) {
      setClosedTables((prev) => [...prev, selectedTableId]);
      setSelectedTableId(null);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Billing</h1>
        <p className="text-gray-500" style={{ fontSize: "15px" }}>Select a table to generate bill</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Table selector */}
        <div className="col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Occupied Tables</h2>
            <div className="space-y-2">
              {occupiedTables.map((table) => {
                const isClosed = closedTables.includes(table.id);
                return (
                  <button
                    key={table.id}
                    onClick={() => !isClosed && setSelectedTableId(table.id)}
                    disabled={isClosed}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
                      isClosed
                        ? "bg-green-50 border border-green-100 opacity-70 cursor-not-allowed"
                        : selectedTableId === table.id
                        ? "bg-orange-50 border-2 border-orange-300"
                        : "bg-gray-50 border border-gray-100 hover:bg-orange-50 hover:border-orange-200"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isClosed ? "bg-green-100" : selectedTableId === table.id ? "bg-orange-100" : "bg-white border border-gray-200"
                    }`}>
                      {isClosed
                        ? <CheckCircle2 size={18} className="text-green-500" />
                        : <span className="text-gray-700" style={{ fontSize: "13px", fontWeight: 700 }}>T{table.number}</span>
                      }
                    </div>
                    <div>
                      <p className={`${isClosed ? "text-green-600" : "text-gray-900"}`} style={{ fontSize: "14px", fontWeight: 600 }}>
                        Table {table.number}
                      </p>
                      <p className="text-gray-400" style={{ fontSize: "12px" }}>
                        {isClosed ? "Closed" : table.activeOrder}
                      </p>
                    </div>
                    {!isClosed && (
                      <ChevronDown size={14} className={`ml-auto ${selectedTableId === table.id ? "text-orange-400 -rotate-90" : "text-gray-300"} transition-transform`} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bill Detail */}
        <div className="col-span-2">
          <AnimatePresence mode="wait">
            {!selectedTableId ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl border border-gray-100 p-16 flex flex-col items-center justify-center h-full"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4">
                  <Receipt size={28} className="text-orange-300" />
                </div>
                <p className="text-gray-900 mb-1" style={{ fontSize: "18px", fontWeight: 700 }}>Select a Table</p>
                <p className="text-gray-400" style={{ fontSize: "14px" }}>Choose an occupied table to view and generate bill</p>
              </motion.div>
            ) : billing ? (
              <motion.div
                key={selectedTableId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              >
                {/* Bill header */}
                <div className="bg-orange-500 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100" style={{ fontSize: "13px" }}>Bill for</p>
                      <p className="text-white" style={{ fontSize: "20px", fontWeight: 800 }}>Table {selectedTable?.number}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-orange-100" style={{ fontSize: "13px" }}>The Spice Garden</p>
                      <p className="text-orange-100" style={{ fontSize: "12px" }}>March 2, 2026</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Order items */}
                  {billing.orders.map((order) => (
                    <div key={order.id} className="mb-5">
                      <p className="text-gray-400 mb-3" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        {order.id}
                      </p>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50">
                            <div className="flex items-center gap-3">
                              <span className="w-7 h-7 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center" style={{ fontSize: "12px", fontWeight: 600 }}>
                                {item.quantity}
                              </span>
                              <span className="text-gray-700" style={{ fontSize: "14px" }}>{item.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-gray-400" style={{ fontSize: "13px" }}>₹{item.price} × {item.quantity}</span>
                              <span className="text-gray-900" style={{ fontSize: "14px", fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Totals */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500" style={{ fontSize: "14px" }}>Subtotal</span>
                      <span className="text-gray-700" style={{ fontSize: "14px" }}>₹{subtotal}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500" style={{ fontSize: "14px" }}>GST (5%)</span>
                      <span className="text-gray-700" style={{ fontSize: "14px" }}>₹{tax}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-gray-900" style={{ fontSize: "16px", fontWeight: 700 }}>Total</span>
                      <span className="text-orange-500" style={{ fontSize: "20px", fontWeight: 800 }}>₹{total}</span>
                    </div>
                  </div>

                  {/* Close table */}
                  <button
                    onClick={handleCloseTable}
                    className="w-full mt-4 py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-md"
                    style={{ fontSize: "15px", fontWeight: 600 }}
                  >
                    Close Table & Mark Paid
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="no-orders"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl border border-gray-100 p-12 flex flex-col items-center justify-center"
              >
                <p className="text-gray-400" style={{ fontSize: "14px" }}>No orders found for this table</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
