import { Outlet, useLocation } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";

export default function UserShell() {
  const location = useLocation();

  const menuItems = [
    { to: "/user", label: "Dashboard" },
    { to: "/user/apartments", label: "Apartments" },
    { to: "/user/payments", label: "Payments" },
    { to: "/user/announcements", label: "Announcements" },
    { to: "/account", label: "Account" },
  ];

  const titleMap = {
    "/user": "User Dashboard",
    "/user/apartments": "Apartments",
    "/user/payments": "Payments",
    "/user/announcements": "Announcements",
  };

  const title = titleMap[location.pathname] || "User";

  return (
    <DashboardLayout title={title} menuItems={menuItems}>
      <Outlet />
    </DashboardLayout>
  );
}
