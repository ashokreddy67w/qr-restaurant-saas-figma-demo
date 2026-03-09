import { useNavigate, useParams } from "react-router";
import { ArrowLeft, MapPin, Globe, Link2, Copy, ToggleLeft, ToggleRight, ExternalLink, Phone, Mail, Table2, ShoppingBag } from "lucide-react";
import { mockRestaurants } from "../../data/mockData";
import { useState } from "react";
import { motion } from "motion/react";

export function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = mockRestaurants.find((r) => r.id === id) || mockRestaurants[0];
  const [status, setStatus] = useState(restaurant.status);
  const [copied, setCopied] = useState("");

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div className="p-8 max-w-4xl">
      {/* Back */}
      <button
        onClick={() => navigate("/admin/restaurants")}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        <span style={{ fontSize: "14px" }}>Back to restaurants</span>
      </button>

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center shadow-sm border border-orange-200">
            <span style={{ fontSize: "28px" }}>🍽</span>
          </div>
          <div>
            <h1 className="text-gray-900" style={{ fontSize: "26px", fontWeight: 800 }}>{restaurant.name}</h1>
            <div className="flex items-center gap-1.5 text-gray-500 mt-1">
              <MapPin size={14} />
              <span style={{ fontSize: "14px" }}>{restaurant.location}</span>
            </div>
          </div>
        </div>

        {/* Status Toggle */}
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1.5 rounded-full ${
            status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
          }`} style={{ fontSize: "13px", fontWeight: 600 }}>
            {status === "active" ? "● Active" : "● Inactive"}
          </span>
          <button
            onClick={() => setStatus(status === "active" ? "inactive" : "active")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            {status === "active"
              ? <ToggleRight size={20} className="text-green-500" />
              : <ToggleLeft size={20} className="text-gray-400" />
            }
            <span style={{ fontSize: "13px", fontWeight: 500 }}>
              {status === "active" ? "Suspend" : "Activate"}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="col-span-2 space-y-5">
          {/* Restaurant Info Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-gray-900 mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>Restaurant Information</h2>
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: "Restaurant Name", value: restaurant.name, icon: null },
                { label: "City", value: restaurant.city, icon: MapPin },
                { label: "Area", value: restaurant.area, icon: MapPin },
                { label: "Owner Name", value: restaurant.owner, icon: null },
                { label: "Phone", value: restaurant.phone, icon: Phone },
                { label: "Email", value: restaurant.email, icon: Mail },
              ].map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.label}>
                    <p className="text-gray-400 mb-1" style={{ fontSize: "12px", fontWeight: 500 }}>{field.label}</p>
                    <div className="flex items-center gap-1.5">
                      {Icon && <Icon size={13} className="text-gray-400" />}
                      <p className="text-gray-900" style={{ fontSize: "14px", fontWeight: 500 }}>{field.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Platform URLs */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-gray-900 mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>Platform URLs</h2>
            <div className="space-y-4">
              {[
                { label: "Restaurant Slug", value: restaurant.slug, prefix: "/", icon: Link2 },
                { label: "Platform URL", value: restaurant.platformUrl, icon: Globe },
                ...(restaurant.customDomain ? [{ label: "Custom Domain", value: restaurant.customDomain, icon: ExternalLink }] : []),
              ].map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.label}>
                    <p className="text-gray-400 mb-2" style={{ fontSize: "12px", fontWeight: 500 }}>{field.label}</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-100">
                      <Icon size={14} className="text-gray-400 flex-shrink-0" />
                      <span className="flex-1 text-gray-700 truncate" style={{ fontSize: "13px", fontFamily: "monospace" }}>
                        {field.value}
                      </span>
                      <button
                        onClick={() => handleCopy(field.value, field.label)}
                        className="text-gray-400 hover:text-purple-500 transition-colors p-1 rounded"
                      >
                        {copied === field.label ? (
                          <span className="text-green-500" style={{ fontSize: "11px", fontWeight: 600 }}>Copied!</span>
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-5">
          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Quick Stats</h2>
            <div className="space-y-4">
              {[
                { label: "Tables", value: restaurant.tables, icon: Table2, color: "text-blue-500" },
                { label: "Today's Orders", value: restaurant.todayOrders, icon: ShoppingBag, color: "text-orange-500" },
                { label: "Added On", value: restaurant.addedDate, icon: null, color: "text-gray-400" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-2">
                      {Icon && <Icon size={15} className={stat.color} />}
                      <span className="text-gray-500" style={{ fontSize: "13px" }}>{stat.label}</span>
                    </div>
                    <span className="text-gray-900" style={{ fontSize: "14px", fontWeight: 600 }}>{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Danger zone */}
          <div className="bg-white rounded-2xl border border-red-100 p-5">
            <h2 className="text-red-500 mb-4" style={{ fontSize: "16px", fontWeight: 700 }}>Danger Zone</h2>
            <p className="text-gray-500 mb-4" style={{ fontSize: "13px" }}>Permanently remove this restaurant from the platform.</p>
            <button className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-500 border border-red-200 rounded-xl transition-colors"
              style={{ fontSize: "13px", fontWeight: 600 }}>
              Remove Restaurant
            </button>
          </div>

          {/* Added on */}
          <div className="bg-purple-50 rounded-2xl border border-purple-100 p-5 text-center">
            <p className="text-purple-400 mb-1" style={{ fontSize: "12px" }}>Added to platform</p>
            <p className="text-purple-700" style={{ fontSize: "18px", fontWeight: 700 }}>{restaurant.addedDate}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
