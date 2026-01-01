import { Outlet, useLocation } from "react-router-dom"; 
import DashboardLayout from "../../layout/DashboardLayout"; 

export default function AdminShell() {
  const location = useLocation(); 

  
  const menuItems = [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/apartments", label: "Apartments" },
    { to: "/admin/payments", label: "Payments" },
    { to: "/admin/announcements", label: "Announcements" },
    { to: "/admin/users", label: "Users" },
    { to: "/account", label: "Account" },
  ];

  
  const titleMap = {
    "/admin": "Admin Dashboard",
    "/admin/apartments": "Apartments",
    "/admin/payments": "Payments",
    "/admin/announcements": "Announcements",
    "/admin/users": "Users",
  };

  const title = titleMap[location.pathname] || "Admin";

  return (
    <DashboardLayout title={title} menuItems={menuItems}>
      
      <Outlet />
    </DashboardLayout>
  );
}
