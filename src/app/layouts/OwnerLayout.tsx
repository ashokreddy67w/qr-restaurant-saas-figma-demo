import { NavLink, Outlet, useNavigate } from "react-router";
import {
  LayoutDashboard,
  UtensilsCrossed,
  QrCode,
  Receipt,
  BarChart3,
  Palette,
  LogOut,
  ChevronRight,
  Bell,
  Users,
} from "lucide-react";

export function OwnerLayout() {
  const navigate = useNavigate();

  const navItems = [
    { to: "/owner/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/owner/menu", icon: UtensilsCrossed, label: "Menu" },
    { to: "/owner/tables", icon: QrCode, label: "Tables & QR" },
    { to: "/owner/billing", icon: Receipt, label: "Billing" },
    { to: "/owner/reports", icon: BarChart3, label: "Reports" },
    { to: "/owner/theme", icon: Palette, label: "Theme" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-lg">🍽</span>
            </div>
            <div>
              <p className="text-gray-900 text-sm" style={{ fontWeight: 700 }}>The Spice Garden</p>
              <p className="text-gray-400" style={{ fontSize: "11px" }}>Restaurant Owner</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-gray-400 px-3 mb-2" style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Operations</p>
          <ul className="space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group ${
                      isActive
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={18} className={isActive ? "text-orange-500" : "text-gray-400 group-hover:text-gray-600"} />
                      <span style={{ fontSize: "14px", fontWeight: isActive ? 600 : 400 }}>{label}</span>
                      {isActive && <ChevronRight size={14} className="ml-auto text-orange-400" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-gray-400 px-3 mb-2" style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Team</p>
            <NavLink
              to="/owner/staff"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-150 group"
            >
              <Users size={18} className="text-gray-400 group-hover:text-gray-600" />
              <span style={{ fontSize: "14px" }}>Manage Staff</span>
            </NavLink>
          </div>
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
              <span className="text-orange-600" style={{ fontSize: "13px", fontWeight: 700 }}>R</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 truncate" style={{ fontSize: "13px", fontWeight: 600 }}>Rajesh Mehta</p>
              <p className="text-gray-400 truncate" style={{ fontSize: "11px" }}>Owner</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/owner/login")}
            className="flex items-center gap-2 w-full px-3 py-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            <span style={{ fontSize: "13px" }}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div />
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
