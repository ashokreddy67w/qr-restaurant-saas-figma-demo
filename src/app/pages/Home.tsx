import { useNavigate } from "react-router";
import { Shield, Store, ChefHat, Smartphone, ArrowRight, QrCode } from "lucide-react";
import { motion } from "motion/react";

const roles = [
  {
    id: "admin",
    title: "Platform Admin",
    subtitle: "Manage all restaurants",
    description: "Verify restaurants, monitor platform activity, and manage onboarding.",
    icon: Shield,
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-200",
    device: "Desktop",
    path: "/admin/login",
  },
  {
    id: "owner",
    title: "Restaurant Owner",
    subtitle: "Manage your restaurant",
    description: "Control menu, tables, billing, reports, and theme customization.",
    icon: Store,
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    textColor: "text-orange-600",
    borderColor: "border-orange-200",
    device: "Desktop",
    path: "/owner/login",
  },
  {
    id: "staff",
    title: "Restaurant Staff",
    subtitle: "Manage tables & kitchen",
    description: "Staff dashboard, kitchen display board, floor view with table map, and per-table order management.",
    icon: ChefHat,
    color: "bg-green-500",
    lightColor: "bg-green-50",
    textColor: "text-green-600",
    borderColor: "border-green-200",
    device: "Tablet / Mobile",
    path: "/staff/login",
  },
  {
    id: "customer",
    title: "Customer",
    subtitle: "Order from your table",
    description: "Browse menu, add to cart, place orders and track status.",
    icon: Smartphone,
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
    device: "Mobile Web",
    path: "/customer/spice-garden?table=5",
  },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-sm">
              <QrCode size={20} className="text-white" />
            </div>
            <div>
              <p className="text-gray-900" style={{ fontWeight: 700, fontSize: "18px" }}>QRMenu</p>
              <p className="text-gray-400" style={{ fontSize: "11px" }}>Multi-Restaurant Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full" style={{ fontSize: "12px", fontWeight: 500 }}>
              ● Live Demo
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
            <span className="text-orange-600" style={{ fontSize: "13px", fontWeight: 500 }}>
              Frontend Prototype · All data is mocked
            </span>
          </div>
          <h1 className="text-gray-900 mb-4" style={{ fontSize: "48px", fontWeight: 800, lineHeight: 1.1 }}>
            QR-Based Restaurant<br />
            <span className="text-orange-500">Ordering Platform</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto" style={{ fontSize: "18px", lineHeight: 1.6 }}>
            A complete multi-role system for restaurants — from platform management to customer ordering.
          </p>
        </motion.div>
      </section>

      {/* Role Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="mb-8 text-center">
          <p className="text-gray-500" style={{ fontSize: "15px" }}>Select a role to explore the UI</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <motion.button
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => navigate(role.path)}
                className={`group text-left bg-white rounded-2xl border-2 ${role.borderColor} p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 ${role.lightColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={26} className={role.textColor} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-gray-900" style={{ fontSize: "18px", fontWeight: 700 }}>{role.title}</h3>
                      <span className={`px-2 py-0.5 ${role.lightColor} ${role.textColor} rounded-full`} style={{ fontSize: "11px", fontWeight: 500 }}>
                        {role.device}
                      </span>
                    </div>
                    <p className={`${role.textColor} mb-2`} style={{ fontSize: "13px", fontWeight: 500 }}>{role.subtitle}</p>
                    <p className="text-gray-500" style={{ fontSize: "14px", lineHeight: 1.5 }}>{role.description}</p>
                  </div>
                  <ArrowRight size={20} className={`${role.textColor} opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 flex-shrink-0 mt-1`} />
                </div>

                {/* Screens count */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4">
                  {role.id === "admin" && (
                    <>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>5 screens</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>Login · Dashboard · Search · Details · Onboarding</span>
                    </>
                  )}
                  {role.id === "owner" && (
                    <>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>7 screens</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>Dashboard · Menu · Tables · Billing · Reports · Theme</span>
                    </>
                  )}
                  {role.id === "staff" && (
                    <>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>5 screens</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>Login · Dashboard · Kitchen · Floor View · Table Orders</span>
                    </>
                  )}
                  {role.id === "customer" && (
                    <>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>6 screens</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-gray-400" style={{ fontSize: "12px" }}>Entry · Menu · Cart · Order Status · Closed</span>
                    </>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 grid grid-cols-3 gap-4"
        >
          {[
            { label: "Total Screens", value: "25+" },
            { label: "User Roles", value: "4" },
            { label: "Platform Type", value: "Multi-tenant" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5 text-center">
              <p className="text-orange-500" style={{ fontSize: "28px", fontWeight: 800 }}>{stat.value}</p>
              <p className="text-gray-500" style={{ fontSize: "13px" }}>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}