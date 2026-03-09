import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, CheckCircle2, Wand2 } from "lucide-react";
import { motion } from "motion/react";

export function RestaurantOnboarding() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    ownerName: "",
    phone: "",
    email: "",
    city: "",
    area: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const slugPreview = form.name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "-")
    .trim();

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate("/admin/restaurants"), 2500);
  };

  if (submitted) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={40} className="text-green-500" />
          </div>
          <h2 className="text-gray-900 mb-2" style={{ fontSize: "24px", fontWeight: 800 }}>Restaurant Created!</h2>
          <p className="text-gray-500" style={{ fontSize: "15px" }}>Redirecting to restaurant list...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl">
      {/* Back */}
      <button
        onClick={() => navigate("/admin/restaurants")}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        <span style={{ fontSize: "14px" }}>Back to restaurants</span>
      </button>

      <div className="mb-8">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Add New Restaurant</h1>
        <p className="text-gray-500" style={{ fontSize: "15px" }}>Register a new restaurant on the platform</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Restaurant Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-gray-900 mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>Restaurant Details</h2>
          <div className="grid grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Restaurant Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="e.g. The Spice Garden"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>

            {/* Slug preview */}
            {slugPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="col-span-2"
              >
                <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl border border-purple-100">
                  <Wand2 size={16} className="text-purple-500" />
                  <div>
                    <p className="text-purple-700" style={{ fontSize: "12px", fontWeight: 500 }}>Auto-generated Slug</p>
                    <p className="text-purple-900" style={{ fontSize: "15px", fontWeight: 600, fontFamily: "monospace" }}>
                      order.platform.com/<span className="text-purple-500">{slugPreview}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Owner Name *</label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => handleChange("ownerName", e.target.value)}
                placeholder="Full name"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Phone *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+91 98765 43210"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="owner@restaurant.com"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Location */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-gray-900 mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>Location</h2>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>City *</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
                placeholder="e.g. Mumbai"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Area *</label>
              <input
                type="text"
                value={form.area}
                onChange={(e) => handleChange("area", e.target.value)}
                placeholder="e.g. Andheri West"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                style={{ fontSize: "14px" }}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Full Address</label>
              <textarea
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="Street address, building name..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all resize-none"
                style={{ fontSize: "14px" }}
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/restaurants")}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ fontSize: "14px", fontWeight: 500 }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-colors shadow-md"
            style={{ fontSize: "15px", fontWeight: 600 }}
          >
            Create & Onboard Restaurant
          </button>
        </div>
      </form>
    </div>
  );
}
