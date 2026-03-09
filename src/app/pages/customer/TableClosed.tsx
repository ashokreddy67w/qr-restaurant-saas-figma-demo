import { useNavigate } from "react-router";
import { AlertTriangle, PhoneCall, RotateCcw } from "lucide-react";
import { motion } from "motion/react";

export function TableClosed() {
  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full text-center"
      >
        {/* Icon */}
        <div className="w-24 h-24 bg-red-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={40} className="text-red-500" />
        </div>

        <h1 className="text-gray-900 mb-3" style={{ fontSize: "24px", fontWeight: 800 }}>Table is Closed</h1>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6 text-left">
          <p className="text-gray-700 mb-4" style={{ fontSize: "16px", lineHeight: 1.6, textAlign: "center" }}>
            This table has been closed.<br />
            <span className="text-gray-500" style={{ fontSize: "14px" }}>Please contact staff for assistance.</span>
          </p>

          <div className="space-y-3">
            {[
              { icon: "🪑", text: "Ask staff to reopen your table" },
              { icon: "🔄", text: "Scan QR code from another table" },
              { icon: "📞", text: "Call the restaurant directly" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <span style={{ fontSize: "20px" }}>{item.icon}</span>
                <span className="text-gray-600" style={{ fontSize: "13px" }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl transition-colors shadow-md"
            style={{ fontSize: "15px", fontWeight: 600 }}>
            <PhoneCall size={18} />
            Call Staff
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl transition-colors"
            style={{ fontSize: "14px", fontWeight: 500 }}>
            <RotateCcw size={16} />
            Try Again
          </button>
        </div>

        <p className="text-gray-400 mt-6" style={{ fontSize: "12px" }}>
          Powered by QRMenu Platform
        </p>
      </motion.div>
    </div>
  );
}
