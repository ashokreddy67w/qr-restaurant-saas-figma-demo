import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { CheckCircle2, Clock, ChefHat, Utensils, ArrowLeft, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

type StatusType = "confirmed" | "preparing" | "served";

const statusSteps: { key: StatusType; label: string; subtitle: string; icon: React.ElementType }[] = [
  { key: "confirmed", label: "Order Confirmed", subtitle: "Your order has been received", icon: CheckCircle2 },
  { key: "preparing", label: "Being Prepared", subtitle: "Kitchen is working on your order", icon: ChefHat },
  { key: "served", label: "Served!", subtitle: "Your food is ready, enjoy!", icon: Utensils },
];

export function OrderStatus() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tableNum = params.get("table") || "5";
  const orderId = `ORD-${String(Math.floor(Math.random() * 900) + 100)}`;

  const [currentStatus, setCurrentStatus] = useState<StatusType>("confirmed");

  // Simulate status progression
  useEffect(() => {
    const t1 = setTimeout(() => setCurrentStatus("preparing"), 3000);
    const t2 = setTimeout(() => setCurrentStatus("served"), 8000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const currentIndex = statusSteps.findIndex((s) => s.key === currentStatus);

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate(`/customer/spice-garden/menu?table=${tableNum}`)}
          className="p-1.5 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Order Status</h1>
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Table {tableNum}</p>
        </div>
      </div>

      <div className="p-5">
        {/* Order ID Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5 text-center">
          <p className="text-gray-400 mb-1" style={{ fontSize: "12px", fontWeight: 500 }}>ORDER ID</p>
          <p className="text-gray-900" style={{ fontSize: "22px", fontWeight: 800 }}>{orderId}</p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${currentStatus === "served" ? "bg-green-500" : "bg-orange-500"}`} />
            <span style={{ fontSize: "13px", color: currentStatus === "served" ? "#22c55e" : "#f97316", fontWeight: 600 }}>
              {currentStatus === "served" ? "Ready!" : "In Progress"}
            </span>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5">
          <h2 className="text-gray-900 mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>Order Timeline</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-100" />
            <div
              className="absolute left-6 top-6 w-0.5 bg-orange-400 transition-all duration-1000"
              style={{ height: `${(currentIndex / (statusSteps.length - 1)) * 100}%` }}
            />

            <div className="space-y-8">
              {statusSteps.map((step, i) => {
                const isCompleted = i <= currentIndex;
                const isCurrent = i === currentIndex;
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className="relative flex items-start gap-5"
                  >
                    {/* Icon */}
                    <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                      isCompleted
                        ? "bg-orange-500 shadow-md"
                        : "bg-gray-100"
                    }`}>
                      <Icon
                        size={20}
                        className={isCompleted ? "text-white" : "text-gray-300"}
                      />
                      {isCurrent && currentStatus !== "served" && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 rounded-full animate-ping opacity-70" />
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 pt-2">
                      <p className={isCompleted ? "text-gray-900" : "text-gray-400"} style={{ fontSize: "15px", fontWeight: 700 }}>
                        {step.label}
                      </p>
                      <p className={isCompleted ? "text-gray-500" : "text-gray-300"} style={{ fontSize: "12px" }}>
                        {step.subtitle}
                      </p>
                      {isCurrent && (
                        <div className="flex items-center gap-1.5 mt-1">
                          <Clock size={12} className="text-orange-500" />
                          <span className="text-orange-500" style={{ fontSize: "12px", fontWeight: 500 }}>
                            {currentStatus === "confirmed" ? "Just now" : currentStatus === "preparing" ? "~5-10 mins" : "Done!"}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5">
          <h2 className="text-gray-900 mb-3" style={{ fontSize: "16px", fontWeight: 700 }}>Your Order</h2>
          <div className="space-y-2">
            {[
              { name: "Paneer Tikka", qty: 2, price: 560 },
              { name: "Butter Chicken", qty: 1, price: 420 },
              { name: "Fresh Lime Soda", qty: 2, price: 200 },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center" style={{ fontSize: "11px", fontWeight: 700 }}>
                    {item.qty}
                  </span>
                  <span className="text-gray-700" style={{ fontSize: "13px" }}>{item.name}</span>
                </div>
                <span className="text-gray-900" style={{ fontSize: "13px", fontWeight: 600 }}>₹{item.price}</span>
              </div>
            ))}
            <div className="flex justify-between pt-2">
              <span className="text-gray-900" style={{ fontSize: "14px", fontWeight: 700 }}>Total</span>
              <span className="text-orange-500" style={{ fontSize: "16px", fontWeight: 800 }}>₹1,238</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => navigate(`/customer/spice-garden/menu?table=${tableNum}`)}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl transition-colors"
            style={{ fontSize: "15px", fontWeight: 600 }}
          >
            <Utensils size={18} />
            Add More Items
          </button>
          <button
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl transition-colors"
            style={{ fontSize: "14px", fontWeight: 500 }}
          >
            <RefreshCw size={16} />
            Refresh Status
          </button>
        </div>
      </div>
    </div>
  );
}
