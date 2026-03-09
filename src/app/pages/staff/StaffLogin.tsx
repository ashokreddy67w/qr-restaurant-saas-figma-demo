import { useState } from "react";
import { useNavigate } from "react-router";
import { ChefHat, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export function StaffLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("kitchen1");
  const [pin, setPin] = useState("1234");

  const handlePinClick = (digit: string) => {
    if (digit === "←") {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      if (newPin.length === 4) {
        setTimeout(() => navigate("/staff/dashboard"), 400);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-800 rounded-3xl border border-gray-700 p-8"
        >
          {/* Back */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-300 mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            <span style={{ fontSize: "14px" }}>Back to home</span>
          </button>

          {/* Icon */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <ChefHat size={28} className="text-white" />
            </div>
            <h1 className="text-white" style={{ fontSize: "22px", fontWeight: 800 }}>Kitchen Staff</h1>
            <p className="text-gray-400" style={{ fontSize: "13px" }}>Enter your PIN to continue</p>
          </div>

          {/* Username */}
          <div className="mb-6">
            <label className="block text-gray-400 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Staff Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username or mobile"
              className="w-full px-4 py-3 rounded-xl bg-gray-700 border border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
              style={{ fontSize: "15px" }}
            />
          </div>

          {/* PIN Display */}
          <div className="flex items-center justify-center gap-4 mb-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  pin.length > i
                    ? "bg-green-500 border-green-500"
                    : "bg-gray-700 border-gray-600"
                }`}
              >
                {pin.length > i && (
                  <div className="w-3 h-3 bg-white rounded-full" />
                )}
              </div>
            ))}
          </div>

          {/* Numpad */}
          <div className="grid grid-cols-3 gap-3">
            {["1","2","3","4","5","6","7","8","9","","0","←"].map((digit) => (
              <button
                key={digit}
                onClick={() => digit && handlePinClick(digit)}
                disabled={!digit}
                className={`h-14 rounded-xl text-white transition-all ${
                  !digit
                    ? "opacity-0 cursor-default"
                    : digit === "←"
                    ? "bg-gray-700 hover:bg-gray-600 active:bg-gray-500"
                    : "bg-gray-700 hover:bg-gray-600 active:bg-green-500"
                }`}
                style={{ fontSize: digit === "←" ? "18px" : "20px", fontWeight: 600 }}
              >
                {digit}
              </button>
            ))}
          </div>

          {/* Manual login */}
          <button
            onClick={() => navigate("/staff/dashboard")}
            className="w-full mt-5 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            Sign In
          </button>

          <div className="mt-4 p-3 bg-gray-700 rounded-xl text-center">
            <p className="text-gray-400" style={{ fontSize: "12px" }}>Demo: Username: kitchen1 · PIN: 1234</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}