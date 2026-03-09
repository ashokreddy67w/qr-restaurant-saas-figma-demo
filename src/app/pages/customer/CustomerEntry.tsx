import { useNavigate, useSearchParams } from "react-router";
import { UtensilsCrossed, MapPin, Table2, QrCode, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function CustomerEntry() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tableNum = params.get("table") || "5";

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-500 to-orange-600 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* QR Success icon */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <QrCode size={36} className="text-orange-500" />
            </motion.div>
            <p className="text-orange-100" style={{ fontSize: "14px" }}>QR Code Scanned Successfully</p>
          </div>

          {/* Restaurant Card */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl">
            {/* Restaurant Logo */}
            <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "30px" }}>🍽</span>
              </div>
              <div>
                <h1 className="text-gray-900" style={{ fontSize: "20px", fontWeight: 800 }}>The Spice Garden</h1>
                <div className="flex items-center gap-1.5 text-gray-400 mt-1">
                  <MapPin size={13} />
                  <span style={{ fontSize: "13px" }}>Mumbai, Andheri West</span>
                </div>
              </div>
            </div>

            {/* Table Info */}
            <div className="flex items-center gap-3 mb-6 p-4 bg-orange-50 rounded-2xl border border-orange-100">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Table2 size={20} className="text-white" />
              </div>
              <div>
                <p className="text-gray-500" style={{ fontSize: "12px" }}>You are seated at</p>
                <p className="text-gray-900" style={{ fontSize: "20px", fontWeight: 800 }}>Table {tableNum}</p>
              </div>
            </div>

            {/* Info items */}
            <div className="space-y-3 mb-6">
              {[
                { icon: "🕐", label: "Kitchen hours", value: "11 AM – 11 PM" },
                { icon: "📞", label: "Need help?", value: "Call staff" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span style={{ fontSize: "16px" }}>{item.icon}</span>
                  <span className="text-gray-400" style={{ fontSize: "13px" }}>{item.label}:</span>
                  <span className="text-gray-700" style={{ fontSize: "13px", fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate(`/customer/spice-garden/menu?table=${tableNum}`)}
              className="w-full flex items-center justify-between px-5 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-98"
            >
              <div className="flex items-center gap-3">
                <UtensilsCrossed size={22} />
                <div className="text-left">
                  <p style={{ fontSize: "16px", fontWeight: 700 }}>View Menu</p>
                  <p style={{ fontSize: "12px", opacity: 0.8 }}>Browse and order food</p>
                </div>
              </div>
              <ChevronRight size={22} />
            </button>
          </div>

          <p className="text-center text-orange-200 mt-6" style={{ fontSize: "12px" }}>
            Powered by QRMenu Platform
          </p>
        </motion.div>
      </div>
    </div>
  );
}
