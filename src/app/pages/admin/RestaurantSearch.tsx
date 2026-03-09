import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, MapPin, ChevronRight, SlidersHorizontal, Store } from "lucide-react";
import { mockRestaurants } from "../../data/mockData";
import { motion, AnimatePresence } from "motion/react";

const cities = ["All Cities", "Mumbai", "Bangalore", "Delhi", "Pune", "Chennai"];
const areas: Record<string, string[]> = {
  "All Cities": ["All Areas"],
  Mumbai: ["All Areas", "Andheri West", "Bandra", "Worli"],
  Bangalore: ["All Areas", "Koramangala", "Indiranagar", "Whitefield"],
  Delhi: ["All Areas", "Connaught Place", "South Extension", "Lajpat Nagar"],
  Pune: ["All Areas", "Baner", "Kothrud", "Viman Nagar"],
  Chennai: ["All Areas", "T. Nagar", "Anna Nagar", "Adyar"],
};

export function RestaurantSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All Cities");
  const [area, setArea] = useState("All Areas");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockRestaurants.filter((r) => {
    const matchesQuery = r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.location.toLowerCase().includes(query.toLowerCase());
    const matchesCity = city === "All Cities" || r.city === city;
    const matchesArea = area === "All Areas" || r.area === area;
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesQuery && matchesCity && matchesArea && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Restaurants</h1>
        <p className="text-gray-500" style={{ fontSize: "15px" }}>Search and verify restaurants on the platform</p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
        <div className="flex gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by restaurant name or location..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
              style={{ fontSize: "14px" }}
            />
          </div>

          {/* City filter */}
          <select
            value={city}
            onChange={(e) => { setCity(e.target.value); setArea("All Areas"); }}
            className="px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-purple-400 text-gray-700 cursor-pointer"
            style={{ fontSize: "14px" }}
          >
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Area filter */}
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-purple-400 text-gray-700 cursor-pointer"
            style={{ fontSize: "14px" }}
          >
            {(areas[city] || ["All Areas"]).map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>

          {/* Status filter */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {[
              { value: "all", label: "All" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  statusFilter === opt.value
                    ? "bg-white text-purple-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                style={{ fontSize: "13px", fontWeight: statusFilter === opt.value ? 600 : 400 }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <SlidersHorizontal size={14} className="text-gray-400" />
          <span className="text-gray-400" style={{ fontSize: "13px" }}>
            Showing {filtered.length} of {mockRestaurants.length} restaurants
          </span>
        </div>
      </div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl border border-gray-100 p-16 text-center"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Store size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-900 mb-2" style={{ fontSize: "18px", fontWeight: 700 }}>Restaurant not found</p>
            <p className="text-gray-400" style={{ fontSize: "14px" }}>
              This restaurant is not registered on the platform.
            </p>
            <button
              onClick={() => navigate("/admin/onboarding")}
              className="mt-4 px-5 py-2.5 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              Add Restaurant
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
          >
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100">
              <div className="col-span-4"><span className="text-gray-400" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Restaurant</span></div>
              <div className="col-span-3"><span className="text-gray-400" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Location</span></div>
              <div className="col-span-2"><span className="text-gray-400" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Owner</span></div>
              <div className="col-span-2"><span className="text-gray-400" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</span></div>
              <div className="col-span-1"></div>
            </div>

            {filtered.map((r, i) => (
              <motion.button
                key={r.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => navigate(`/admin/restaurants/${r.id}`)}
                className="w-full grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-50 hover:bg-purple-50 transition-colors text-left group last:border-b-0"
              >
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span style={{ fontSize: "16px" }}>🍽</span>
                  </div>
                  <div>
                    <p className="text-gray-900" style={{ fontSize: "14px", fontWeight: 600 }}>{r.name}</p>
                    <p className="text-gray-400" style={{ fontSize: "12px" }}>/{r.slug}</p>
                  </div>
                </div>
                <div className="col-span-3 flex items-center">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <MapPin size={13} className="text-gray-400" />
                    <span style={{ fontSize: "13px" }}>{r.location}</span>
                  </div>
                </div>
                <div className="col-span-2 flex items-center">
                  <span className="text-gray-600" style={{ fontSize: "13px" }}>{r.owner}</span>
                </div>
                <div className="col-span-2 flex items-center">
                  <span className={`px-2.5 py-1 rounded-full ${
                    r.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`} style={{ fontSize: "12px", fontWeight: 500 }}>
                    {r.status === "active" ? "● Active" : "● Inactive"}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-end">
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-purple-400 transition-colors" />
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
