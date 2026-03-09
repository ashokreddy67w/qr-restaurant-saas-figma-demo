import { createBrowserRouter, Navigate } from "react-router";
import { Home } from "./pages/Home";
import { AdminLayout } from "./layouts/AdminLayout";
import { OwnerLayout } from "./layouts/OwnerLayout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { RestaurantSearch } from "./pages/admin/RestaurantSearch";
import { RestaurantDetails } from "./pages/admin/RestaurantDetails";
import { RestaurantOnboarding } from "./pages/admin/RestaurantOnboarding";
import { OwnerLogin } from "./pages/owner/OwnerLogin";
import { OwnerDashboard } from "./pages/owner/OwnerDashboard";
import { MenuManagement } from "./pages/owner/MenuManagement";
import { TableQRManagement } from "./pages/owner/TableQRManagement";
import { BillingScreen } from "./pages/owner/BillingScreen";
import { ReportsScreen } from "./pages/owner/ReportsScreen";
import { ThemeSettings } from "./pages/owner/ThemeSettings";
import { StaffManagement } from "./pages/owner/StaffManagement";
import { StaffLogin } from "./pages/staff/StaffLogin";
import { KitchenScreen } from "./pages/staff/KitchenScreen";
import { StaffDashboard } from "./pages/staff/StaffDashboard";
import { FloorScreen } from "./pages/staff/FloorScreen";
import { TableOrderView } from "./pages/staff/TableOrderView";
import { CustomerEntry } from "./pages/customer/CustomerEntry";
import { CustomerMenu } from "./pages/customer/CustomerMenu";
import { CustomerCart } from "./pages/customer/CustomerCart";
import { OrderStatus } from "./pages/customer/OrderStatus";
import { TableClosed } from "./pages/customer/TableClosed";

export const router = createBrowserRouter([
  { path: "/", Component: Home },

  // Admin
  { path: "/admin/login", Component: AdminLogin },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: "dashboard", Component: AdminDashboard },
      { path: "restaurants", Component: RestaurantSearch },
      { path: "restaurants/:id", Component: RestaurantDetails },
      { path: "onboarding", Component: RestaurantOnboarding },
    ],
  },

  // Owner
  { path: "/owner/login", Component: OwnerLogin },
  {
    path: "/owner",
    Component: OwnerLayout,
    children: [
      { index: true, element: <Navigate to="/owner/dashboard" replace /> },
      { path: "dashboard", Component: OwnerDashboard },
      { path: "menu", Component: MenuManagement },
      { path: "tables", Component: TableQRManagement },
      { path: "billing", Component: BillingScreen },
      { path: "reports", Component: ReportsScreen },
      { path: "theme", Component: ThemeSettings },
      { path: "staff", Component: StaffManagement },
    ],
  },

  // Staff
  { path: "/staff/login", Component: StaffLogin },
  { path: "/staff/dashboard", Component: StaffDashboard },
  { path: "/staff/kitchen", Component: KitchenScreen },
  { path: "/staff/floor", Component: FloorScreen },
  { path: "/staff/table/:tableId", Component: TableOrderView },

  // Customer
  { path: "/customer/:slug", Component: CustomerEntry },
  { path: "/customer/:slug/menu", Component: CustomerMenu },
  { path: "/customer/:slug/cart", Component: CustomerCart },
  { path: "/customer/:slug/order", Component: OrderStatus },
  { path: "/customer/:slug/closed", Component: TableClosed },
]);