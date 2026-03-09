import { NavLink, Outlet, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Store,
  PlusSquare,
  LogOut,
  ChevronRight,
  Settings,
  Bell,
} from "lucide-react";

export function AdminLayout() {
  const navigate = useNavigate();

  const navItems = [
    { to: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/restaurants", icon: Store, label: "Restaurants" },
    { to: "/admin/onboarding", icon: PlusSquare, label: "Add Restaurant" },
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
              <p className="text-gray-900 text-sm" style={{ fontWeight: 700 }}>QRMenu</p>
              <p className="text-gray-400" style={{ fontSize: "11px" }}>Platform Admin</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4">
          <p className="text-gray-400 px-3 mb-2" style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Management</p>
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
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
              <span className="text-orange-600" style={{ fontSize: "13px", fontWeight: 700 }}>A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 truncate" style={{ fontSize: "13px", fontWeight: 600 }}>Super Admin</p>
              <p className="text-gray-400 truncate" style={{ fontSize: "11px" }}>admin@qrmenu.com</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/admin/login")}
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
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <Settings size={18} />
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
