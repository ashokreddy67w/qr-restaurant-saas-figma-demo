import { useState } from "react";
import { useNavigate } from "react-router";
import { QrCode, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("admin@qrmenu.com");
  const [password, setPassword] = useState("admin123");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8"
        >
          {/* Back */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            <span style={{ fontSize: "14px" }}>Back to home</span>
          </button>

          {/* Icon */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center shadow-md">
              <QrCode size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-gray-900" style={{ fontSize: "22px", fontWeight: 800 }}>Platform Admin</h1>
              <p className="text-gray-400" style={{ fontSize: "13px" }}>Sign in to manage the platform</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={(e) => { e.preventDefault(); navigate("/admin/dashboard"); }} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "14px", fontWeight: 500 }}>
                Email / Username
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@qrmenu.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "15px" }}
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "14px", fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                  style={{ fontSize: "15px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-colors shadow-md hover:shadow-lg"
              style={{ fontSize: "15px", fontWeight: 600 }}
            >
              Sign In to Admin Panel
            </button>
          </form>

          <div className="mt-6 p-4 bg-purple-50 rounded-xl border border-purple-100">
            <p className="text-purple-700" style={{ fontSize: "12px", fontWeight: 500 }}>Demo Credentials</p>
            <p className="text-purple-600" style={{ fontSize: "12px" }}>Email: admin@qrmenu.com</p>
            <p className="text-purple-600" style={{ fontSize: "12px" }}>Password: admin123</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
